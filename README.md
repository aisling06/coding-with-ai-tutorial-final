# Pinecone Cottage

A little Christmas advent house your friends fill for you. The app is in English.

1. **Build a house.** Give it a name, a style and a color. It has 25 slots, one for each day from Dec 1 to Dec 25, and a countdown to Christmas.
2. **Send the link.** Friends open it on their phone. No app to install.
3. **Friends hide a gift.** Each friend picks a slot, chooses a card for the door (9 painted scenes, watercolor or ink & wash, 4 frame colors), picks a gift from the shelf (48 gifts on 6 "vibe" shelves: Soft & Cozy, Sweet & Cute, On the Go, Dreamy & Artsy, Little Luxuries, Snow Adventurer), and writes a letter. They can sign it or stay anonymous, and can attach a photo.
4. **Wait.** Until Christmas you only see the covers. Nobody can read the letters, you included.
5. **Christmas.** On Dec 25 the box seals (no more gifts) and you open the slots one by one: each opens like a little door and shows the gift and the letter.
6. **Easter eggs.** A gnome climbs onto the roof once 5 gifts are in. A cat sits on the doorstep on Christmas. When every gift is open, Santa leaves you a ticket to "The Christmas Finale". It starts in a little snowy village under the northern lights, with a tree made of spinning light (one ornament per gift) and a warm note, then Santa's letter sums up your year. Music plays during the finale: a music box plays "Silent Night", or your own song if you put one at `assets/finale-music.mp3` or `.m4a` (git-ignored, see `assets/README.md`).

Other features: 4 house styles (Cottage, Castle, Gingerbread House, Log Cabin) and 4 colors (Pine, Sage, Berry, Cocoa) that mix freely and can be changed any time under **Customize**, a journal of when gifts arrived (names show only after Christmas), and gentle snow. It's a mobile web app: on iPhone, Share → Add to Home Screen makes it look like an app.

## Run it

Node.js isn't needed to run the app. From this folder:

```bash
python3 serve.py
```

Then open http://localhost:8000 (online mode, the real shared database) or
**http://localhost:8000/?demo** (demo mode: everything stays in this browser and you can pretend it's Christmas).
To see it the way a phone does, open the browser's device toolbar (Chrome: ⌥⌘I, then the phone icon).

### Try every feature in a few minutes (the Demo panel)

Add `?demo` to the address first (e.g. http://localhost:8000/?demo or `https://<your site>/?demo`).

1. Build a house.
2. Open **Demo**, top right → **View as a friend**. Tap an empty door and send yourself a gift.
3. **Demo** → **Back to owner view** → **Let "friends" fill 24 doors**.
4. **Demo** → **Pretend it's December 25**. Tap covers to open them. Open them all to get Santa's ticket,
   or skip ahead with **Demo** → **Open every door (skip to the finale)**.
5. **Demo** → **Back to the real date** when you're done.

The fake date only works in demo mode. Online, the server checks the real date.

## Local mode vs. online mode

| | Demo mode (`?demo`, or no keys in config) | Online mode (default once `src/config.js` has keys) |
|---|---|---|
| Where data lives | This browser's localStorage | A free Supabase database |
| Friends can open the link | Only on the same device and browser | Anywhere |
| Pretend it's Christmas | Yes (Demo panel) | No, the server uses the real date |

### Going online with Supabase

1. Create a free account and project at https://supabase.com. You make the account yourself.
2. In the project, open **SQL Editor**, paste all of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
3. Open **Project Settings → API Keys**. Copy the **Project URL** and the **publishable** key (`sb_publishable_…`, or the legacy **anon** key) into [`src/config.js`](src/config.js).
4. Reload the app. The Demo panel should say "Backend: Online".

The publishable (anon) key is designed to be public: it can only call the functions in `schema.sql`, and those functions check the rules themselves (covers are public, letters are owner-only and Christmas-only). **Never** put the `service_role` key in the app.

### Putting it on the internet

For friends to open the link, the site needs a public address. Any static host works, because there's no build step:

- **Vercel / Netlify:** import the GitHub repo, framework "Other", no build command, output folder = the repo root.
- **GitHub Pages (what this project uses):** on GitHub, Settings → Pages → Source "Deploy from a branch" → pick the branch and `/ (root)` → Save. The site appears at `https://<user>.github.io/<repo>/` after a minute or two. The empty `.nojekyll` file tells GitHub to serve the files as they are.

Share links look like `https://your-site/#/h/abc123`. Who owns a house is decided by a secret token saved in the owner's browser. It is never in the link, so friends can't open your gifts.

## Tests

```bash
npm test
```

That needs Node from nodejs.org. Without Node, start the server and open http://localhost:8000/tests/browser.html, which runs the same tests in the browser.

## Files

- `index.html`, `styles.css`: the page and the cozy felt-and-paper look.
- `src/app.js`: screens, the gift flow, opening gifts, easter eggs, the demo panel.
- `src/art.js`: hand-drawn SVG for gifts, the 4 roofs, gnome, cat and Santa.
- `src/music.js`: finale music (your own mp3, or the Silent Night music box made with Web Audio).
- `src/village.js`: the animated Christmas village at the start of the finale (canvas lights, SVG land, CSS aurora).
- `src/cards.js`: the door cards: 9 painted scenes in two styles, plus their frames.
- `src/catalog.js`: colors, house styles, cover colors, patterns and gifts you can pick.
- `src/calendar.js`: countdown and "is it Christmas yet" (no DOM, tested).
- `src/house.js`: slot pages and gift validation (no DOM, tested).
- `src/store/local.js` and `src/store/supabase.js`: the two backends, with the same functions. `src/store/index.js` picks one based on `src/config.js`.
- `src/clock.js`: real time, or the demo's pretend date.
- `src/photo.js`: shrinks photos before saving.
- `supabase/schema.sql`: database tables and the functions that enforce the rules.
- `tests/`: tests (`*.test.js`) and a browser runner (`browser.html` plus `shim/`).
- `manifest.webmanifest`, `icon.svg`: "Add to Home Screen" support.
- `PLAN.md`: what's done and what's next.
