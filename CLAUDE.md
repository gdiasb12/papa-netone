# papanetone.io

Christmas snake game. Plain HTML, CSS and JavaScript ES modules (Canvas). No build, no dependencies.

`js/game.js` holds the rules, `js/render.js` the drawing, `js/ui/` the menu and panels, `js/sprites/` the pixel art, `js/audio.js` the sound (recordings in `assets/sounds/`). Run `node tests/smoke.js` after a change.

`js/cloud/` talks to Firebase (project `papanetone`): `players` is the public ranking, `accounts` is private. Change `firestore.rules` together with `js/cloud/db.js`, and publish the rules in the Firebase console. `MOVE_TO_NEW_SITE` in `js/cloud/config.js` sends the old address to the new one.

## Conventions

- Branch names, commit messages, pull requests and code (identifiers and comments) in English.
- Text shown to players stays in Brazilian Portuguese. So does the README.
- Changes go through a branch and a pull request, not straight to `main`.
- Keep the `localStorage` keys (`jogadores`, `atual`, `recorde`, `tema`, `skin`, `som`) and saved skin ids: players have data under them.

## Deploy

GitHub Pages serves the `gh-pages` branch. After a merge, push `main` to `gh-pages`.
