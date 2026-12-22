# OpenRoad

A lightweight browser driving simulator with an original circuit time trial and a fictional Bengaluru free-drive district. Built from procedural geometry with no third-party vehicle models or paid asset dependencies.

**Play:** https://openroad-gamma.vercel.app

## Run locally

```sh
npm install
npm run dev
```

## Controls

- W / ↑ accelerate · S / ↓ brake and reverse · A / D steer
- C switches between chase, cockpit, and hood views
- R resets the car · Escape is not currently bound; use Pause
- Drive close to a landmark and use the on-screen prompt to interact

## Current experience

- Procedurally generated club circuit and compact Bengaluru-inspired street district
- Three selectable fictional everyday vehicle profiles
- Keyboard driving, reverse, steering, animated wheels, and chase, cockpit, and hood camera views
- Circuit time-trial session with lap timing and track map
- Live speed and fuel displays, district map, landmark interactions, and simple mission tracking
- Fuel top-ups, cafe orders, parking challenge, and time-of-day settings

## Architecture

Vite serves a React and TypeScript app. React Three Fiber renders the Three.js environment. The city is built from reusable procedural building, street, and vehicle components in `src/App.tsx`; the HUD and interactions are React state; `src/style.css` defines the responsive interface.

## Configuration

No API keys or external services are required. A future server-side Gemini integration could use a server-only `GEMINI_API_KEY`; do not place private keys in `VITE_*` variables because those are shipped to browsers. Weather currently uses a local simulated setting.

## Production

```sh
npm run build
npm run preview
```

## Demo storyboard (60–90 seconds)

1. (0–10s) Open on the title, introduce the quiet neighbourhood.
2. (10–25s) Start driving; show acceleration, steering, and the chase view.
3. (25–40s) Follow the district map toward Monsoon Fuel and refuel.
4. (40–55s) Cruise to Kaapi Corner and place an order.
5. (55–70s) Show the parking interaction and mission list.
6. (70–85s) Switch time of day, show the compact streets, end on the OpenRoad title.

## Credits

All displayed buildings, vehicle geometry, road layout, signs, and interactions are original procedural work for OpenRoad. No third-party game assets or models are used. UI icons are from Lucide (ISC). Fonts load from Google Fonts: DM Sans, DM Mono, Playfair Display.


