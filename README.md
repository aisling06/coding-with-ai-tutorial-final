# 松果小屋 · Pinecone Cottage

一间可以收礼物的圣诞小屋。A Christmas advent house your friends fill for you.

1. **Build a house.** Give it a name and a color. It has 25 slots, one for each day from Dec 1 to Dec 25, and a countdown to Christmas.
2. **Send the link.** Friends open it on their phone. No app to install.
3. **Friends hide a gift.** Each friend picks a slot, chooses a cover (9 patterns, line art or colored, 4 colors), picks a gift from the shelf (20 gifts), and writes a letter. They can sign it or stay anonymous, and can attach a photo.
4. **Wait.** Until Christmas you only see the covers. Nobody can read the letters, you included.
5. **Christmas.** On Dec 25 the box seals (no more gifts) and you open the slots one by one: each opens like a little door and shows the gift and the letter.
6. **Easter eggs.** A gnome climbs onto the roof once 5 gifts are in. A cat sits on the doorstep on Christmas. When every gift is open, Santa leaves you a ticket to "The Christmas Finale", a page that sums up your year.

Other features: 4 house themes (松针绿, 鼠尾草, 莓果红, 热可可), a journal (小屋手记) of when gifts arrived (names show only after Christmas), and gentle snow. It's a mobile web app: on iPhone, Share → Add to Home Screen makes it look like an app.

## Run it

Node.js isn't needed to run the app. From this folder:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. To see it the way a phone does, open the browser's device toolbar (Chrome: ⌥⌘I, then the phone icon).

### Try every feature in a few minutes (the 演示 panel)

1. Build a house.
2. Open **演示**, top right → **以朋友身份看**. Tap an empty slot and send yourself a gift.
3. **演示** → **回到主人视角** → **让「朋友们」填满 24 格**.
4. **演示** → **假装今天是 12 月 25 日**. Tap covers to open them. Open them all to get Santa's ticket.
5. **演示** → **回到真实时间** when you're done.

The fake date only works in local mode. Online, the server checks the real date.

## Local mode vs. online mode

| | Local mode (default) | Online mode (Supabase) |
|---|---|---|
| Where data lives | This browser's localStorage | A free Supabase database |
| Friends can open the link | Only on the same device and browser | Anywhere |
| Setup | None | About 10 minutes, below |

### Going online with Supabase

1. Create a free account and project at https://supabase.com. You make the account yourself.
2. In the project, open **SQL Editor**, paste all of [`supabase/schema.sql`](supabase/schema.sql), and click **Run**.
3. Open **Project Settings → API**. Copy the **Project URL** and the **anon public** key into [`src/config.js`](src/config.js).
4. Reload the app. The 演示 panel should say "Supabase（在线）".

The anon key is designed to be public: it can only call the functions in `schema.sql`, and those functions check the rules themselves (covers are public, letters are owner-only and Christmas-only). **Never** put the `service_role` key in the app.

### Putting it on the internet

For friends to open the link, the site needs a public address. Any static host works, because there's no build step:

- **Vercel / Netlify:** import the GitHub repo, framework "Other", no build command, output folder = the repo root.
- **GitHub Pages:** Settings → Pages → deploy from the `main` branch, root folder.

Share links look like `https://your-site/#/h/abc123`. Who owns a house is decided by a secret token saved in the owner's browser. It is never in the link, so friends can't open your gifts.

## Tests

```bash
npm test
```

That needs Node from nodejs.org. Without Node, start the server and open http://localhost:8000/tests/browser.html, which runs the same tests in the browser.

## Files

- `index.html`, `styles.css`: the page and the cozy felt-and-paper look.
- `src/app.js`: screens, the gift flow, opening gifts, easter eggs, the demo panel.
- `src/art.js`: every illustration, hand-drawn as SVG: gifts, cover patterns, roof, gnome, cat, Santa.
- `src/catalog.js`: themes, cover colors, patterns and gifts you can pick.
- `src/calendar.js`: countdown and "is it Christmas yet" (no DOM, tested).
- `src/house.js`: slot pages and gift validation (no DOM, tested).
- `src/store/local.js` and `src/store/supabase.js`: the two backends, with the same functions. `src/store/index.js` picks one based on `src/config.js`.
- `src/clock.js`: real time, or the demo's pretend date.
- `src/photo.js`: shrinks photos before saving.
- `supabase/schema.sql`: database tables and the functions that enforce the rules.
- `tests/`: tests (`*.test.js`) and a browser runner (`browser.html` plus `shim/`).
- `manifest.webmanifest`, `icon.svg`: "Add to Home Screen" support.
- `PLAN.md`: what's done and what's next.
