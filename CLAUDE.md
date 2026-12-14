# CLAUDE.md

## Project
Pinecone Cottage: an English-language mobile web app where you build a Christmas advent house with 25 slots,
send the link to friends, each friend hides a gift + letter (+ optional photo) behind a slot, and
everything opens on Dec 25. Houses have a style (cottage, castle, gingerbread, cabin) and a color theme.
Easter eggs: roof gnome, doorstep cat, Santa's finale ticket.
See README.md for features and files, PLAN.md for the step list.

The repo used to hold Character Closet and Style Finder; both were removed (Dec 2026).

## My setup
- macOS, VS Code. **Node.js is not installed by default**: don't assume `npm` works.
  Run the app with `python3 serve.py` (open http://localhost:8000). It is `http.server` with caching turned off, so a refresh always shows new code.
  Tests: `npm test` needs Node; without it, open http://localhost:8000/tests/browser.html.
- I commit and push myself. Don't commit for me; tell me when a change is ready to commit.

## My learning goals
- Build a real, shareable web app with plain HTML/CSS/JS (state, routing by URL hash, localStorage).
- Learn how a backend keeps rules safe: Supabase with row level security and SQL functions.
- Write automated tests for app logic.
- Work in small steps and commit after each one.

## How to work with me
- I'm learning: explain *why* before writing a big chunk of code, and keep changes small.
- Plain JavaScript (ES modules), no build step, as few dependencies as possible; tests with `node --test`.
- Keep testable logic in modules with no DOM code (`src/calendar.js`, `src/house.js`, `src/store/local.js`).
- When you add logic, add or update a test, and add the test file to the list in `tests/browser.html`.

## Design rules
- All UI text is English (the owner talks to Claude in Chinese, but the app's users read English).
- Look: cozy, felt and paper, deep pine green with cream, berry red and mustard. Dashed "stitch" lines.
- All art is our own SVG in `src/art.js` and `src/cards.js`. Don't copy another app's illustrations, names or layout.
- Door covers are little illustrated cards (cream paper, frame in the cover color, a painted scene).
  Watercolor = ricrac frame + `#pc-wc` filter; Ink & wash = dotted double frame + `#pc-ink` filter
  (filters live in index.html). Keep scenes detailed and storybook-like, not single-object icons.
- New gift, card scene or house style: add it to `src/catalog.js` AND draw it (`src/art.js` or `src/cards.js`)
  (`tests/catalog.test.js` fails if a picture is missing). Every gift has a `vibe` (see `GIFT_VIBES`); keep each vibe's gift count a multiple of 4.
  Never rename or remove an old gift id: gifts already hidden in houses point to it.
- House styles only change the roof (`roofArt(shape)`, shared viewBox) and the wall look (`.shape-<id>` in
  styles.css: `--face` wall color, `--gnome-x/-y` where the gnome sits). The 25-slot grid is the same for all.

## Data and security rules
- Both backends (`src/store/local.js`, `src/store/supabase.js`) must expose the same functions.
- Friends may see covers only (`listCovers`), never letters, names or photos.
  Letters open only with the owner token and only from Dec 25 (`openGifts`).
- The owner token is saved in localStorage (`pinecone:keys`), never in a URL.
- The Supabase anon key is public by design and may go in `src/config.js`.
  Never put the `service_role` key anywhere in the app.
- Rule changes must be made in both places: the JS backend and the SQL function in `supabase/schema.sql`.
- Photos are compressed in the browser (`src/photo.js`) to under ~300 KB before saving.

## Online vs demo mode
- `src/config.js` holds the Supabase URL + publishable key, so the app is online by default (also on localhost).
- `?demo` in the address switches to local demo mode (localStorage, pretend dates). Use it for class demos.
- Deployed with GitHub Pages from the repo root (`.nojekyll`).

## localStorage keys
- `pinecone:db`: local-mode database `{ houses, gifts }`. If its shape changes, old local houses may break; mention it.
  Houses saved before styles existed have no `shape` and show as cottages.
  Covers saved with the old pattern/color ids (holly, star, cream, mustard…) show as the wreath card in Berry.
- `pinecone:keys`: `{ houseId: ownerToken }` for online houses; `pinecone:demoKeys`: the same for demo-mode houses.
- `pinecone:demoDate`: the demo panel's pretend date (local mode only).
