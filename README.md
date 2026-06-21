# Beri — Video Editor Portfolio

A premium, dark, animated portfolio for **Beri**, a gaming & content video editor.
Built with **Next.js**, **Tailwind CSS**, and **Framer Motion** — an animated intro
splash, a left icon nav rail, scroll-spy navigation, a violet → magenta theme, and
motion throughout.

## Run it

```bash
npm install      # already done
npm run dev      # → http://localhost:3000
```

Build for production:

```bash
npm run build && npm start
```

## ✏️ Edit the content

**Almost everything lives in one file:** [`lib/content.js`](lib/content.js) —
name, roles, work/reels, services, about, tools, and the Discord contact.

A few specifics:

- **Add real videos** — in the `projects` array, set a card's `href` to its
  YouTube / Vimeo link. Optionally drop a thumbnail in `public/` and set
  `image: "/your-thumb.jpg"`. Leave `href: null` to show a styled **Sample** card.
- **Avatar** — drop a square image in `public/` and set `photo: "/beri.jpg"` in
  the `shared` block. (Left `null`, it shows a "BE" monogram.)
- **Discord** — set `shared.discord`. Add YouTube / Instagram / TikTok links in
  `shared.socials` and they appear in the contact section.
- **Highlighted words** — wrap text in `**double asterisks**` to paint it in the
  violet → magenta accent.
- **Colors & fonts** — accent palette in [`tailwind.config.js`](tailwind.config.js)
  and [`app/globals.css`](app/globals.css); fonts in [`app/layout.js`](app/layout.js).

## Multiple languages later

The site is English-only, but the structure still supports i18n — see the note at
the bottom of [`lib/content.js`](lib/content.js).

## Deploy (free)

Push to GitHub and import the repo on **Vercel** or **Netlify** — both auto-detect
Next.js, no config needed.
