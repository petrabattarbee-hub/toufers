# Toufers Digital Scrapbook

A copy of the Toufers Digital Scrapbook Google Site as plain files you can edit.

| Page | File | Edit the words and photos in |
|---|---|---|
| Home | `index.html` | `index.html` |
| Sophias World (letters) | `sophias-world.html` | `letters.js` |
| Reviews (report + awards) | `reviews.html` | `reviews.js` |
| Map of your world | `map.html` | `map.js` |

## Look at it

Double-click `index.html`, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Add or change a photo

1. Put the picture in `photos/` (for example `photos/athena.jpg`).
2. In the page's `.js` file, write that exact file name where the photo goes, like `photo: "photos/athena.jpg",`
3. Save and refresh.

- Letters: each letter has a `photo:`. Add `photoPosition: "top",` if a face gets cropped.
- Map postcards: add `photo: "photos/....jpg",` to a postcard to put a photo on its front.
- Map slideshow: the `carouselPhotos` list, in the order shown.
- Home opening: the `openingPhotos` list at the top of `home.js`. The first one is the big one in the middle.
- Reviews: `report.photo` is the picture beside the performance report.

## Folders

- `photos/`: pictures of people and memories
- `images/`: site artwork (banners, the map, the trophy)
- `original/`: the Safari web archives it was copied from (not committed)
