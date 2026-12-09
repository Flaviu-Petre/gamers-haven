# Prezentare PPT — Slide-urile Membrului 1 (Gamer's Haven)

Structură gata de copiat în prezentarea comună PowerPoint / Google Slides (4 slide-uri + note de vorbit).

> Nu există încă capturi de ecran pentru această secțiune. Elementele vizuale de mai jos trebuie făcute înainte de prezentare (de exemplu în `docs/screenshots-membru1/`).

---

## Slide 1: Rolul Membrului 1 — Audio și pagina jocului
**Titlu slide:** Coloană sonoră & Pagina fiecărui joc (Membru 1)

**Puncte cheie (pe slide):**
- **Obiectiv 1:** Player audio în header: redare / pauză și bară de volum
- **Obiectiv 2:** Pagină dedicată pentru fiecare joc, cu carusel de imagini
- **Obiectiv 3:** Card de joc clickabil în întregime, care duce la pagina jocului

**Element vizual recomandat:** captură a header-ului cu player-ul și a galeriei.

**Ce spui la prezentare (~20s):**
> „Eu sunt Membrul 1. Am făcut muzica de fundal cu control de volum, pagina fiecărui joc și legătura dintre galerie și această pagină.”

---

## Slide 2: Player audio cu volum
**Titlu slide:** Audio real: Play, Pauză și Volum

**Puncte cheie (pe slide):**
- `AudioService` cu `HTMLAudioElement` real, creat la prima apăsare pe play
- Melodie în buclă; pauza păstrează poziția, `stop()` o resetează
- Slider de volum 0–100 cu pictogramă în trei trepte (🔇 / 🔈 / 🔊)
- Butonul are dimensiune fixă, deci meniul de navigare nu se mută la schimbarea ▶ / ⏸
- Dacă redarea eșuează, starea revine pe „oprit”

**Element vizual recomandat:** header-ul cu butonul ▶ și cu ⏸, alături de slider-ul de volum.

**Ce spui la prezentare (~35s):**
> „Serviciul audio folosește un element audio real. Utilizatorul pornește muzica, o poate pune pe pauză și își alege volumul din bara de lângă buton. Pagina Postcard folosește în continuare oprirea automată, care acum oprește sunetul de fapt.”

---

## Slide 3: Pagina jocului și cardul clickabil
**Titlu slide:** `/game/:id` — o pagină pentru fiecare joc

**Puncte cheie (pe slide):**
- Date din catalogul local `GAMES_CATALOG` (fără backend)
- Carusel: săgeți, puncte și tastele ← → ; parcurgere circulară
- Tot cardul din galerie este un link („stretched link”); butoanele din card rămân funcționale
- Id inexistent → mesaj „Jocul nu a fost găsit”; titlul filei se schimbă după joc
- Pagina se încarcă lazy, doar la prima vizită

**Element vizual recomandat:** pagina unui joc cu caruselul, lângă galeria cu cursorul pe un card.

**Ce spui la prezentare (~35s):**
> „Din galerie, un click oriunde pe card deschide pagina jocului. Acolo se văd imaginile într-un carusel, detaliile și un buton care trimite jocul în Postcard. Datele vin din același catalog ca galeria, deci nu avem nevoie de bază de date.”

---

## Slide 4: Demo Live
**Titlu slide:** Demo: de la muzică la pagina unui joc

**Puncte cheie (pe slide):**
- Footer cu numele echipei

**Demo (pași):**
1. Pornește „Soundtrack” și mută bara de volum
2. Click pe un card din galerie → pagina jocului
3. Parcurge imaginile cu săgeți și cu tastele ← →
4. *„Recomandă în Postcard”* → muzica se oprește, jocul apare pe vedere
5. Deschide `/game/xyz` pentru mesajul „joc negăsit”

**Ce spui la prezentare (~15s + demo):**
> „Vă arăt acum fluxul: pornesc muzica, deschid un joc, trec prin imagini și îl recomand într-o vedere.”
