# Nairobi Budget — app

The Vue 3 frontend for the Nairobi trip budget planner. See the [root README](../README.md) for the product overview, price data and screenshots.

## Run

```sh
npm install
npm run dev      # from the repository root
```

Scripts inside this package:

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server |
| `npm run build` | Production bundle into `dist` |
| `npm run preview` | Serve the built bundle |

## Layout

- `src/data/nairobi.js` — every Nairobi price and piece of budgeting copy
- `src/utils/budget.js` — the deterministic budget engine, plan normalisation, KES/USD formatting
- `src/views/Home.vue` — trip brief with a live running total
- `src/views/Budget.vue` — category breakdown, day-by-day costs, tips, comparisons
- `src/views/Chat.vue` — AI guide (needs the external backend)
- `src/i18n.js` — language and theme state, persisted in `localStorage`
- `src/style.css` — design tokens, dark theme, reduced-motion and contrast handling

The budget screens work with no backend and no network access.

## Chat backend (optional)

`Chat.vue` posts to `/api/travel/chat`. Development requests are proxied by Vite:

```dotenv
# .env.local
VITE_API_PROXY_TARGET=http://localhost:1236
```

The endpoint should accept `{ "message": "..." }` and reply either as an SSE stream (`data: {"type":"chunk","content":"..."}`, ending with `[DONE]` or `{"done":true}`) or as JSON containing `content`, `response`, `answer` or `message`. Production uses same-origin `/api` unless `VITE_API_BASE_URL` is set at build time.

## Firebase

Authentication and Analytics are initialised in `src/firebase.js`. Enable the providers you want in Firebase Console under **Authentication → Sign-in method**, and add your deployed domain under **Authorized domains**. The web config in that file is a public client identifier.

## Deploy

From the repository root:

```sh
firebase deploy --only hosting
```

The predeploy hook builds this package and publishes `dist` with SPA rewrites.
