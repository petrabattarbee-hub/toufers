# Letters to Sophia

A copy of the "Sophias World" page from the Toufers Digital Scrapbook Google Site, as plain files.

## Look at it

Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Change a letter or a photo

Everything you'd want to change is in **`letters.js`**.

1. Put the photo in the `photos` folder (for example `photos/athena.jpg`).
2. In `letters.js`, find that person's letter and set `photo: "photos/athena.jpg",` to match the file name exactly, including `.jpg`, `.jpeg` or `.png`.
3. Save and refresh the page.

If a face gets cut off, add `photoPosition: "top",` to that letter.

To add a new letter, copy one whole `{ ... },` block, paste it after the last one and change the words.

## Files

- `letters.js`: the letters (edit this one)
- `photos/`: the pictures
- `index.html`, `style.css`, `script.js`: the page itself
- `original/`: the Safari web archive it was copied from (not committed)
