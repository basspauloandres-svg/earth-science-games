# Earth Quest 5 — Genesis pilot

Base: 4.7.6, commit 7effa0933172e7d53b4f7ab9325aac8c656c4e16. Production main remains untouched. Trello: https://trello.com/b/NE8TPogn/earth-quest-game-development-scrum-board

## Art direction (approved 2026-12-10)
Master: Exploración del Sistema Solar(1).png. Photorealistic fixed backgrounds, recognizable scientific objects, approved rear-view silver/gold twin-thruster ship, angular cyan illuminated HUD. High fidelity first, extract static frames/textures, overlay live controls. No low fidelity replacement. Ordinary production delegated; review deviations, major changes require approval.

## Layer contract
Static background WebP, static scientific scenery, transparent accessory sprites, sparse animated twinkles, moving ship and experiments, independent DOM HUD. Maintain logical 800x500 coordinates and HiDPI scaling. Keep radar outside playfield. Preserve on-demand hints, English science and Spanish hints. No changes to question bank, practical exercises, reward logic or production storage. Pilot must use separate localStorage keys before deployment.

## HUD contract
Top: game identity, world, guide/options; main: uncluttered playfield; bottom: mission left, controls center, progress/radar right, measurement and knowledge panels remain accessible below. Preserve all existing functions including navigate, directional control, interact, scanner, hint, sound, shop, save/reset and lab links. Responsive layout preserves order; no rasterized text/buttons in final assets. Angular illuminated frames use static textures; dynamic text and progress remain accessible DOM.

## Asset pipeline
Original generated images retained separately, verify real bytes transferred; optimize WebP with alpha where required, record source, SHA-256, dimensions, size, license/provenance. Verify decode and visual match before claiming integration. Static backgrounds must not contain baked controls or labels. Initial payload target <=5 MB excluding audio; measured 30 FPS sustained minimum, 60 desired. No performance claims without device measurements.

## Acceptance
Real browser capture compared against approved reference, all four Genesis interactions and nine questions plus three practical tasks preserved; full eight-mission regression before production release. Verify resize, touch/keyboard, radar, persistence, asset decode, actual FPS and loading. No rollout to other worlds until Genesis pilot validated. Preview URL pending independent deployment.
