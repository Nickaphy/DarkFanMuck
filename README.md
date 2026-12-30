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
- E: pick up loot, use a village hearth, search a witch hut, or enter/leave a dungeon
- 1: healing tonic; 2: ration; Tab: satchel; M: world map; Escape: pause
- Click a location on the world map to set a waypoint. Villages offer safe recovery.
- Explore five biomes, progressively more dangerous enemies, and seven dungeons. The Cinder Wastes contain lava, obsidian fortresses and the strongest monsters.

The 768 × 768 terrain and landmark placement are deterministic for the seed shown on the menu and in the URL (`?seed=123`). Use Generate new world for a different map. Death resets the current run but keeps its seed. Dungeon layouts share a core chamber, but have region-specific encounters and lighting. Multiplayer is a separate milestone; no accounts or network state yet.
