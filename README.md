# GoblinMuck — The Ashen Vale

Original first-person low-poly dark fantasy survival prototype built with Three.js and Vite. Desktop keyboard and mouse required.

## Run

```sh
npm install
npm run dev
```

Open the printed local URL. Production: `npm run build` (outputs `dist`). Vercel preset: Vite, no environment variables.

## Play

- WASD: move; mouse (or arrow keys): look; Shift: sprint; left click: attack
- E: pick up loot, use a village hearth, trade at a witch hut, or enter/leave a dungeon
- 1: healing tonic; 2: ration; Tab: satchel; M: world map; L: exact enemy loot tables; Escape: pause
- Click a location on the world map to set a waypoint. Villages offer safe recovery.
- Explore five biomes, progressively more dangerous enemies, and seven dungeons. The Cinder Wastes contain lava, obsidian fortresses and the strongest monsters.

The 768 × 768 terrain and landmark placement are deterministic for the seed shown on the menu and in the URL (`?seed=123`). Use Generate new world for a different map. Death resets the current run but keeps its seed. Dungeons share a multi-chamber cave layout with side alcoves, corridors, a boss sanctum and an underground trader. Enemy sets and materials vary by region. Night lasts from 21:00 to 06:00 and increases enemy speed, damage and aggro radius. Click gear in the satchel to equip it; melee models are visible to your ally. 
## Two-player co-op

1. Choose **Host a lobby**, copy the eight-character code, and share it with a friend.
2. Your friend enters the code in the Join field. Both can then enter the same world.
3. You can explore together or enter different dungeons. The host owns enemies, personal loot rolls and boss state. Each player has their own equipment, health, inventory and dropped loot. Players who damage an enemy receive independent rolls when it dies; players who did not participate receive nothing. Maps and pause menus do not pause the other player. Death returns you to the start of the same lobby.

The session runs over PeerJS Cloud signaling and WebRTC data channels. No paid backend or account is required. The host must keep their game open, and restrictive networks may need a TURN relay. This is a cooperative prototype, not an anti-cheat server. The game has eleven enemy types across five biomes.

The built-in soundtrack is pending asset transfer. The earlier local file chooser has been removed.

Test the lobby handshake with `node --test tests/lobby.test.js`.

## Version 0.5

- Space jumps; Tab opens a character preview, equipped slots and tier-sorted backpack. Click a spare weapon or armor to equip it.
- Gold waypoint and cyan ally arrows on the edge of the minimap point toward their targets.
- Power-up chests near landmarks cost 100 coins initially, rising by 35 per purchase. Each rolls a tiny personal bonus (movement, damage, stamina recovery or defense); each stat has a 10% cap.
- A roaming night hunter can spawn on every second night at a distance from an outdoor player. Four possible hunters have unique loot tables and proximity sounds; they leave at dawn or when slain.
- Rare and epic drops give a dedicated personal notification when rolled and collected.

## Version 0.6

- Crypts have a lit stone surface exit with a sign and a distinct interaction prompt.
- Visual ambient life includes villagers, rabbits, birds, swaying vegetation, smoke, fireflies and cave dust. These are decorative and do not affect co-op state.
- Local sound effects include wind, footsteps, cave drips, birds, fire crackle, and distinct enemy proximity and attack calls.
- Built-in soundtrack support: add an authorized original or licensed MP3, OGG or WAV as `src/assets/atmosphere.mp3` (or `.ogg` / `.wav`) before building. Vite bundles the asset; entering the world starts a quiet loop for every player, with a pause-menu mute toggle. The track is optional at build time because the generated audio transfer has failed. No file picker is used.

## Version 0.7

- Eleven custom weapon silhouettes, each with its own attack timing, stamina cost and audio. Special strikes have explicit chances, damage bonuses and, for some weapons, slowing effects. Elemental impacts are visible to both players in the same area.
- Dropped weapons have miniature versions of their actual models, and the satchel and loot guide show weapon traits.
- Villagers, guards, merchants and witches have humanoid models, distinct attire, faces and articulated limbs. More timber details, stalls, village props, mist and a night sky add atmosphere.

## Version 0.8
- Graphics settings on title and pause screens: High, Balanced, Low and Performance. The latter runs at 60% maximum render scale, with no shadows and a 30 FPS render cap; lights, view distance and decorative effects are reduced. Settings are local and saved automatically; gameplay, collisions, loot and the network are unchanged.
- Static scenery is spatially batched for frustum culling. Ally models now carry the actual equipped weapon in an articulated wrist and animate attacks from replicated swing state. The lobby test exchanges all eleven weapons in both directions and checks the receiving model's grip and camera projection.
