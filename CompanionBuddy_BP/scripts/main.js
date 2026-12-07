import { world, system } from "@minecraft/server";

const COMPANION_ID = "companion_buddy:companion";
const FLOWER_ITEMS = [
  "minecraft:poppy",
  "minecraft:dandelion",
  "minecraft:blue_orchid",
  "minecraft:allium",
  "minecraft:oxeye_daisy",
  "minecraft:cornflower",
  "minecraft:lily_of_the_valley",
  "minecraft:sunflower",
  "minecraft:torchflower",
  "minecraft:pink_petals",
  "minecraft:firefly_bush"
];

function isFlower(id) {
  return FLOWER_ITEMS.includes(id) || id.includes("flower");
}

world.afterEvents.playerInteractWithEntity.subscribe((ev) => {
  const { player, target, itemStack } = ev;
  if (!target || target.typeId !== COMPANION_ID) return;
  if (!itemStack) return;

  system.run(() => {
    try {
      if (isFlower(itemStack.typeId)) {
        // Flower: toggle follow mode for this player
        const followedBy = target.getProperty("companion_buddy:follow") ?? 0;
        if (followedBy === 0) {
          target.setProperty("companion_buddy:follow", 1);
          target.nameTag = `§aFollowing ${player.name}`;
          player.sendMessage("§a[Companion] §fI will follow you now!");
        } else {
          target.setProperty("companion_buddy:follow", 0);
          target.nameTag = "§7Wandering";
          player.sendMessage("§a[Companion] §fI will wander on my own.");
        }
        // Consume one flower
        if (itemStack.amount > 1) {
          itemStack.amount -= 1;
          player.getComponent("minecraft:inventory").container.setItem(player.selectedSlotIndex, itemStack);
        } else {
          player.getComponent("minecraft:inventory").container.setItem(player.selectedSlotIndex, undefined);
        }
      } else {
        // Any other item: just follow too, no consumption
        target.setProperty("companion_buddy:follow", 1);
        target.nameTag = `§aFollowing ${player.name}`;
        player.sendMessage("§a[Companion] §fThanks! I will follow you!");
      }
    } catch (e) {
      console.warn(`[Companion] interact error: ${e}`);
    }
  });
});

// Say hi when spawned
world.afterEvents.entitySpawn.subscribe((ev) => {
  const { entity } = ev;
  if (!entity || entity.typeId !== COMPANION_ID) return;
  system.run(() => {
    try {
      entity.setProperty("companion_buddy:follow", 0);
      entity.nameTag = "§7Wandering";
    } catch (e) {
      console.warn(`[Companion] spawn error: ${e}`);
    }
  });
});

// Chat: companion comments about combat / follow state every ~15s
let sayTimer = 0;
system.runInterval(() => {
  sayTimer++;
  if (sayTimer < 300) return;
  sayTimer = 0;
  try {
    const players = world.getAllPlayers();
    for (const p of players) {
      const near = p.dimension.getEntities({
        location: p.location,
        maxDistance: 24,
        families: ["companion"]
      });
      for (const c of near) {
        if (c.typeId !== COMPANION_ID) continue;
        const follow = c.getProperty("companion_buddy:follow") ?? 0;
        if (follow === 1) {
          p.sendMessage("§a[Companion] §fI am right behind you, boss!");
        } else {
          p.sendMessage("§a[Companion] §fExploring the area, be right back!");
        }
        break;
      }
    }
  } catch (e) {
    console.warn(`[Companion] chat error: ${e}`);
  }
}, 20);
