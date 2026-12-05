# Prezentare PPT — Slide-urile Membrului 3 (Gamer's Haven)

Structură gata de copiat în prezentarea comună PowerPoint / Google Slides (4 slide-uri + note de vorbit).

---

## Slide 1: Rolul Membrului 3 — Pagina Postcard
**Titlu slide:** Vedere Digitală & Stări Dinamice (Membru 3)

**Puncte cheie (pe slide):**
- **Obiectiv 1:** Formular de vedere cu Nume, Prenume și Mesaj
- **Obiectiv 2:** Validări dinamice și buton „Trimitere” activ doar când datele sunt corecte
- **Obiectiv 3:** Oprirea automată a muzicii de fundal la intrarea pe `/postcard`

**Element vizual recomandat:** `screenshots-membru3/01-formular-gol.png`

**Ce spui la prezentare (~20s):**
> „Eu sunt Membrul 3 și am construit pagina Postcard, unde utilizatorul trimite unui prieten o vedere digitală cu o recomandare de joc.”

---

## Slide 2: Validări și stări dinamice
**Titlu slide:** Reactive Forms: Validare în timp real

**Puncte cheie (pe slide):**
- Nume / Prenume: 2–40 caractere, doar litere (inclusiv diacritice), spații, cratimă, apostrof
- Mesaj: 10–300 caractere, cu contor live
- Textul format doar din spații este respins
- Stări: **editare → se trimite → trimis** (trimitere simulată, fără backend)

**Element vizual recomandat:** `02-erori-validare.png` lângă `04-vedere-trimisa.png`

**Ce spui la prezentare (~35s):**
> „Formularul folosește Reactive Forms cu un validator propriu. Butonul de trimitere este dezactivat până când toate câmpurile sunt corecte, iar un indiciu arată ce mai lipsește. La trimitere, formularul se blochează, apoi apare confirmarea. Trimiterea este simulată, pentru că aplicația nu are server.”

---

## Slide 3: Integrarea cu audio și galeria
**Titlu slide:** Oprire automată audio & joc pre-selectat

**Puncte cheie (pe slide):**
- `inject(AudioService).stop()` în constructorul paginii
- `/postcard?game=<Titlu>` → titlu, mesaj sugerat și copertă pe vedere
- Sugestia nu suprascrie textul scris de utilizator
- Previzualizare live a vederii; 2 coloane pe desktop, 1 pe mobil

**Element vizual recomandat:** `05-joc-din-galerie.png` și `06-mobil-390px.png`

**Ce spui la prezentare (~35s):**
> „Când intri pe pagina Postcard, muzica se oprește automat. Dacă vii din galerie, jocul ales apare deja pe vedere, cu coperta lui și un mesaj sugerat, pe care îl poți modifica. Pe vedere se vede în timp real ceea ce scrii.”

---

## Slide 4: Demo Live
**Titlu slide:** Demo: de la galerie la vederea trimisă

**Puncte cheie (pe slide):**
1. Pornește „Soundtrack” pe pagina principală
2. Click pe *„Recomandă în Postcard →”* (muzica se oprește, jocul apare pe vedere)
3. Introdu date greșite (erori, buton dezactivat)
4. Corectează datele → *„Trimitere”* → confirmare → *„Trimite altă vedere”*

**Ce spui la prezentare (~15s + demo):**
> „Vă arăt acum fluxul complet, de la alegerea unui joc până la trimiterea vederii.”
