# Wayfarer — AI Travel Planner

A mobile-first trip planning app that turns a short brief — destination, budget, trip length, pace, and traveller style — into a conversational, day-by-day itinerary written by an AI assistant.

<p>
  <img alt="Vue 3" src="https://img.shields.io/badge/Vue-3-42b883?logo=vuedotjs&logoColor=white" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Vant" src="https://img.shields.io/badge/Vant-4-1989FA" />
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth%20%2B%20Hosting-FFCA28?logo=firebase&logoColor=black" />
  <img alt="Status" src="https://img.shields.io/badge/status-active-success" />
</p>

Wayfarer is a single-page Vue application built for phones first. The interface takes its cues from printed maps: warm neutral surfaces, forest-green accents, and a graphite dark theme. Planning is a conversation, not a form submission — the traveller describes the trip, the assistant replies, and the trip can be refined by asking follow-up questions.

---

## Table of contents

- [Highlights](#highlights)
- [Screens and routes](#screens-and-routes)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Backend API contract](#backend-api-contract)
- [Firebase setup](#firebase-setup)
- [Data Connect schema](#data-connect-schema)
- [Localization, theming and accessibility](#localization-theming-and-accessibility)
- [Building and deploying](#building-and-deploying)
- [Known limitations](#known-limitations)
- [Project documentation](#project-documentation)

---

## Highlights

**Planning**
- Searchable catalog of **165 destinations across 91 countries**. Each catalog city carries its own local currency as the default budget currency.
- Free-text destination entry for anywhere not in the catalog, with a manually chosen currency.
- **Multi-city trips** — up to six cities, added and removed in order.
- Trip constraints: total budget, duration (1–30 days), travel pace, traveller type, things to include, and things to avoid.
- One-tap **trip templates** for popular cities that prefill a sensible first-timer plan.
- Client-side validation before any request is sent: a destination is required, the budget must be a positive number, and the duration must fall between 1 and 30 days.

**Conversational itinerary**
- The planner composes a detailed prompt from the form and hands it to the chat view.
- Streaming answers over Server-Sent Events, with automatic fallback to a plain JSON reply.
- Recent conversation context and the selected response language are included in every request, so follow-up questions stay on topic.
- A **Continue answer** action when a reply is cut short.
- Assistant Markdown is rendered and **sanitized** before it reaches the DOM.
- The exact prompt sent to the model can be expanded and copied from the chat screen.

**Account and preferences**
- Firebase Authentication with email/password, Google, Apple, and Facebook providers.
- Sign-in state and sign-out on the profile screen.
- Eight interface languages, including right-to-left layout for Arabic.
- Light, dark, and follow-system appearance, remembered on the device.

**Interface quality**
- Bottom tab navigation with safe-area insets for notched phones.
- Route components are lazy-loaded and code-split per screen.
- Motion is opt-out via `prefers-reduced-motion`; increased contrast and reduced transparency preferences are handled; keyboard focus is always visible.

---

## Screens and routes

| Route | Screen | Purpose |
| --- | --- | --- |
| `/` | Explore | Destination picker, trip brief, templates, currency and appearance controls |
| `/chat` | Ask | Conversational planner, streamed replies, prompt inspector |
| `/profile` | You | Account state, sign-in/out, language and theme preferences |
| `/signup` | Sign up / Sign in | Email/password and social authentication |
| `/detail` | Trip detail | Legacy structured itinerary response (schedule, budget, tips) |

Explore, Ask, and You share the bottom tab bar. Sign-up and trip detail sit outside that navigation.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Vue 3 — single-file components, Composition API |
| Build tool | Vite 8 with `@vitejs/plugin-vue` |
| Routing | Vue Router 4, HTML5 history mode, lazy routes |
| Mobile UI | Vant 4 |
| HTTP | Native `fetch` + `ReadableStream` for chat, Axios for the legacy endpoint |
| Rendering | `marked` for Markdown, `DOMPurify` for sanitizing |
| Auth / hosting | Firebase Authentication, Firebase Analytics, Firebase Hosting |
| Data | Firebase Data Connect (Cloud SQL for PostgreSQL) — schema and generated client present |

---

## Project structure

```text
.
├── firebase.json                  # Hosting config: builds the app, serves dist, SPA rewrites
├── .firebaserc                    # Default Firebase project
├── package.json                   # npm workspace root + convenience scripts
├── dataconnect/
│   ├── dataconnect.yaml
│   ├── schema/schema.gql          # User, Trip, TripMember, Activity, Expense, Document
│   ├── example/queries.gql
│   └── seed_data.gql
└── wayfarer-travel-planner/       # The Vue application
    ├── index.html
    ├── vite.config.js             # Dev proxy for /api
    └── src/
        ├── main.js                # App bootstrap: Vant, router, global styles
        ├── App.vue                # Router outlet + bottom tab bar
        ├── firebase.js            # Firebase app, Auth and Analytics init
        ├── i18n.js                # Reactive language state and translation tables
        ├── style.css              # Design tokens, themes, motion rules
        ├── router/index.js
        ├── components/
        │   ├── ChatBubble.vue     # Sanitized Markdown message + continue action
        │   ├── BudgetTable.vue
        │   └── SpotItem.vue
        ├── utils/
        │   ├── api.js             # SSE/JSON streaming client
        │   └── request.js         # Axios instance for the legacy endpoint
        ├── views/
        │   ├── Home.vue           # Planner form, catalog, templates
        │   ├── Chat.vue
        │   ├── Profile.vue
        │   ├── Signup.vue
        │   └── Detail.vue
        └── dataconnect-generated/ # Generated Data Connect client (scaffold)
```

---

## Getting started

### Prerequisites

- Node.js 20 or newer
- npm 10 or newer
- Optionally, the Firebase CLI (`npm i -g firebase-tools`) for deployment

### Run it

All commands run from the **repository root** (the folder containing `firebase.json`):

```sh
npm install
npm run dev
```

Then open the URL Vite prints, usually <http://localhost:5173>. Narrow the browser window or use device emulation — the layout is designed for phone widths.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server with hot reload and the `/api` proxy |
| `npm run build` | Build the production bundle into `wayfarer-travel-planner/dist` |
| `npm run preview` | Serve the built bundle locally |

### Point the app at your backend

During development, `/api` is proxied to a backend defined in `vite.config.js`. Override it without touching source by creating `wayfarer-travel-planner/.env.local`:

```dotenv
VITE_API_PROXY_TARGET=http://localhost:1236
```

For the production bundle, requests default to the same-origin `/api` path. If the API lives on another origin, set the base URL at build time:

```dotenv
VITE_API_BASE_URL=https://api.example.com/api
```

`VITE_API_BASE_URL` wins whenever it is set; otherwise the app uses `/api`.

---

## Backend API contract

The AI service itself is **not part of this repository**. The frontend expects two endpoints:

### `POST /api/travel/chat`

Request body:

```json
{ "message": "5 days in Kyoto in April, mid-range budget, food first" }
```

The response may be either:

- a Server-Sent Events stream, where each chunk is a `data:` line — `data: {"type":"chunk","content":"..."}`, terminated by `data: [DONE]` or `{"done": true}`;
- or a single JSON object exposing the reply as `content`, `response`, `answer`, or `message`.

Error payloads using `{"error": "..."}` or `{"success": false, "message": "..."}` are surfaced in the chat interface.

### `POST /api/travel/recommend`

Used only by the legacy `/detail` screen:

```json
{ "city": "Beijing", "budget": 3000, "days": 2 }
```

It returns a structured itinerary, optionally with a budget breakdown, tips, and warnings.

---

## Firebase setup

The Firebase project and web config live in [`src/firebase.js`](wayfarer-travel-planner/src/firebase.js) and `.firebaserc`. Those values are public client identifiers — access is controlled by Firebase security rules, not by hiding the config.

1. **Enable sign-in providers** in Firebase Console → *Authentication → Sign-in method*. Apple and Facebook also need their own developer credentials configured in Firebase.
2. **Authorize your domains** in *Authentication → Settings → Authorized domains*, adding both the deployed host and `localhost` for development.
3. **Analytics** initializes only where the browser supports it; the app works without it.

The app never stores passwords. Credentials are held by Firebase Authentication.

---

## Data Connect schema

`dataconnect/schema/schema.gql` describes a collaborative trip model:

| Type | Purpose |
| --- | --- |
| `User` | Traveller profile |
| `Trip` | Title, dates, destination, cover image |
| `TripMember` | Trip-to-user membership with a role |
| `Activity` | Scheduled item with start/end time and location |
| `Expense` | Who paid what, category and date |
| `Document` | Travel document with an optional expiry date |

Mutations and seed data are provided in `dataconnect/example/queries.gql` and `dataconnect/seed_data.gql`.

> **Status:** this is a scaffold. The schema and generated client are committed, but the current frontend does not import or call them. Chat history and saved trips are held in memory only, so nothing survives a page reload. Treat the schema as the intended data model for persisted trips rather than a shipped feature.

---

## Localization, theming and accessibility

- **Languages:** English, Spanish, French, Simplified Chinese, Japanese, Arabic, Russian, Portuguese. The choice is stored in `localStorage`, updates the document `lang`, and switches to `dir="rtl"` for Arabic. Missing keys fall back to English, then to the key name.
- **Theme:** light, dark, or follow-system, applied through CSS custom properties in `style.css` and remembered per device.
- **Accessibility:** `prefers-reduced-motion`, `prefers-reduced-transparency`, and `prefers-contrast` are all respected; transitions are scoped to the elements that need them instead of being applied globally; focus rings are never removed without a replacement.
- **Layout:** mobile-first, centered, with safe-area-aware padding and a bottom tab bar that clears the home indicator.

---

## Building and deploying

```sh
npm run build
firebase deploy --only hosting
```

`firebase.json` runs the build as a `predeploy` hook, then publishes `wayfarer-travel-planner/dist` with a catch-all rewrite to `index.html` so client-side routes work on refresh.

Two things a Hosting deploy does **not** do:

- deploy the external AI backend — serve it separately and expose it via `VITE_API_BASE_URL` or a reverse proxy on `/api`;
- provision the Data Connect service — that is a separate Firebase step.

Firebase App Hosting is a different product that requires billing; this project uses static Firebase Hosting.

---

## Known limitations

- The AI backend is external to this repo; the frontend cannot raise the model's token limits or verify live prices, opening hours, weather, or visa requirements.
- Currency selection is formatting and prompt context only — there is no exchange-rate conversion.
- Chat history and completed trips are not persisted; the Data Connect schema is not yet wired to the UI.
- There is no test suite and no lint configuration; the build is the current quality gate.
- Third-party provider sign-in (Apple, Facebook) fails until those providers are configured in Firebase Console, and the errors shown come directly from Firebase.

---

## Project documentation

- [`Wayfarer_Project_Report.md`](Wayfarer_Project_Report.md) — full architecture, data flow, and behavioural notes
- [`wayfarer-travel-planner/README.md`](wayfarer-travel-planner/README.md) — app-level setup, API, and deployment details

---

Built with Vue 3, Vite, and a healthy suspicion of infinite scroll.
