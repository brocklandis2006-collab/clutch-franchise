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

## v3: tactics and operator icons
- `src/42_tactics.js`: brain on top of 40/41. `v2:1` (or `v2:[0,1]`) in the match options gives a team the old brain, `off:"letters"` switches single ideas off (see `offX`).
- Measure with 300+ rounds per setting; 40 to 100 rounds is noise. `test/side.js def|att|both|old rounds seed off setup style`, `test/ab2.js`, `test/when.js` (when and where people die), `test/watch.js`, `test/gads.js` (gadget use per operator).
- Learned: v2 decided about 70% of deaths before the attack began; defenders died while moving, hardly ever on their spot; my own spot picking and the "stay away from windows" rule both made defence worse and are gone.
- Rule change: whoever already aims at the place reacts faster, on both sides (was: any defender standing still). Computer defenders get x.8 reaction and x.86 aim error as home advantage.
- `steal` event had its name overwritten by its own data (`t`): never use `t` as a key in `emit`.
- `src/68_icons.js`: one 24x24 badge per operator (`opIcon`, `opIconCv`).
- Results: against the v2 brain attack 69%, defence 55% (v2 against itself 60/40), 300 rounds each, before the last balance change. v3 against itself: attack 50% of 900. Stand-in player wins 63/50/36/24% of rounds on easy/normal/hard/elite (about 40 rounds each).
- Weak: plants still rare (about 1 round in 10), attackers keep most grenades.

## v4: coaching
- `src/43_coach.js` (engine, works headless): pools (3 best operators per side per player, seeded by id and name), bans (`M.bans`), nerves (`M.mood`, change reaction by up to 10% and aim by up to 12%), talks (one per round), timeouts (2 per match), team habits and changing a losing plan, plans (`applyPlan`), orders (`tell`, `call`), round log and `review`, `scout`. Applies to every mode except bans, talks and board, which only the coach sees.
- `src/74_board.js`: ban screen, strategy board, player cards and orders, scouting, round review. Plans are kept in `CFG.plans["map|side|site"]`. The board stops the clock (`LV.board`). It opens before defending and when an attack goes live.
- Attack plans can't be made before the drones are done, on purpose: nobody knows the rooms yet.
- An attacker told to wait goes in by himself at 40 s left, or when he is the last one.
- Fixed: Anvil's cover could shut him or a teammate in (21 of 450 defenders, now 0).
- Tests: `test/coach.js` (every order and plan), `test/coachui.py vp`, `test/fuzzc.py vp secs seed map`, `test/stuck.js`.
- Not measured: how much a good coach helps compared with letting them decide.

## v5: maps, operators, guns, new graphics, 2D
- Maps: `casino`, `lab`, `theater` (6 now). Roofs can have different heights (`topAt`). Tall outdoor props block on every level they reach. A thin prop must cover the middle of its cell, or players walk into the gap and push (theater backdrop).
- Operators: beacon, quarry, vane / thistle, gale, shutter (22). Engine in `35_more.js`, AI in `44_more.js`. Guns: 35 (`bst`/`gap` = bursts).
- Graphics (`62_gl.js`, `67_build.js`, `70_view.js`): sun with shadows, one shadow map for the house and one for moving things, 6 moving lights, lamps with real visibility, glow, corner shading, outlines, a look per theme (`TH3`). `CFG.pix` = pixel size.
- `Pile` must always use a Float32Array. Mixed arrays made every frame 4 times slower.
- 2D (`71_flat.js`): `CFG.view==="2d"` when playing, `CFG.cview==="2d"` when coaching; `is2()` tells. Same renderer with `cam.mode==="flat"` (`C3.ob` = how much walls lean). `flatCam` follows, `flatAim` turns the mouse into yaw and pitch, `flatMove` turns keys into body directions, `flatFog` darkens what he can't see. No pointer lock in 2D. Trees and lamps are never cut (`pr===2`) and get holes where someone stands (`hl`).
- Tests: `flat.py` (mouse and keys in 2D), `flat2.py` (pictures), `fuzz.py` with env `VW` (fp/tp/2d) and `MP`, `opwin.js`.
- Balance: attackers win 50% of 540 rounds. By map (90 each): lodge 46, bank 34, station 52, casino 56, lab 62, theater 44. A good player wins 70/52/38/23% of rounds on easy/normal/hard/elite.

## v6: thinking ahead, solid guns, relief and light
- `src/46_mind.js`: brain on top of 40-44. `v5:1` (or `[0,1]`) gives a team the older brain, `no:"letters"` switches single ideas off (`v6(a,"x")`). Core: `bel`, 20 guesses per enemy that wander, move with sounds and sightings, and vanish where somebody looks. `attend` turns them into where to look, `danger` into path cost, `mass` into grenade targets and "is the room empty". `memOf` remembers over the rounds of a match where people were killed from; defenders avoid spots the others know (`knownSpot`).
- Learned with `test/duel.js`: who already aims at the right place wins 4 of 5 fights. `test/aim.js`: guesses are within 4 m 60% of the time.
- Against the v5 brain, single rounds: defence 63% of 180, attack about 50% (1500 rounds, no clear gain). v6 against itself in whole matches (`test/bal.js`): attack 50% of 814, plants 12%.
- Guns: `59_guns.js` still lists the parts, `64_guns3d.js` builds a solid shape for each part and for every attachment (`sight3`, `muz3`, `scope3`, `can3`). Magazines are the last part of the mesh (`ms`) so they can come out in a reload. `gunShot` = photo for menus, `gunTurn` = the one you can turn. Sights are hollow: the aim line is 5 units above the rail, 1.7 for iron sights.
- Shader: relief from the texture itself, shine per stuff (`G3.tm`), floor reflections and light shafts in the last pass. All off with the light setting (`det`).
- Tests: `guns3.py [gun]`, `hands.py name=key,ads,reload`, `scene.py`, `fx.py`, `duel.js`, `aim.js`, `bal.js`.

## v7: getting the defuser down
- `src/47_plant.js`: attackers only, on top of 46. `v6:1` (or `[0,1]`) in the options gives a team the older brain, `no:"digits"` switches single ideas off (`v7(a,"3")`).
- Why plants were rare: the attack starts at the first kill, about 31 s in, with the defuser still about 21 steps away. The carrier went in last, so in half the rounds he never reached the rooms. Once there he waited as long as any defender was known to be in them, even one who was down.
- Now: the carrier comes from the bigger group and has no wall to open. He goes in as soon as a friend is inside. One up, he plants in a corner nobody can look into (`hidSpot`). Players who are down don't count as enemies in the rooms.
- Smoke goes between the plant spot and the likely defenders (`smokeFor`), or between somebody stepping back and whoever shot at him. Beacon scans when somebody is probably in range, Vane's decoy goes round a corner first, Quarry fires as soon as he sees a thin wall, wall openers leave with their group and take a nearer wall if there is one.
- Whole matches, same seeds, v6 then v7: plants 14% of 900 rounds, then 26% of 907. Attack wins 51%, then 49%. Grenades unused 51%, then 40% (smoke used 12%, then 47%). Gadgets unused 65%, then 59%; attackers who used theirs 58%, then 65%.
- By map in v7 (about 150 each): bank 45, casino 44, lab 58, lodge 48, station 56, theater 47.
- Still weak: Tinder uses a charge in only a quarter of rounds, he is usually out before he gets to a wall. Rounds last about 63 s, too short for everything they carry. More plants did not make the attack win more.
- Tried, no gain, not kept: holding the attack until everybody is at the rooms; wall openers waiting for company; Tinder blowing any thin wall with somebody behind it.
- Tests: `plants.sh matches seed` (every core) or `plant.js`. `watch.js` counts Bulwark's shield and Magpie's drone as never used, `plant.js` doesn't.

## Real guns
- Names, magazines and looks are real firearms. The keys (`basalt`, `tern` ...) stayed, so saves work. No maker's logos on the models. Damage was adjusted so damage per second stayed about the same: 142 rounds attack 51%, plants 25% (before: 140 rounds, 49%, 24%)
- New part kinds in `59_guns.js` / `64_guns3d.js`: `dome` `tube` `drum` `cyl` `ribs` `bolt` `ring` `opt`. `64_guns3d.js` up to the menu photos is also Clutch's `src/64_guns3d.js`: change it here, then copy it there
