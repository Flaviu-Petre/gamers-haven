# Prezentare PPT — Slide-urile Membrului 2 (Gamer's Haven)

Structură gata de copiat în prezentarea comună PowerPoint / Google Slides (5 slide-uri concise + note de vorbit pentru demonstrația tehnică).

---

## Slide 1: Rolul Membrului 2 — Rutare & Galeria Interactivă
**Titlu slide:** Arhitectura de Rutare & Galeria Interactivă (Membru 2)

**Puncte cheie (pe slide):**
- **Proiect:** Gamer's Haven — Indie & Action Game Showcase (Angular 21)
- **Obiectiv 1:** Configurarea sistemului de rutare SPA (Home ↔ Postcard + 404)
- **Obiectiv 2:** Galerie interactivă cu schimbare dinamică a imaginii la hover (Copertă → Gameplay)
- **Obiectiv 3:** Design complet responsiv (Mobil, Tabletă, Desktop) și integrare cu modulele echipei

**Ce spui la prezentare (~20s):**
> „Eu sunt Membrul 2 și m-am ocupat de două piese esențiale ale aplicației Gamer's Haven: arhitectura de navigare în Angular și galeria interactivă de jocuri cu efect de hover și design responsiv.”

---

## Slide 2: Sistemul de Rutare Angular (SPA & Lazy Loading)
**Titlu slide:** Sistemul de Rutare Angular (`app.routes.ts`)

**Puncte cheie (pe slide):**
- **Navigare SPA fără reload** prin `RouterOutlet`, `RouterLink` și `RouterLinkActive`
- **Rute configurate:**
  - `/` (`''`) → Pagina principală (`HomeComponent`)
  - `/postcard` → Încărcare **lazy** (`loadComponent`) + suport `?game=<Titlu>`
  - `/**` → Pagină dedicată **404** (`NotFoundComponent`) cu revenire rapidă
- **Integrare cu Membrul 3:**
  - `NavigationService` expune semnalul `isPostcardRoute()` și metadata `{ pauseAudio: true }` pentru oprirea automată a muzicii pe Postcard
  - Transmitere directă a jocului recomandat din card către formularul Postcard prin query params

**Element vizual recomandat:**
- Screenshot scurt din `src/app/app.routes.ts` + captură cu bara de navigare activă și pagina `404`.

**Ce spui la prezentare (~35s):**
> „Am configurat Angular Router cu încărcare lazy pentru pagina Postcard și o pagină dedicată 404. Folosim `withComponentInputBinding()`, astfel încât atunci când dai click pe «Recomandă în Postcard» de pe un joc, titlul ajunge automat prin URL în pagina Membrului 3. De asemenea, `NavigationService` expune starea rutei curente pentru ca muzica să poată fi oprită automat la intrarea pe Postcard.”

---

## Slide 3: Galeria Interactivă — Logica Hover (Copertă → Gameplay)
**Titlu slide:** Galeria Interactivă: Comutare Dinamică `[src]` la Hover

**Puncte cheie (pe slide):**
- **6 jocuri Indie & Action**, fiecare cu pereche dedicată de imagini (Copertă + Captură Gameplay cu HUD)
- **Implementare reactivă cu Angular Signals (`GameCardComponent`):**
  - Evenimente `(mouseenter)` / `(mouseleave)` și `(focusin)` / `(focusout)` pentru accesibilitate
  - `computed()` schimbă dinamic `[src]` și `[alt]` pe `<img>`
- **Optimizare UX:** Preîncărcare (`new Image()`) în `ngOnInit` → tranziție instantanee, fără flicker
- **Controale extra:** Filtrare după gen (`Action`, `RPG`, `Sci-Fi`, `Indie`, `Racing`) + buton global de previzualizare gameplay

**Element vizual recomandat:**
- Captură comparativă Side-by-Side pe cardul *Neon Ronin*: Stânga = stare normală (`COPERTĂ`), Dreapta = stare hover (`● GAMEPLAY`).

**Ce spui la prezentare (~40s):**
> „În componenta `GameCardComponent`, am implementat logica prin care sursa imaginii se schimbă dinamic la hover folosind Angular Signals. Pentru o experiență instantanee, imaginile de gameplay sunt preîncărcate la inițializare. În plus, am adăugat suport pentru tastatură și un buton de filtrare pe genuri pentru a îmbunătăți navigarea în catalog.”

---

## Slide 4: Design Responsiv Multi-Device & Decizii UX/UI
**Titlu slide:** Adaptare Responsivă (Desktop · Tabletă · Mobil)

**Puncte cheie (pe slide):**
- **CSS Grid Mobile-First:**
  - Desktop (`≥ 1024px`) → **3 coloane**
  - Tabletă (`640px – 1023px`) → **2 coloane**
  - Mobil (`< 640px`) → **1 coloană**
- **Header responsiv:** Meniu hamburger sub `768px` cu `aria-expanded` și închidere automată la click pe rută
- **Adaptare pentru ecrane Touch (`@media (hover: none)`):** Pe mobil, hint-ul de hover devine un buton interactiv *„Vezi Gameplay / Vezi Coperta”*
- **UI & Accesibilitate:** Raport fix `16:9` (fără layout shift), contrast ridicat dark-neon și colțuri HUD libere în modul Gameplay

**Element vizual recomandat:**
- Colaj cu 2 capturi din browser: Desktop (`1280px`, 3 coloane) lângă Mobil (`390px`, 1 coloană + meniu hamburger deschis).

**Ce spui la prezentare (~35s):**
> „Design-ul a fost construit mobile-first cu CSS Grid: 3 coloane pe desktop, 2 pe tabletă și 1 coloană pe mobil. Pentru că pe telefon nu există hover clasic, am detectat ecranele touch din CSS și am afișat un buton dedicat de comutare Copertă/Gameplay, alături de un meniu hamburger în header.”

---

## Slide 5: Demo Live & Structură Git
**Titlu slide:** Demo Tehnic & Organizare GitHub

**Puncte cheie (pe slide):**
- **Demo Live pe `localhost:4200`:**
  1. Hover pe carduri (Copertă → Gameplay) + filtrare după gen
  2. Click pe *„Recomandă în Postcard →”* (observăm URL-ul `/postcard?game=...`)
  3. Testare rută invalidă (`/test`) → pagină `404` → revenire la Galerie
  4. Redimensionare în DevTools (390px mobil) → 1 coloană + meniu hamburger + buton touch
- **Organizare curată pe GitHub:**
  - `Commit 1`: Proiect de bază modular pentru toți cei 3 membri
  - `Commit 2`: Implementarea completă pentru Membrul 2 + documentație UX/UI

**Ce spui la prezentare (~15s + demo):**
> „Acum vă arăt rapid aplicația live: schimbarea imaginilor la hover, filtrarea pe genuri, navigarea SPA către Postcard cu transmiterea jocului selectat, pagina 404 și comportamentul responsiv pe mobil.”
