# Nairobi Budget

A mobile-first planner that prices a trip to **Nairobi, Kenya** before you book it. You choose your nights, travel style and neighbourhood; it returns a full budget in Kenyan shillings — beds, meals, matatus, entry fees, shopping and a safety buffer — broken down by category and by day.

**Live: <https://nairobi-budget-app.web.app>**

<p>
  <img alt="Vue 3" src="https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Vant" src="https://img.shields.io/badge/Vant-4-1989FA" />
  <img alt="Currency" src="https://img.shields.io/badge/budget-KES-2b6048" />
  <img alt="No backend needed" src="https://img.shields.io/badge/budget%20engine-offline-success" />
</p>

<p>
  <img src="docs/home.png" width="300" alt="Nairobi Budget home screen" />
  <img src="docs/budget.png" width="300" alt="Nairobi Budget result screen" />
</p>

---

## Table of contents

- [What it does](#what-it-does)
- [How the budget is calculated](#how-the-budget-is-calculated)
- [Screens](#screens)
- [Where the prices live](#where-the-prices-live)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Deploying](#deploying)
- [Accuracy and limitations](#accuracy-and-limitations)

---

## What it does

**One brief, one number.** Set your days, travellers, style and area, and the running total updates as you change anything.

| Input | Effect |
| --- | --- |
| Days (1–30) | Nights, per-day allowances, everything scaled |
| Travellers (1–12) | Room count, food, transport and fees per person |
| Style — Backpacker / Mid-range / Comfort | Nightly rate basis, daily allowances, transfer type |
| Neighbourhood (10 areas) | Nightly rate, food and transport multipliers |
| Food slider | Street food through fine dining (`0.7×` to `1.7×`) |
| Pace slider | Slow to packed days (`0.6×` to `1.6×` activity spend) |
| Shopping | 0, 3k, 8k, 15k or 30k KES per person |
| Buffer | 0–20% for the fare you did not plan |
| Add-ons | Return JKIA transfer, Nairobi National Park day, Naivasha day trip |

**Output you can act on**

- Total, per person, per day and per person per day, in KES with a USD reference figure.
- Seven-line category breakdown with proportion bars.
- A day-by-day table: stay, food, rides and activities per day, with arrival, park and departure days labelled.
- "What one day costs you" — real dishes and fares that fit inside your daily allowance.
- Cheaper alternatives: what Backpacker or a different neighbourhood would save you.
- Twelve Nairobi-specific money tips (M-Pesa, boda fares, park rates, restaurant VAT).
- Share the result as a link, or copy the breakdown as text.

The plan lives in the URL, so a shared link reproduces the exact same budget.

---

## How the budget is calculated

`src/utils/budget.js` is a deterministic engine — no AI, no network, same input always gives the same number.

```text
accommodation = nightly rate × nights        (per bed in Backpacker, per room otherwise)
food          = daily food × food slider × area food multiplier × travellers × days
transport     = daily rides × area multiplier × travellers × days
activities    = daily activity allowance × pace multiplier × travellers × days
add-ons       = airport transfer + park entry and vehicle + Naivasha car and boat
shopping      = per-person allowance × travellers
buffer        = percentage of everything above
total         = sum of the above
```

Rooms are `ceil(travellers / 2)`, nights are `days − 1`, and a one-day trip correctly prices zero nights. Category amounts always sum to the displayed total; the daily rows deliberately exclude shopping and the buffer because they are one-off amounts.

---

## Screens

| Route | Screen | Purpose |
| --- | --- | --- |
| `/` | Plan | Trip brief, live running total, trip templates |
| `/budget` | Your budget | Category breakdown, day-by-day costs, tips, comparisons |
| `/chat` | Ask | AI guide for Nairobi questions (needs the backend) |
| `/profile` | You | Account status and appearance |
| `/signup` | Sign up / in | Firebase email/password and social auth |

---

## Where the prices live

Everything is in [`src/data/nairobi.js`](wayfarer-travel-planner/src/data/nairobi.js) — one file, no database:

- `NEIGHBOURHOODS` — 10 areas with nightly rates per style and food/transport multipliers
- `DAILY_ALLOWANCE` — food, rides and activity spend per person per day, per style
- `STYLES`, `FOOD_STEPS`, `INTENSITY_STEPS` — the tier and slider definitions
- `ATTRACTIONS`, `DISH_PRICES`, `TRANSPORT_FARES` — the reference prices shown in the UI
- `SAVING_TIPS`, `ASSUMPTIONS`, `PRICE_NOTE` — the guidance text
- `USD_RATE` — the fixed reference rate used for the dollar line

To update prices, edit that file and rebuild. Nothing else needs to change.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Vue 3 — single-file components, Composition API |
| Build | Vite 8 with `@vitejs/plugin-vue` |
| Routing | Vue Router 4, HTML5 history mode, lazy routes |
| Mobile UI | Vant 4 |
| Budget engine | Plain JavaScript, no dependencies |
| Chat | `fetch` + `ReadableStream` over Server-Sent Events |
| Rendering | `marked` + `DOMPurify` for assistant Markdown |
| Auth | Firebase Authentication, Analytics |
| Data | Firebase Data Connect schema (scaffold, not wired to the UI) |

---

## Project structure

```text
.
├── docs/                          # Screenshots used in this README
├── firebase.json                  # Hosting config for the built app
├── dataconnect/                   # PostgreSQL schema for saved trips (scaffold)
└── wayfarer-travel-planner/
    └── src/
        ├── data/nairobi.js        # All Nairobi prices and copy
        ├── utils/budget.js        # Budget engine, normalisation, formatters
        ├── views/
        │   ├── Home.vue           # Trip brief with live total
        │   ├── Budget.vue         # Result: breakdown, days, tips
        │   ├── Chat.vue           # AI guide
        │   ├── Profile.vue
        │   └── Signup.vue
        ├── components/ChatBubble.vue
        ├── router/index.js
        ├── i18n.js                # Language and theme state
        └── style.css              # Design tokens, dark theme, motion rules
```

The folder keeps its original name so the repo history and Firebase hosting path stay intact; the product is Nairobi Budget.

---

## Getting started

Requires Node 20+ and npm 10+.

```sh
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Vite dev server with hot reload |
| `npm run build` | Production bundle in `wayfarer-travel-planner/dist` |
| `npm run preview` | Serve the built bundle locally |

The budget screens need no backend and work fully offline.

### The AI guide (optional)

The Ask screen needs an external service — it is not included in this repo. Point it at your own backend:

```dotenv
# wayfarer-travel-planner/.env.local
VITE_API_PROXY_TARGET=http://localhost:1236
```

It should answer `POST /api/travel/chat` with `{ "message": "..." }`, either as an SSE stream (`data: {"type":"chunk","content":"..."}`, ending with `[DONE]`) or as JSON with a `content`, `response`, `answer` or `message` field. For production, set `VITE_API_BASE_URL` at build time or proxy `/api` on the host. Without it, the rest of the app is unaffected.

---

## Deploying

```sh
npm run build
firebase deploy --only hosting
```

`firebase.json` runs the build as a `predeploy` hook and publishes `wayfarer-travel-planner/dist` with SPA rewrites so `/budget` links resolve on refresh. The `.firebaserc` default project is `nairobi-budget-app`, serving at <https://nairobi-budget-app.web.app>.

---

## Accuracy and limitations

- **Every price is an indicative 2025 estimate, not a quote.** Park fees, hotel rates and fares change; the app says so on screen and in `PRICE_NOTE`. Confirm with the operator before committing money.
- Park and museum fees use non-resident adult rates. Children often pay less.
- International flights, visas and travel insurance are excluded.
- The USD figure uses a fixed reference rate in `nairobi.js`, not live FX.
- The interface is English. The language selector still applies to the chat and profile screens; the new Nairobi screens do not have translations yet.
- There is no automated test suite. The build is the current quality gate; the engine was checked against 1-day, 14-day, 30-day, 12-traveller and string-query cases.
- The Data Connect schema (`User`, `Trip`, `TripMember`, `Activity`, `Expense`, `Document`) is committed but not called by the UI — nothing is saved between sessions except the plan in `localStorage`.
- `Wayfarer_Project_Report.md` describes the earlier global-trip version of this app and is kept for history.
