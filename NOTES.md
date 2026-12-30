# Clutch Franchise: START HERE (v9, Dec 27, 2026)
Esports management sim, one HTML file. Lives in the repo `brocklandis2006-collab/clutch-franchise`; `index.html` sends visitors to the game when GitHub Pages is on. Never push it to the hockey repo, and never push hockey files here.
**Set up:** clone, run `./build.sh` -> `dev/clutch.html` (not in git). Needs python3 and node; browser tests also need `pip install playwright` with Chromium. Run tests from the repo folder, e.g. `python3 test/quick.py d`.

## What the user wants
- 16-bit pixel style everywhere. Short plain replies with a play-test list after each version. Progress checks with pictures.
- CS2-style first, more esports later. Weapons and gear with CS2's variety, own names and designs, good-looking models.
- Quick play = an exhibition you coach, or play as one of the five.
- Planning lines are ALWAYS pixelated marching dashes, on every screen. Players on the map look like tactical operators; gamer headshots stay in menus.
- Three coaching styles chosen before a match; adjustable length. Made-up world plus importer. No real money. Phones sideways for matches.
- Next, in the order suggested to him: v10 feel and fixes from his play-test; v11 deeper world (rivalries, press, academies, fans and streaming, staff); v12 more maps and modes, saved replays; v13 a second esport under the same org, planned with him first.

## Files (src/, joined in number order)
10 helpers · 20 maps (rectangles + `nav()`; `df`/`pp` = defender/post-plant balance) · 30 engine (`Match`: weapons `WP`, plans `STRATS`, team brains `tacT`/`tacCT`, one player `brain`/`fight`/`aim`/`fire`) · 40 teams, names, ratings · 41 veto · 42 career world (`G`) · 50 icons and logos, 51 faces (from the hockey game) · 55 interface helpers, `CFG` · 59 gun models · 60 sprites · 61 map pictures · 62 `View` (match drawing) · 63 sound · 70 saves (IndexedDB "clutch") · 72 live match, shop, calls, orders · 74 quick play, series · 76 career pages · 78 roster editor and importer · 90 menu, armory · 99 start.
Engine and world run in Node without a browser.

## Tests (test/)
`par.sh N` balance per map · `matchup.js` plan vs plan · `calls.js` every call · `odd.js` strange behaviour · `world.js gm|coach HALVES TEAM` · `quick.py`, `live2.py d|p`, `career.py d|p gm|coach N`, `shop.py`, `data.py` (saves, import) · `fuzz.py`, `cfuzz.py` random buttons · `smooth.py` · `zoom.py d MAP N` pictures.

## Measured at v1
About 6.6 kills a round, 47% headshots, first kill wins 72%, attackers win 45 to 62% by map (Monsoon highest, Foundry lowest). A team 4 points better wins about 79% of maps.
Not checked: real phones, how it sounds, how it feels to a person.

## v2 + v3 (Dec 27)
- `31_brains.js`: hide/save (never the enemy spawn), post-plant positions around the real bomb, leaving before the blast (`safeField`), two-sided retakes with fake defuses, `threat()` = how strongly each site is under attack, proportional rotations, scouting peeks, flanks. Attackers go through a hole after a kill, back off after quick losses, wait out smokes. `test/post.js` measures it: 0 bomb deaths, 0 saves in enemy spawn in 800 rounds (v1: 65% and 68%).
- `73_phone.js` + `82_phone.css`: body classes ph / up / side. Match = map, faces at the edges, one Calls button (sheet). Buy phase = own screen. Careers = bottom tabs (left rail sideways). `test/phone.py` audits six sizes for overlap, overflow and tiny buttons; columns marked `hs`/`hm` hide on phones.

## v4 to v9, one build (Dec 27)
Build to `dev/clutch.html` with `./build.sh` (syntax check included); copy to `clutch-franchise.html` in the repo root only when it is ready to play. Git history has v1 and v3 as their own commits (old builds for `oldsave.py`: `git show COMMIT:clutch-franchise.html > /tmp/v1.html`).
- **Maps** `20_maps.js` (96x60, 3 routes a site, `hi` raised floor, `ramp`, `win` = pits you shoot over, `mark` landmark), `61_mapart.js`, `64_dress.js` (buildings, landmarks, details). `N.step/N.blk/N.ray(slope)` handle height: walk up half a level, drop anywhere. Plant spots avoid open ground (`expo`), which doubled plants on some maps. `df`/`pp` per map tune defense and post-plant.
- **Operators** `65_ops.js` `opSpr` (5 directions, 6 steps, idle, crouch, down; palettes per map and side). Arms, reload, throw, sling, hop off ledges in `62_view.js`; `weather()` there too.
- **Skins** `66_skins.js` (35 finishes, 28 patterns, wear, stickers, locker `LK` in DB key "locker", challenges, coins), `92_locker.js` screens. Never real money. `skinFor(M,a,k)` decides what a player carries; `a.pOwn` = whose gun it was.
- **Replays** `75_replay.js`: `Rec` keeps 10 frames a second in memory only, `repMatch` feeds the normal View; highlights, analysis, heat maps from `M.kl`.
- **Strategy board** `77_board.js`: plans in DB key "plans", strategy key `c:<id>`, engine `play/custom`, tactic phase "cust".
- **Playing** `32_human.js` (engine side, `a.human`, `a.inp`) and `79_play.js` (keyboard, touch, controller, HUD, range). Opponents can't see you beyond `o.reach` 30 tiles; `o.soft` scales damage taken by difficulty.
- **Pro career** `43_pro.js` (mode "pro", `G.pro`: trust, training, offers, goals, moments) and `79_pro.js`.
- Fixed on the way: `emit` overwrote a kill's time, so trades, reads and regrouping after a death never worked since v1. Help was blank on phones (`.hs` clash).
- Tests added: `ops skins locker board replay play pad prob oldsave` (.py), `human human2 pro why2 trade` (.js). `cfuzz.py` takes mode pro. `oldsave.py v1.html v3.html` opens old careers.
- Measured: attackers win 45 to 57% per map, plants 29 to 68%, 0 to 1% of attackers die to their own bomb. Never tested: real phones, a real controller, sound, how it feels to a person.

## v9.1 (Dec 27): hitboxes when you play yourself
Bullets used to test only the spot under the feet (0.31 tiles), but the head is drawn 0.9 to 1.4 tiles higher. `humanHit` in `32_human.js` now tests head, body and legs as drawn (sprite units from the feet: hip 6.5, chin 14.8, top 23.2). If `opSpr` or its draw size changes, change these too. `test/hitbox.py` aims the real mouse at every part from 8 sides. Computer players still use the old rule against each other.

## v9.2 (AI and difficulty, sent while v10 was in progress)
- 33_smart.js: LEVEL (easy/normal/hard/elite: rt react, er aim error, tm teamwork, soft damage to you, near range, hs), help a friend in a fight, wingman for the human, dodge, look at the next corner (`ahead`, `eye`), relocate after a kill, fire avoidance (`burns`, `roundFire`, `outOf`).
- Fixed: non-lethal hits on the human were undone in the same step (`_hp`); players could die after the round was decided; bots froze in the open (goal with run 0); bots cut ramp corners; look timers survived between rounds; bots walked into fire and threw it on friends.
- Survivors keep everything; the bots may trade up, the human's gun is never swapped.
- New tests: bugs.js (silly behaviour), gear.js (saved gear), fire.js, smart.js (new habits vs old), levels.js (coaching difficulty), bal.sh (T win per map).

## v10
- **2.5D camera** (67_tilt.js, `CFG.cam3`, V key): ground at .75, walls 22 px, raised floor 8, crates 17, low cover 9 (`TILT`). `tiltPic(id)` bakes one finished picture plus a strip atlas per row; `View.cover` repaints the strips in front of a person, `behind` + `shadeSpr` draw the see-through outline. `View.T/EL/el()` are the tilt and lift; `inp.t/el` + `Match.liftOf` keep aim exact. Fog is drawn after people in 2.5D. `mapPic(id,1)` is the bare ground version.
- **Maps**: gate14 (airport), laststop (metro), midway (fair). Careers use `G.pool` (seven ids, `poolOf`, `poolTurn` swaps one every half). `mapFill` gives teams a comfort for maps they lack (old saves, rosters) without changing anybody else.
- **Feel**: `kickAt` recoil pattern per gun (`a.kk`), view kick, brass, damage numbers (`CFG.dmgn`).
- **Sound**: `gunVoice` per gun, `sfx(k,gap,{x,y,r,v,id})` pans, fades and muffles behind walls; footsteps, reloads, bomb beeps speed up under 10 s.
- **Controls** (`ctlUi`): `KEY0`/`CFG.keys`, mouse lock + `CFG.sens`, `CFG.stick`, `CFG.aid`, `CFG.bsz`. Thumb headshots come from aim (`I.hz` in assist), not luck.
- **Pro start**: `fairDraw` (first opponent near your level), `proGap` (the coach expects less against giants).
- New tests: tilt.py, feel.py; hitbox.py now covers both cameras and raised targets. Run browser tests one at a time: they time out when they share the two cores.

## v11: first and third person
- `68_world3.js`: WebGL2 world built from the same `nav` data (`build3`), heights in `F3`, `ray3` (solid world), `people3` (hit boxes as drawn), landmarks `mark3`, sky `sky3`, light map with sun shadows and lamps. `79_zview3.js`: `C3` camera state, `playInput` wrap (mouse lock, thumbs, sticks), `draw3`, own hands `hands3`, overlay `over3`, `gun3` turns gun pictures into solid models. People are painted by `View.man` onto one sheet and shown as billboards.
- `CFG.pv` fp/tp/iso/top (V cycles, default fp when you play), `CFG.fov`, `CFG.invy`. Coaching keeps 2.5D. No WebGL2: falls back to 2.5D.
- In 3D `inp.d3=1`, `inp.pit`, `inp.cam` (third person: the crosshair decides, the gun needs a clear way). `a.kk/a.kp` push the view, so the crosshair is always true.
- Tests: `aim3.py` (exact hits, both views, level and raised), `fair3.js` (nobody sees you unseen), `view3.py`, `act3.py`. pw.py starts in 2.5D; set `PV=fp` or `PV=tp` for the others.

## v12: three more maps, new operators, shots from the barrel
- **Maps** (13 now): `blackwater` (theme rig), `highrise` (site), `meridian` (hotel, has a ceiling in 3D). `df` in the map = how slowly a set defender reacts: LOWER helps the defenders. High Rise is steep: .4 = 32% T, .62 = 40%, .78 = 52%, 1.0 = 62%.
- **Operators** `69_ops3.js`: `opModel` is one jointed low-poly person used in first and third person; `bake3` renders the same model into sprites for 2.5D and top (`opSpr` override). No WebGL2: old painted sprites. Looks come from `opLook`.
- **Body numbers** live in `BD` (32_human.js): drawing, hits, aim help and muzzle all read them. Never write those heights by hand anywhere else.
- **Muzzle**: `View.muzz` (2.5D/top) and `gun3().mz` / `a.mz3` (3D) give the barrel tip; tracers and flashes start there.
- The red cross on somebody in 2.5D test pictures is the player's crosshair on an enemy, not a drawing bug.
- Tests: `ops3.py maps` (line-ups), `barrel.py` (freezes shots in all four views), `furnish.js`. Measured: attackers win 43 to 57% per map. Third person hides your own body when a wall pushes the camera right up to it.

## v12.1 (Dec 28): High Rise spawn sight line
- Brock: nearly unplayable because the spawns saw each other down mid (53 tiles). Three tall blocks now stagger mid: CT mid, by the hoist, T mid. `test/sight.js [map] [pic]` measures spawn lines on every map.
- 60 matches: attackers 49%, plants 28% -> 44%, round length 32 s -> 45 s, first kill wins 78% -> 70%. `df` unchanged.
- Saltworks, Neon Row, Foundry and Blackwater also have a spawn-to-spawn line, but 83 to 89 tiles long.

## Real guns
- Names and looks are real firearms, keys (`volk`, `sentry` ...) stayed, so saves and skins work. Magazines changed: Glock 17 (17), TEC-9 (20), CZ 75 Auto (16). 831 rounds: T win 52%, same as before
- `src/64_guns3d.js` builds solid guns (same code as Breach). Skins are laid over the shape by `skinTex3`. Knives and grenades still use `gunFlat3` in `79_zview3.js`. `test/hands3.py volk sentry+wasp` = pictures in first person
