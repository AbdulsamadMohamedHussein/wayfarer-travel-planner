# Wayfarer Travel Planner — Project Report

## 1. Project overview

Wayfarer is a mobile-friendly, single-page travel-planning application. It helps travelers shape a trip by destination, duration, budget, pace, and traveler preferences, then sends those details to an AI service for a conversational itinerary. The interface is designed around a restrained, map-inspired visual identity: soft neutral surfaces, forest-green accents, and a graphite dark theme.

The current repository contains the Vue frontend, Firebase client integration, API client code, and Firebase Data Connect schema/examples. The AI and legacy recommendation services are external backend dependencies; their implementation is not included here.

## 2. Main user journeys

### Plan a trip

1. On the Explore/Home screen, choose one or more destinations from the searchable city catalog or enter a custom destination.
2. Set a total budget, budget currency, trip length, travel pace, and traveler type. The form also accepts places or experiences to include and preferences to avoid.
3. Submit the plan. The app builds a detailed prompt and opens the Ask/Chat screen with the trip request.
4. Read the assistant's reply as it arrives, ask follow-up questions, or use **Continue answer** if more detail is needed.

The planner validates that a destination is selected, the budget is a positive number, and the duration is between 1 and 30 days. Multi-city plans are ordered and limited to six cities. Known destinations select a default local currency; travelers can change it, and manually entered destinations can use a chosen currency.

### Ask a travel question

The Chat screen offers suggested starter questions, a message composer, streamed responses, and a prompt viewer with a copy action. Requests include recent conversation context and the selected response language. Assistant content is parsed as Markdown and sanitized before it is rendered in the browser.

### Manage account and preferences

The Profile screen shows the Firebase Authentication state, allows a signed-in user to sign out, and provides a language selector. The sign-up/sign-in screen supports email and password as well as Google, Apple, and Facebook provider flows, subject to provider setup in Firebase Console.

### View a legacy itinerary response

The `/detail` route calls the legacy recommendation endpoint and can display a day-by-day schedule, budget breakdown, tips, and warnings when returned by the backend. The main Home planner currently routes generated prompts to Chat rather than this route.

## 3. Screens and routes

| Route | Screen | Purpose |
| --- | --- | --- |
| `/` | Explore/Home | Destination and trip planning form, trip ideas, currency selection, and appearance toggle |
| `/chat` | Ask/Chat | Conversational travel help and generated itinerary responses |
| `/profile` | You/Profile | Account status, sign-in/sign-out, and language preferences |
| `/signup` | Sign up / Sign in | Firebase email/password and social authentication |
| `/detail` | Trip detail | Legacy structured recommendation response |

The Home, Chat, and Profile routes share a bottom navigation bar. Sign-up and trip-detail screens are outside that primary tab navigation.

## 4. Features and presentation

- **Destination discovery:** Searchable international city catalog with country names localized using the browser's internationalization APIs; custom destination entry is supported.
- **Trip constraints:** Budget, duration, travel pace, traveler type, must-include requests, and avoid preferences are composed into the itinerary prompt.
- **Currency choice:** A catalog destination proposes its local currency. The traveler can select another supported currency for the budget prompt. This is formatting and prompt context, not live exchange-rate conversion.
- **Trip inspiration:** Preset trip ideas can populate the planner form.
- **Appearance:** Light and dark themes, plus a system-preference mode in the theme state. Theme preference is stored on the current device. The Home screen provides the sun/moon control.
- **Localization:** The language state recognizes English, Spanish, French, Simplified Chinese, Japanese, Arabic, Russian, and Portuguese. Language preference is stored locally, the document language is updated, and Arabic sets right-to-left document direction. Untranslated keys fall back to English or the key name.
- **Motion and accessibility:** Theme and control transitions are targeted rather than applied indiscriminately to every nested element. Reduced-motion, reduced-transparency, and increased-contrast preferences have CSS handling; visible keyboard focus styles are provided.
- **Responsive layout:** The app uses a centered, mobile-first layout, a safe-area-aware bottom tab bar, and a minimum viewport width suitable for small phones.

## 5. Technical architecture

### Frontend

- **Vue 3** with single-file components and Composition API.
- **Vite** for development and production bundling.
- **Vue Router** with browser-history routing and lazy-loaded route components.
- **Vant** for mobile-oriented controls and UI components.
- **Axios** for the legacy recommendation request.
- Native `fetch` and `ReadableStream` handling for AI chat responses.
- **Marked** for Markdown parsing and **DOMPurify** for sanitizing rendered assistant output.

The application entry point is `src/main.js`. It installs Vant and Vue Router, imports the global stylesheet and Firebase initialization, and mounts `App.vue`. `App.vue` hosts the active route and shared bottom navigation. Global theme, language, and translation state are defined in `src/i18n.js`; common visual tokens and motion rules are in `src/style.css`.

### API and data flow

```text
Home form
  └─ builds itinerary prompt
      └─ sessionStorage handoff (with URL-query fallback)
          └─ Chat view
              └─ POST /api/travel/chat
                  └─ external AI backend (SSE or JSON)
```

The chat client accepts Server-Sent Events or JSON replies. The documented JSON response may provide a string in `content`, `response`, `answer`, or `message`. Failed HTTP responses and service-level errors are surfaced in the chat. The frontend cannot control the backend model's response limits or verify live travel facts.

The legacy Detail screen uses `POST /api/travel/recommend` with `city`, `budget`, and `days`. It expects a successful response with itinerary and optional budget/tips/warnings data.

Development requests under `/api` are proxied by Vite. The target defaults to the configured backend and can be overridden with `VITE_API_PROXY_TARGET` in `.env.local`. Production uses same-origin `/api` by default; configure a reverse proxy or set `VITE_API_BASE_URL` at build time.

### Firebase and persistence

- Firebase App is initialized in `src/firebase.js`.
- Firebase Authentication is used for email/password and social-provider sign-in.
- Firebase Analytics initialization is guarded by platform support.
- Language and theme preferences use browser `localStorage`.
- The generated itinerary handoff uses temporary `sessionStorage`, with a route-query fallback.
- Chat messages are held in the active view's in-memory state; the current frontend does not persist chat history or save completed trips to a user account.

The repository also contains a Firebase Data Connect configuration, a PostgreSQL schema, generated client files, sample queries/mutations, and seed data. The current frontend source does not import or call the generated Data Connect client. Treat this as a scaffold rather than an active saved-trip feature. Firebase Hosting configuration publishes the built static frontend; a Hosting deployment does not deploy the external AI backend or Data Connect service.

## 6. Repository layout

```text
.
├── firebase.json
├── dataconnect/
│   ├── dataconnect.yaml
│   ├── schema/
│   ├── example/
│   └── seed_data.gql
├── wayfarer-travel-planner/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.vue
│       ├── firebase.js
│       ├── i18n.js
│       ├── main.js
│       ├── router/
│       ├── components/
│       ├── utils/
│       └── views/
└── package.json
```

The root `package.json` declares the app as an npm workspace and provides convenience scripts. The frontend implementation lives in `wayfarer-travel-planner`.

## 7. Local development and build

Run commands from the repository root:

```sh
npm install
npm run dev
npm run build
npm run preview
```

For a local API server, create `wayfarer-travel-planner/.env.local` and set:

```dotenv
VITE_API_PROXY_TARGET=http://localhost:1236
```

For a production API served from a different origin, set the API prefix at build time, for example:

```dotenv
VITE_API_BASE_URL=https://api.example.com/api
```

Firebase Hosting is configured to run the build before deploying the contents of `wayfarer-travel-planner/dist`. Use the Firebase CLI and an appropriately configured Firebase project to deploy:

```sh
firebase deploy --only hosting
```

The frontend package currently defines development, build, and preview scripts; it does not define a dedicated test script.

## 8. Configuration and operational requirements

- Enable desired providers in Firebase Console under **Authentication → Sign-in method**.
- Configure Apple and Facebook provider credentials with their respective developer services.
- Add local and deployed domains to Firebase Authentication's authorized domains.
- Provide a reachable AI backend for `/api/travel/chat` and, if the legacy detail view is required, `/api/travel/recommend`.
- Configure a same-origin production reverse proxy or `VITE_API_BASE_URL`.
- Keep any privileged backend credentials on the server. Firebase web-app configuration is client-side configuration; it is not a replacement for Firebase security rules.

## 9. Current limitations and considerations

- The AI backend is external to this repository. Availability, model behavior, response length, and factual accuracy depend on that service.
- The app instructs the assistant not to invent live prices, opening hours, transport schedules, weather, or visa rules, but travelers still need to verify time-sensitive details with official sources.
- Currency selection does not convert values using current exchange rates. It provides currency context for the budget prompt.
- The legacy Detail page formats its total as CNY and the legacy recommendation API uses a simpler city/budget/days input than the main planner.
- Chat history is not persisted across view reloads, and authentication does not currently link generated plans to saved-trip storage.
- The Data Connect schema and example operations describe possible user, trip, member, activity, expense, and document records, but this frontend does not currently use them.
- Social sign-in will not work until each provider and authorized domain is configured in Firebase.

## 10. Possible next steps

These are suggestions, not claims about existing functionality:

1. Connect the Data Connect schema to authenticated trip save/load flows, and add ownership/authorization rules before exposing shared trip data.
2. Persist chat and generated itineraries with clear user consent and a way to delete saved data.
3. Add an explicit “estimate only” budget note and, if conversion is desired, use a maintained exchange-rate source with a visible rate timestamp.
4. Add focused automated tests for prompt construction, currency defaults, API stream parsing, and authentication error states.
5. Consider bringing the legacy Detail route's currency and error handling into alignment with the main planner.

---

This report describes the repository's frontend and configuration as inspected. Backend behavior and Firebase project settings must be verified in their respective services.
