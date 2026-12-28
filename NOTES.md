# Breach Franchise
Building siege, 5v5, one HTML file. Same shape as Clutch Franchise (teams and players come from the same world, so the two can be joined later). `./build.sh` makes `dev/breach.html`.

## Source
- `20_house.js` walls as chunks (8 x 24 per metre), floors 8 x 8 per cell; `ray`, `dig`, `door`, `chip`, `pass` (can a person get through). Materials `M_*`, toughness `TOUGH`.
- `21_maps.js` buildings as letters per cell plus doors, windows, weak walls, hatches, props, sites, spawns. `22_nav.js` ways through it: walk, duck, vault, drop, rope.
- `30_guns.js` guns and operators. `31_siege.js` rounds, bodies, bullets, blasts, sight. `32_acts.js` moving, ropes, jobs, gadgets, drones. `33_human.js` the person. `40_brains.js` computer players.
- `45, 50-51, 55, 59-60, 63, 65-66` brought over from Clutch (names, art, faces, interface, guns, sound, operator figures). `62_gl.js` drawing, `67_build.js` the house as triangles (rebuilt in 8 m blocks when something breaks), `70_view.js` camera and people, `72_live.js` match screen and demo, `79_play.js` controls, `90_menu.js`.
## Rules
40 s prep, 170 s action, 5 s plant, 45 s defuser. Body shots down you (28 s to be revived), headshots and blasts kill. Your team is always "normal"; difficulty changes the other team.
## Tests (`test/`)
`eng.js N` balance, `bugs.js`, `human.js` every action once, `solo.js` difficulty, `house.js` reachability, `match.py` whole matches on screen, `fuzz.py`, `shots.py`, `holes.py`, `look.py`.
Measured: attackers win 38 to 53% by seed set, about 47% overall; plants 7 to 14% (low); holes used in about 3 rounds of 10; nobody drops through floors much.
## Next
Vertical play for the bots, more plants, 10 more operators, Bank (basement) and TV station, bans, careers.
