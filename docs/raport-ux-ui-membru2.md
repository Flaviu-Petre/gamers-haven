# Raport UX & UI — Gamer's Haven (Secțiunea Membrului 2)

**Responsabilitate:** Sistemul de rutare Angular, Galeria Interactivă de Jocuri (efect hover Copertă → Gameplay) și Designul Responsiv Multi-Device.

---

## 1. Rolul în arhitectura proiectului

În cadrul aplicației **Gamer's Haven (Indie & Action Game Showcase)**, componentele dezvoltate de Membrul 2 asigură legătura structurală dintre pagini (arhitectura de navigare SPA) și nucleul vizual interactiv al site-ului (galeriile de jocuri cu previzualizare dinamică de gameplay).

Principalele module implementate:
- **Arhitectura de rutare** (`src/app/app.routes.ts`, `src/app/app.config.ts`, `src/app/services/navigation.service.ts`)
- **Navigare responsivă și pagină 404** (`src/app/layout/header/`, `src/app/pages/not-found/`)
- **Galeria interactivă și cardurile de joc** (`src/app/components/game-gallery/`, `src/app/components/game-card/`, `src/app/data/games.data.ts`)

---

## 2. Principii UX (User Experience) aplicate

### 2.1. Navigare SPA fluidă și Arhitectura Informației
- **Single Page Application (SPA) cu Angular Router:** Trecerea între pagina principală (`/`) și pagina dedicată vederii digitale (`/postcard`) se face fără reîncărcarea paginii, eliminând flash-urile albe și păstrând contextul aplicației (inclusiv starea serviciilor partajate).
- **Încărcare leneșă (Lazy Loading):** Rutele `/postcard` și `**` (404) sunt încărcate la cerere (`loadComponent`), reducând dimensiunea pachetului inițial (chunk-urile lazy au ~1 KB transferat) și accelerând timpul de încărcare al paginii de pornire.
- **Vizibilitatea stării curente (Euristica Nielsen #1):** Link-urile din bara de navigare folosesc `RouterLinkActive`, evidențiind clar pagina activă printr-un stil de tip „pill” cu accent cian (`Galerie Jocuri`) sau magenta (`Postcard`). În plus, titlul tab-ului browserului se actualizează automat pentru fiecare rută.
- **Continuitate contextuală între module (Query Parameters):** Fiecare card din galerie include acțiunea *„Recomandă în Postcard →”*, care navighează către `/postcard?game=<Titlu>`. Pagina Postcard (Membrul 3) primește automat numele jocului prin `withComponentInputBinding()`, eliminând necesitatea ca utilizatorul să tasteze manual titlul jocului dorit.
- **Recuperare prietenoasă din erori (Euristica Nielsen #9):** Accesarea unei adrese inexistente afișează o pagină dedicată `404` (*„Nivelul nu a fost găsit”*) în tematica de gaming, cu butoane directe de revenire la Galerie sau Postcard.
- **Restaurarea scroll-ului:** Prin `withInMemoryScrolling({ scrollPositionRestoration: 'enabled' })`, fiecare navigare către o pagină nouă resetează poziția scroll-ului la începutul paginii, comportament natural și previzibil pentru utilizator.

### 2.2. Interactivitate imediată și performanță percepută (Hover Copertă → Gameplay)
- **Schimbare dinamică a sursei imaginii (`[src]`):** În `GameCardComponent`, un `signal` reactiv urmărește interacțiunea utilizatorului (`mouseenter`/`mouseleave` pe desktop, `focusin`/`focusout` pentru navigare cu tastatura și buton dedicat de comutare pe ecrane touch). Semnalul derivat (`computed`) schimbă dinamic atributul `[src]` și `[alt]` al elementului `<img>` din coperta oficială în captura de gameplay.
- **Zero latență prin preîncărcare (Preloading):** La inițializarea fiecărui card (`ngOnInit`), imaginea de gameplay este preîncărcată în memoria browserului (`new Image()`), astfel încât comutarea la primul hover este instantanee, fără sacadări sau imagini goale.
- **Explorare controlată de utilizator (Euristica Nielsen #3):** Galeria include filtre rapide după gen (*Toate, Action, RPG, Sci-Fi, Indie, Racing*), un contor dinamic (*„X din 6 jocuri”*) și un comutator global (*„Previzualizează Gameplay (Toate)”*) util atât pe dispozitive fără mouse, cât și în prezentări.

### 2.3. Accesibilitate (Accessibility / A11y)
- Navigare completă din tastatură cu indicator clar `:focus-visible` pe toate link-urile și butoanele.
- Suport pentru comutarea copertă → gameplay și prin focus de tastatură (`focusin`/`focusout`), nu doar cu mouse-ul.
- Atribute ARIA semantice: `aria-label` pe navigare și filtre, `role="tablist"` / `role="tab"` + `aria-selected` pe filtrele de gen, `aria-pressed` pe butoanele toggle și `aria-expanded` pe meniul hamburger mobil.
- Text alternativ (`[alt]`) actualizat dinamic în funcție de starea imaginii (copertă vs. captură de gameplay).

---

## 3. Principii UI (User Interface) aplicate

### 3.1. Limbaj vizual și sistem de design coerent
- **Tematică Dark Gaming & Contrast ridicat:** Fundal întunecat (`#090b14` / `#171c32`) cu text deschis (`#f1f5f9`, contrast > 12:1) și accente neon controlate (`#00e5ff` cian pentru interacțiune/navigare și `#ff2e97` magenta pentru acțiuni CTA/Postcard).
- **Tipografie ierarhizată:** Font geometric de impact (`Space Grotesk`) pentru titluri și brand, combinat cu `Inter` pentru lizibilitate optimă în descrieri și etichete.
- **Raport de aspect uniform (`16:9`):** Toate imaginile din galerie folosesc `aspect-ratio: 16 / 9` și grafică vectorială SVG dedicată (atât coperți artistice, cât și capturi de gameplay cu HUD), prevenind fenomenul de *Cumulative Layout Shift (CLS)*.

### 3.2. Micro-interacțiuni și feedback vizual
- La hover pe un card, acesta se ridică ușor (`translateY(-6px)`), primește o bordură și o strălucire subtilă neon, imaginea face un zoom discret (`scale(1.04)`), iar badge-ul se transformă din `COPERTĂ` în `● GAMEPLAY` (cu indicator animat de tip pulse).
- Pentru a nu obstrucționa elementele HUD din colțurile de sus ale capturii de gameplay, badge-ul de rating se estompează lin în timpul previzualizării, iar eticheta `● GAMEPLAY` se poziționează discret în partea inferioară.

---

## 4. Design Responsiv Multi-Device

Adaptarea interfeței a fost proiectată **Mobile-First**, folosind CSS Grid, unități fluide (`clamp()`) și media queries clare:

| Dispozitiv | Breakpoint | Layout Galerie | Navigare Header | Interacțiune Hover/Touch |
| :--- | :--- | :--- | :--- | :--- |
| **Mobil** | `< 640px` | 1 coloană (`1fr`) | Meniu hamburger extensibil (`< 768px`), fără wrapping pe logo/audio | Buton dedicat *„Vezi Gameplay / Vezi Coperta”* vizibil direct pe card |
| **Tabletă** | `640px – 1023px` | 2 coloane (`repeat(2, 1fr)`) | Meniu hamburger până la `767px`, bară orizontală de la `768px` | Suport atât pentru hover, cât și pentru atingere (media query `hover: none`) |
| **Desktop** | `≥ 1024px` | 3 coloane (`repeat(3, 1fr)`) | Bară completă orizontală sticky cu `backdrop-filter: blur` | Hover instantaneu copertă → gameplay + indicativ discret |

---

## 5. Integrarea cu ceilalți membri ai echipei

- **Pentru Membrul 1 (Home & Audio):** Layout-ul de bază (`HeaderComponent`, `FooterComponent`, `HomeComponent`) și design tokens din `styles.css` sunt pregătite modular; player-ul audio se integrează direct în slotul dedicat din header fără a afecta rutarea.
- **Pentru Membrul 3 (Postcard & Stări Dinamice):** Ruta `/postcard` expune metadata `{ pauseAudio: true }`, serviciul `NavigationService` oferă semnalul `isPostcardRoute()`, iar parametrul `?game=...` ajunge automat în `PostcardComponent` ca `input()`.
