# Companion Buddy — Minecraft Bedrock Companion Add-on

Companion Buddy is a Minecraft Bedrock Edition add-on (behavior pack and resource pack using the Script API `@minecraft/server`) that adds an autonomous humanoid companion entity with its own spawn egg. The companion walks and wanders on its own, follows you after you give it a flower or any other item, and attacks nearby hostile mobs to defend you. It talks to you through chat messages that vary depending on whether it is following you or exploring on its own.

## Install

1. Make sure you are running Minecraft Bedrock Edition 1.21 or newer.
2. Open the `.mcaddon` file with Minecraft. Both the behavior pack (Companion Buddy BP) and the resource pack (Companion Buddy RP) will be imported automatically.
3. Create or edit a world and activate both packs (Behavior Pack and Resource Pack).
4. Make sure the script module is allowed (Beta APIs are not required; the pack uses the stable `@minecraft/server` API).

## Use

1. In a world with both packs enabled, find the **Companion spawn egg** in the creative inventory (blue base color with a skin-tone overlay), or run `/summon companion_buddy:companion`.
2. The companion spawns in **wandering mode** (name tag: "Wandering") and walks around on its own.
3. **Make it follow you:** right-click (or long-press on mobile) the companion while holding a flower (poppy, dandelion, blue orchid, allium, oxeye daisy, cornflower, lily of the valley, sunflower, torchflower and similar). One flower is consumed and the companion switches to follow mode with your name in its name tag. Giving it a flower again toggles it back to wandering.
4. Alternatively, interact with it while holding **any other item**: follow mode is turned on and the item is not consumed.
5. **Combat:** while near you, the companion automatically attacks nearby hostile mobs (up to 16 blocks away), retaliates when attacked, and defends you when you are hurt by a monster. It has 40 health and deals 5 attack damage.
6. **Chat:** every ~15 seconds, a nearby companion sends you a chat message depending on its state — "I am right behind you, boss!" while following, or "Exploring the area, be right back!" while wandering.
7. You can name your companion with a name tag as with any vanilla mob.

## Notes

- The resource pack uses the vanilla player humanoid geometry, animations and the `steve` texture path, so the companion looks like a player without extra texture files.
- The companion is persistent (it does not despawn) and has knockback resistance.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/16de30e3-3bab-4208-bf49-11d0c66c75a8?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=16de30e3-3bab-4208-bf49-11d0c66c75a8
