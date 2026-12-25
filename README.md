# Salher to Indrai trek

The shared plan for our ten-day fort trek: route map, day-by-day plan, fort photos and offline map files.

## How to change the page

You can do all of this on github.com, with nothing to install.

1. Open **`index.qmd`** in this repository and press the pencil icon (Edit).
2. Change the text. Everything is plain writing in Markdown:
   - **Day by day** is a table. Change any cell, but keep the columns in the same order and keep the `|` dividers. The map reads this table, so its day titles and notes update too.
   - **Good to know** is a bulleted list. Add lines that start with `- `.
   - **Still to decide** is a checklist. Change `- [ ]` to `- [x]` when something is settled, and write the answer on the same line.
3. Press **Commit changes**. The website rebuilds by itself in about two minutes (watch the **Actions** tab).

Lines starting with `<!-- EDIT ME` are notes for editors and don't show on the page.

## Adding a photo

1. Upload the .jpg to the `photos/` folder (Add file, then Upload files).
2. In `assets/photos.js`, add a line to `CREDITS` with a caption and who took it, and add the file name to that fort in `FORTS`.

Only use photos you took yourselves or ones with a free licence, and credit them.

## What else is here

| Folder or file | What it is |
|---|---|
| `gpx/` | Offline map files for phones, one for all days and one per day |
| `photos/` | Fort photos |
| `assets/tracks.js` | The route lines drawn on the map |
| `assets/map.js`, `assets/photos.js`, `assets/trek.css` | How the map, photo strips and page look |
| `.github/workflows/publish.yml` | Rebuilds and publishes the site after every change |

To preview it on your own computer, install [Quarto](https://quarto.org) and run `quarto preview` in this folder.
