# Clutch Franchise and Breach Franchise

Two 16-bit games in one page. Pick one from the start menu.

- **Clutch Franchise**: an esports management sim. Coach a team, run the org, or play as one of the five.
- **Breach Franchise**: a tactical siege shooter. Break walls and take the room, or coach the team that does.

**Play:** open the website, or download `index.html` and open it in a browser. Saves stay in that browser.

- `index.html` the start menu with both finished games inside, made by `start/build.sh`
- `clutch-franchise.html`, `src/`, `test/`, `NOTES.md` Clutch Franchise
- `breach/` Breach Franchise, with its own `src/`, `test/` and `NOTES.md`
- `build.sh` (and `breach/build.sh`) joins the code of one game into one page

After changing a game: build it, copy the result over its finished `.html`, then run `start/build.sh` and `python3 start/test.py`.

Fonts are Jersey 10 and Silkscreen. Their license is in `fonts/LICENSE`.
