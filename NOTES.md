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
## v2: sixteen operators, three buildings, new guns
- **Guns** `30_guns.js` + `59_guns.js`: 25 guns drawn for this game only. A gun with attachments has the name `base~sight~barrel~grip~laser`; `gunKey` makes it and puts it in `WP`, `gunArt` draws it. First person uses the picture without its sight plus a hollow frame; 2.5x and 4x are a round scope picture in `overlay`.
- **Operators**: gadgets in `32_acts.js` ("the newer gadgets"). `OBH` = how tough and how big each device is. Everything placed can be broken; covers and planted shields only by blasts. `onlyOne` keeps operators unique per team.
- **Buildings**: `g` = which level is the street (Bank has a basement below it). `sty` wall and floor per room, `TH3` in `67_build.js` is the look per theme, `sc` = solid cover around a spawn. `house.js` also reports furniture that blocks a door or stairs; `spawns.js` must say 0 everywhere.
- **Brains** `41_smart.js` sits on top of `40_brains.js`; `old:1` in the options switches it off for team 1, `ab.js` measures the difference (new wins about 70% of rounds).
- Out of the round you can still use cameras or leftover drones (`ghostStep`, `ghostEyes`).
- Leaning tilts the whole view (`C3.rl`, uniform `rol`), not only the gun.
- Measured: attackers win 44 to 59% per building, plants 12 to 15%, walls opened about 0.7 a round, somebody walks through a hole in 3 rounds of 10.
## Next
More plants, bans, operator pools, careers.
