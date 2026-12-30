# AReflectionOfYou.github.io

The home page of the [A Reflection of You](https://github.com/AReflectionOfYou) organization, served by GitHub Pages at <https://areflectionofyou.github.io/>.

Plain HTML, CSS and a little JavaScript: no build step, frameworks or CDNs. Visits are counted with [GoatCounter](https://www.goatcounter.com/), which uses no cookies. `.nojekyll` tells GitHub Pages to serve the files as-is.

## What to edit

- `products.js`: the product cards. Each product is one entry with its panel (`instant` for Make Memories with no setup, `setup` for Make Memories with some setup, `keep` for Keep Memories, `understand` for Understanding Each Other, or `lores` for the Lores panel), name, status, description and link. Rename, add or move a product by editing that entry.
- `styles.css`: colors and fonts are listed at the top as CSS variables.
- `index.html`: tagline, panel headings, labels and intros, about blurb, footer links and the logo slot. Look for the comments.

### Lores

- The Lores panel on the home page has a single card, which opens the Lores page, `lores/index.html`, at <https://areflectionofyou.github.io/lores/>. Lore games are never listed one by one on the home page, so the panel stays the same size however many there are.
- The Lores page builds its list from `lores/games.js`. To add a Lore game, add one entry there (name, caption, link, icon) and put the game's icon in `icons/`. After editing `games.js`, bump its `?v=` number in `lores/index.html`.
- The games themselves are built on [LoresCore](https://github.com/AReflectionOfYou/LoresCore); its README explains how to make a new one.

### U Lab

- Below the panels there is a quiet link to [U Lab](https://areflectionofyou.github.io/ULab/), where new apps are tried early. U Lab is its own repo, `AReflectionOfYou/ULab`.
- That line also names the apps in the lab right now (`"status": "in-lab"` in U Lab's `apps.json`), each linked to the app, so adding an app to U Lab is enough.
- When an app graduates there (`"status": "graduated"` in U Lab's `apps.json`), this page picks it up automatically:
  - If a card here has `labId` set to the app's id, that card gains a "Shaped in U Lab, with thanks to …" line, listing the contributors who opted in.
  - If no card has that `labId` and the lab entry has a `panel`, a card for the app is added to that panel.
- If U Lab can't be reached, the page still works without it.

Contact goes through [GitHub issues](https://github.com/AReflectionOfYou/AReflectionOfYou.github.io/issues) on this repo; the footer's contact link points there.

To add the logo, put the image file in this folder and replace the `<span class="logo-mark">` in `index.html` with `<img src="logo.png" alt="A Reflection of You logo">`.

## License

Code is under the [MIT License](LICENSE). Documents, written content, images, audio, and video are under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); see [LICENSE-CONTENT](LICENSE-CONTENT). © 2026 Michael A. Heroux.

## Image policy

No photos or likenesses of any real person, living or dead, appear in this repo or on anything built from it. All images are created together with Claude, so Michael A. Heroux owns them and they are licensed CC BY 4.0. The only exception is Michael himself: his standard professional portrait and an occasional informal photo. Any other exception needs Michael's explicit approval for that specific case. Future contributors, including AI coding sessions, must follow this policy.
