# Gamer's Haven — Indie & Action Game Showcase

Proiect web realizat în **Angular**, dedicat jocurilor video Indie & Action, cu o galerie interactivă (efect hover copertă → gameplay), player muzical pentru coloana sonoră și pagină dedicată „Postcard” pentru trimiterea unei vederi digitale.

---

## Pornire rapidă (pentru toți membrii)

### Cerințe
- **Node.js** (v20 / v22 / v24) și **npm**

### Instalare și rulare locală
```bash
git clone <URL_REPO_GITHUB>
cd gamers-haven
npm install
npm start
```
Aplicația va porni pe [http://localhost:4200](http://localhost:4200).

### Build de verificare
```bash
npm run build
```

---

## Structura proiectului și repartizarea sarcinilor

Fiecare membru are foldere și fișiere dedicate pentru a evita conflictele în Git:

```text
src/app/
├── app.routes.ts                 # [Membru 2] Sistemul de rutare Angular (Home, Postcard lazy, 404)
├── data/
│   └── games.data.ts             # [Membru 2] Catalogul jocurilor (copertă + gameplay)
├── models/
│   └── game.model.ts             # Model comun pentru jocuri
├── services/
│   ├── audio.service.ts          # [Membru 1 & Membru 3] Serviciu audio partajat
│   └── navigation.service.ts     # [Membru 2] Stare rută curentă & helperi navigare
├── layout/
│   ├── header/                   # [Membru 1] Design & slot audio | [Membru 2] Navigare Router & responsiv
│   └── footer/                   # [Membru 1] Footer principal
├── components/
│   ├── audio-player/             # [Membru 1] Player audio (Play/Stop, volum)
│   ├── game-card/                # [Membru 2] Card interactiv (schimbare [src] la hover/focus/touch)
│   └── game-gallery/             # [Membru 2] Galeria interactivă (filtrare + grid responsiv)
└── pages/
    ├── home/                     # [Membru 1] Interfața paginii de pornire
    ├── postcard/                 # [Membru 3] Formular Postcard + validări + oprire automată audio
    └── not-found/                # [Membru 2] Pagină dedicată 404
```

### Repartizarea pe membri
1. **Membru 1 — Pagina de pornire și Player-ul Audio**
   - Interfața principală (`pages/home/`, `layout/header/`, `layout/footer/`).
   - Player audio funcțional cu Play/Stop și volum (`components/audio-player/`, `services/audio.service.ts`).
2. **Membru 2 — Rutare și Galeria interactivă**
   - Configurarea arhitecturii de rutare Angular (`app.routes.ts`, legături `routerLink` între Home și Postcard).
   - Galeria interactivă cu schimbarea sursei imaginii la hover (copertă → gameplay) și design responsiv multi-device (`components/game-gallery/`).
3. **Membru 3 — Pagina Postcard și Stări Dinamice**
   - Pagina custom „Vedere / Scrisoare” cu formular interactiv: Nume, Prenume, Mesaj (`pages/postcard/`).
   - Stări și validări dinamice (enable/disable buton Trimitere, oprirea automată a muzicii de fundal la intrarea pe `/postcard` folosind `AudioService.stop()`).

---

## Livrabile comune
- **Raport UX/UI**: Fiecare membru redactează secțiunea aferentă componentelor proprii.
- **Prezentare PPT**: Fiecare membru adaugă slide-urile proprii cu explicații tehnice și capturi din aplicație.
