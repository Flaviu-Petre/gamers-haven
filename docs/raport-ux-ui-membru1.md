# Raport UX & UI — Gamer's Haven (Secțiunea Membrului 1)

**Responsabilitate:** Player-ul audio (redare, pauză, volum), pagina individuală a fiecărui joc cu carusel de imagini, cardurile de joc clickabile și footer-ul echipei.

---

## 1. Rolul în arhitectura proiectului

Membrul 1 transformă scheletul inițial în experiența completă a vizitatorului: muzica de fundal controlabilă din header și o pagină dedicată pentru fiecare joc din catalog.

Module implementate sau modificate:
- **Serviciul audio** (`src/app/services/audio.service.ts`)
- **Player-ul audio** (`src/app/components/audio-player/`)
- **Pagina jocului** (`src/app/pages/game-detail/`) și ruta `game/:id` din `app.routes.ts`
- **Cardul de joc** (`src/app/components/game-card/`)
- **Footer** (`src/app/layout/footer/`)

Fișier nou în proiect: `public/assets/audio/soundtrack.mp3` (≈ 2 MB), coloana sonoră redată de player.

---

## 2. Principii UX (User Experience) aplicate

### 2.1. Controlul și libertatea utilizatorului (Euristica Nielsen #3)
- Muzica nu pornește singură: utilizatorul apasă **▶**, iar butonul devine **⏸**.
- **Pauza** păstrează poziția în melodie; `stop()` (folosit de pagina Postcard) o resetează la început.
- **Bara de volum** (0–100) este mereu vizibilă în header; la valoarea 0 pictograma devine 🔇.
- Melodia rulează în buclă și volumul ales se păstrează între pornire și pauză.

### 2.2. Vizibilitatea stării sistemului (Euristica Nielsen #1)
- Pictograma butonului arată starea reală (▶ / ⏸), iar eticheta „Soundtrack” rămâne fixă lângă el.
- Pictograma de volum are trei trepte: 🔇 (0), 🔈 (sub 50), 🔊 (50 și peste).
- Bara se umple cu culoarea de accent proporțional cu volumul.
- Dacă browserul blochează redarea sau fișierul lipsește, starea revine singură la „oprit”, deci butonul nu minte.

### 2.3. Stabilitatea layout-ului
Prima versiune schimba textul butonului („▶ Soundtrack” ↔ „⏹ Stop”), iar lățimea diferită muta bara de navigare. Butonul are acum dimensiune fixă (32×32px), deci schimbarea pictogramei nu deplasează nimic.

### 2.4. Navigare spre detalii (Euristica Nielsen #7 — flexibilitate și eficiență)
- **Întregul card** este clickabil și deschide `/game/<id>`, nu doar un buton mic.
- Tehnica folosită este „stretched link”: linkul de pe titlu acoperă cardul printr-un `::after`.
- Elementele interactive din interior („Recomandă în Postcard →”, „Vezi Gameplay” pe touch) rămân deasupra și își păstrează comportamentul.
- Previzualizarea gameplay la hover rămâne neschimbată.
- Titlul devine accentuat când cursorul este oriunde pe card.

### 2.5. Pagina jocului
- Conținut: imagine, gen, rating, titlu, descriere, dezvoltator, an, platforme, etichete și butonul **„Recomandă în Postcard”** (trimite titlul prin `?game=`).
- Link de întoarcere la galerie, vizibil sus.
- **Caruselul** parcurge imaginile jocului (gameplay și copertă) cu săgeți ‹ ›, puncte de navigare și tastele ← →; parcurgerea este circulară.
- Un identificator inexistent (`/game/xyz`) afișează un mesaj „Jocul nu a fost găsit” cu link spre galerie, în loc de o pagină goală.
- Titlul filei din browser se schimbă după joc („Gamer's Haven — Neon Ronin”).
- Datele vin din `GAMES_CATALOG`, deci nu este nevoie de backend sau bază de date.

### 2.6. Accesibilitate (A11y)
- Butonul de redare are `aria-label` dinamic („Redare” / „Pauză”), iar slider-ul are `aria-label="Volum"`.
- Caruselul este marcat `role="group"` cu `aria-roledescription="carusel"`, poate primi focus și reacționează la săgeți.
- Imaginile inactive primesc `aria-hidden`, iar punctul activ `aria-current`.
- Textele „Gameplay” / „Copertă” nu mai apar pe imagine (cerință de interfață), dar rămân ca etichete de accesibilitate pe puncte.
- Cardul clickabil are inel de focus desenat pe tot cardul când linkul de titlu primește focus.

---

## 3. Principii UI (User Interface) aplicate

- **Player compact în header:** buton ▶ / ⏸ de dimensiune fixă, eticheta „Soundtrack” și o bară de volum subțire, toate pe un singur rând, fără a încărca bara de navigare.
- **Bară de volum cu umplere:** partea până la valoarea curentă este colorată în culoarea de accent, restul rămâne discret, deci valoarea se citește dintr-o privire.
- **Carusel curat:** imaginea ocupă tot spațiul, iar controalele (săgeți laterale și puncte de navigare) stau deasupra ei; fără text suprapus.
- **Card clickabil:** cursorul de tip „mână” și titlul accentuat la hover arată că întregul card este un link.
- **Consecvență vizuală:** componentele noi folosesc *design tokens* din `styles.css` (culori, borduri, raze), deci se potrivesc cu restul aplicației.
- **Footer:** afișează echipa — Opriș Liviu Vlad, Popa Iulian Marian și Petre Flaviu Mihai.

---

## 4. Design Responsiv

| Lățime | Comportament |
| :--- | :--- |
| `≤ 600px` | Bara de volum se îngustează de la 90px la 60px |
| `≤ 767px` | Meniul de navigare devine un panou derulant, cu buton „hamburger” |
| `≤ 800px` | Pagina jocului trece de la două coloane (imagine + detalii) la o singură coloană |

---

## 5. Decizii tehnice

- **`HTMLAudioElement` creat leneș** în `AudioService`: elementul se instanțiază la prima apăsare pe play, deci nu se încarcă audio cât timp utilizatorul nu îl cere.
- **`play()` returnează o promisiune**; respingerea ei (autoplay blocat, fișier lipsă) este prinsă și readuce `isPlaying` pe `false`.
- **Angular Signals** pentru starea audio (`isPlaying`, `volume`) și pentru carusel (`slideIndex`, `slides`, `game` ca `computed`); componentele reacționează automat.
- **Pagină lazy-loaded** (`loadComponent`): codul paginii jocului se descarcă doar la prima vizită (≈ 7.5 kB brut).
- **Parametru de rută citit cu `toSignal(paramMap)`**: trecerea de la un joc la altul reutilizează componenta, iar caruselul revine automat la primul slide.
- **Titlu dinamic** prin serviciul `Title`, actualizat într-un `effect`.
- **Compatibilitate bară de volum:** stilizată pentru WebKit și pentru Firefox (`::-webkit-slider-thumb`, `::-moz-range-thumb`).

---

## 6. Testare

- `ng build` (producție) rulează fără erori; pagina `game-detail` apare ca lazy chunk separat.
- Verificările comportamentului în browser (redare cu sunet real, glisarea volumului, navigarea cu tastele în carusel, `/game/<id>` valid și invalid, layout la 390px / 768px / 1280px) **nu au fost făcute în acest raport**; ele trebuie rulate manual înainte de prezentare.
- Nu există capturi de ecran pentru această secțiune în `docs/`.

---

## 7. Observații și limitări cunoscute

- **Număr de imagini:** fiecare joc are doar două imagini (copertă și gameplay), deci caruselul alternează între ele. Pentru mai multe se poate adăuga un câmp `gallery: string[]` în modelul `Game`.
- **Link de întoarcere:** „Înapoi la Galerie” folosește fragmentul `#game-gallery`; derularea la secțiune depinde de activarea scroll-ului pe ancoră în configurația routerului.

---

## 8. Integrarea cu ceilalți membri

- **Membru 2 (Rutare & Galerie):** ruta `game/:id` se adaugă lângă `postcard` și `**`, în același stil (lazy, cu `data.routeKey`). Cardul de joc primește doar un link pe titlu; logica de hover și preîncărcare rămâne neatinsă.
- **Membru 3 (Postcard):** metoda `AudioService.stop()` folosită de pagina Postcard oprește acum redarea reală și resetează poziția. Butonul „Recomandă în Postcard” de pe pagina jocului folosește același `?game=<Titlu>` ca galeria.
