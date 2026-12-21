# Wayfarer travel planner

Vue 3 and Vite international trip planner with AI chat.

## Run locally

Run these commands from the project root (the folder containing `firebase.json`):

```sh
npm install
npm run dev
```

`npm run build` and `npm run preview` are also available from the project root.

By default, Vite forwards `/api` requests to the configured backend at
`http://159.75.169.224:1236`. Override the proxy destination when running the
development server by setting `VITE_API_PROXY_TARGET` in `.env.local`:

```dotenv
VITE_API_PROXY_TARGET=http://localhost:1236
```

The planner includes an expanded global city catalog and lets travelers search
for or enter a destination that is not listed. Catalog destinations use their
local currency; manually entered destinations can choose a budget currency.
Language and appearance preferences are stored on the current device. Available
languages are English, Spanish, French, Simplified Chinese, and Japanese;
appearance can follow the device or be set to light or dark.

## Accounts

Sign-up and sign-in offer Firebase Authentication with Google, Apple, Facebook,
and email/password. Enable each provider you want to offer in Firebase Console
under **Authentication → Sign-in method**. Apple and Facebook also require their
provider-specific developer credentials in Firebase. Add the deployed site and
local development domains under **Authentication → Settings → Authorized
domains**. Disabled providers and unauthorized domains produce actionable
errors. Firebase Authentication manages credentials; the app does not store
passwords itself.

The frontend calls these backend endpoints:

- `POST /api/travel/chat` with `{ "message": "..." }`; the response may be an
  SSE stream (`data: {"type":"chunk","content":"..."}`) or a JSON reply with a
  `content`, `response`, `answer`, or `message` string.
- `POST /api/travel/recommend` with `{ "city": "Beijing", "budget": 3000, "days": 2 }`
  remains available for the legacy trip-detail route.

Chat requests include recent conversation context and instructions to answer in
the selected language with practical details. AI replies render sanitized
Markdown and include a **Continue answer** action so a traveler can request more
if a response is incomplete. Response quality and maximum length still depend
on the configured backend model; the frontend cannot raise server token limits
or verify live prices, opening hours, weather, or visa requirements.

## Production API URL

The production frontend defaults to the same-origin `/api` path. Configure a
reverse proxy for `/api` on the frontend host, or set `VITE_API_BASE_URL` at
build time to the backend API prefix, for example:

```dotenv
VITE_API_BASE_URL=https://api.example.com/api
```

The backend implementation is not part of this repository. The frontend can
display server failures, but server-side errors and request validation must be
fixed in the backend service.

## Deploy to Firebase Hosting

From the project root (the folder containing `firebase.json`), run:

```sh
firebase deploy --only hosting
```

The deploy hook runs `npm run build` before publishing `wayfarer-travel-planner/dist`.
Firebase App Hosting is a separate product and requires billing; this static
site uses Firebase Hosting instead. SQL Connect is not deployed by the Hosting
command.
