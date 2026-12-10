# Gamer's Haven — Indie & Action Game Showcase

A web project built with **Angular**, dedicated to Indie & Action video games, with an interactive gallery (cover → gameplay hover effect), a music player for the soundtrack and a dedicated "Postcard" page for sending a digital postcard.

---

## Quick start (for all members)

### Requirements
- **Node.js** (v20 / v22 / v24) and **npm**

### Install and run locally
```bash
git clone <GITHUB_REPO_URL>
cd gamers-haven
npm install
npm start
```
The app will start at [http://localhost:4200](http://localhost:4200).

### Verification build
```bash
npm run build
```

---

## Project structure and task assignment

Each member has dedicated folders and files to avoid Git conflicts:

```text
src/app/
├── app.routes.ts                 # [Member 2] Angular routing system (Home, lazy Postcard, 404)
├── data/
│   └── games.data.ts             # [Member 2] Game catalog (cover + gameplay)
├── models/
│   └── game.model.ts             # Shared game model
├── services/
│   ├── audio.service.ts          # [Member 1 & Member 3] Shared audio service
│   └── navigation.service.ts     # [Member 2] Current route state & navigation helpers
├── layout/
│   ├── header/                   # [Member 1] Design & audio slot | [Member 2] Router navigation & responsive
│   └── footer/                   # [Member 1] Main footer
├── components/
│   ├── audio-player/             # [Member 1] Audio player (Play/Stop, volume)
│   ├── game-card/                # [Member 2] Interactive card ([src] swap on hover/focus/touch)
│   └── game-gallery/             # [Member 2] Interactive gallery (filtering + responsive grid)
└── pages/
    ├── home/                     # [Member 1] Home page UI
    ├── postcard/                 # [Member 3] Postcard form + validation + automatic audio stop
    └── not-found/                # [Member 2] Dedicated 404 page
```

### Assignment by member
1. **Member 1 — Home Page and Audio Player**
   - Main interface (`pages/home/`, `layout/header/`, `layout/footer/`).
   - Working audio player with Play/Stop and volume (`components/audio-player/`, `services/audio.service.ts`).
2. **Member 2 — Routing and the Interactive Gallery**
   - Setting up the Angular routing architecture (`app.routes.ts`, `routerLink` links between Home and Postcard).
   - Interactive gallery that swaps the image source on hover (cover → gameplay) with a responsive multi-device design (`components/game-gallery/`).
3. **Member 3 — Postcard Page and Dynamic States**
   - Custom "Postcard / Letter" page with an interactive form: Last name, First name, Message (`pages/postcard/`).
   - Dynamic states and validation (enabling/disabling the Send button, automatically stopping the background music when entering `/postcard` using `AudioService.stop()`).

---

## Shared deliverables
- **UX/UI report**: Each member writes the section covering their own components.
- **PPT presentation**: Each member adds their own slides with technical explanations and screenshots from the app.
