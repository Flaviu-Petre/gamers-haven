# Raport UX & UI — Gamer's Haven (Secțiunea Membrului 3)

**Responsabilitate:** Pagina Postcard („Vedere / Scrisoare digitală”), formularul interactiv, stările și validările dinamice și oprirea automată a muzicii de fundal.

---

## 1. Rolul în arhitectura proiectului

Pagina `/postcard` este locul în care vizitatorul trece de la explorarea galeriei la o acțiune: trimiterea unei recomandări de joc sub forma unei vederi digitale.

Module implementate:
- **Pagina Postcard** (`src/app/pages/postcard/postcard.*`)
- **Reguli de validare** (`src/app/pages/postcard/postcard.validators.ts`)
- **Previzualizarea vederii** (`src/app/pages/postcard/postcard-preview/`)

---

## 2. Principii UX (User Experience) aplicate

### 2.1. Prevenirea erorilor (Euristica Nielsen #5)
- Butonul **„Trimitere”** rămâne dezactivat până când toate cele trei câmpuri sunt corecte.
- Un text format doar din spații este considerat gol.
- Reguli de validare (aplicate textului fără spațiile de la capete):

| Câmp | Reguli |
| :--- | :--- |
| **Nume** | obligatoriu, 2–40 caractere, litere (inclusiv diacritice), spații, cratimă, apostrof |
| **Prenume** | aceleași reguli ca la Nume |
| **Mesaj** | obligatoriu, 10–300 caractere, cu contor live |

### 2.2. Recunoașterea și corectarea erorilor (Euristica Nielsen #9)
- Erorile apar abia după ce utilizatorul a trecut printr-un câmp, deci un formular nou nu este „plin de roșu”.
- Mesajele sunt în limba română și spun concret ce trebuie corectat.
- Sub butonul dezactivat, un indiciu enumeră câmpurile care mai trebuie completate.

### 2.3. Vizibilitatea stării sistemului (Euristica Nielsen #1)
- Formularul are trei stări: **editare → se trimite → trimis**.
- În timpul trimiterii, câmpurile și butonul sunt blocate, prevenind trimiterea dublă.
- După trimitere apare o confirmare cu opțiunea **„Trimite altă vedere”**.
- Trimiterea este **simulată** (aplicația nu are backend), iar interfața spune acest lucru explicit.

### 2.4. Oprirea automată a muzicii
La intrarea pe `/postcard`, componenta apelează `AudioService.stop()`, astfel încât utilizatorul își poate scrie mesajul fără fundal sonor. Comportamentul funcționează din meniu, din galerie și la accesarea directă a adresei. Utilizatorul poate reporni muzica manual, păstrând controlul (Euristica Nielsen #3).

### 2.5. Continuitate cu galeria (efort minim din partea utilizatorului)
- Linkul *„Recomandă în Postcard →”* deschide pagina cu jocul selectat, un mesaj sugerat și coperta jocului pe vedere.
- Textul scris de utilizator nu este niciodată suprascris de sugestie.
- Titlurile care nu există în catalog (introduse manual în URL) sunt ignorate.

### 2.6. Accesibilitate (A11y)
- Fiecare câmp are o etichetă `<label>` asociată.
- Erorile sunt legate de câmpuri prin `aria-invalid` și `aria-describedby`.
- Stările „se trimite” și „trimisă” sunt anunțate printr-o regiune `aria-live`.
- După trimitere, focusul se mută pe butonul „Trimite altă vedere”.

---

## 3. Principii UI (User Interface) aplicate

- **Metafora vederii:** previzualizare live cu coperta jocului în față, „hârtie” crem, timbru, mesaj și semnătură. Utilizatorul vede rezultatul înainte de trimitere.
- **Consecvență vizuală:** se folosesc design tokens din `styles.css` (fundal întunecat, accent cian la focus, magenta pentru erori și acțiunea principală).
- **Feedback vizual:** buton cu gradient, atenuat când este dezactivat; contor de caractere evidențiat la depășirea limitei.

---

## 4. Design Responsiv

| Lățime | Layout pagină |
| :--- | :--- |
| `< 900px` | O coloană: formularul, apoi previzualizarea |
| `≥ 900px` | Două coloane: formular și previzualizare alăturate |

Câmpurile Nume și Prenume stau pe același rând când există spațiu și se așază unul sub altul pe ecrane înguste.

---

## 5. Decizii tehnice

- **Reactive Forms tipizate** cu un validator propriu (`trimmedText`).
- **Angular Signals** (`signal`, `computed`, `effect`, `toSignal`): aplicația rulează fără `zone.js`, deci stările asincrone sunt ținute în semnale.
- **Componentă de prezentare separată** (`PostcardPreviewComponent`), care primește datele doar prin `input()`.

---

## 6. Testare

Verificat într-un browser Edge (headless): oprirea stării audio, validările (câmpuri goale, spații, cifre, limite de lungime, diacritice), fluxul de trimitere și resetare, pre-completarea din galerie și layout-ul la 390px, 768px și 1280px, fără erori în consolă. Capturile se află în `docs/screenshots-membru3/`.

> Oprirea muzicii a fost verificată pe starea serviciului audio. Testul cu sunet real se face după integrarea player-ului (Membru 1).

---

## 7. Integrarea cu ceilalți membri

- **Membru 1 (Audio):** pagina folosește doar metoda `AudioService.stop()`; aceasta trebuie să oprească redarea, să reseteze poziția și să seteze `isPlaying` pe `false`.
- **Membru 2 (Rutare & Galerie):** pagina primește `?game=<Titlu>` prin `withComponentInputBinding()` și folosește catalogul `GAMES_CATALOG` pentru coperta jocului.
