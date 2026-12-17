# Hidro RM — demo sajt

Sajt za Zanatsko građevinsku radnju Hidro RM (Mirko Rudić, Sivac): hidroizolacija,
mašinsko presecanje zidova, podziđivanje.

Demo: https://designilicic-gif.github.io/hidro-rm/
Budući domen: hidro-rm.com

## Koncept: „Rez od 7 mm"
- Plava u nijansama: voda/vlaga i građevinski nacrt (blueprint mreža u pozadini).
- Glavni motiv je horizontalna linija reza: razdelnik između sekcija je presek zida
  (red cigli, crna traka Kondor, vlažan plavi red ispod).
- Mere (7 mm, 3–4 mm, 5 cm) su ispisane monospace fontom, kao kote na nacrtu.
- Fontovi: Archivo (naslovi i tekst) + IBM Plex Mono (mere).

## Struktura
- `index.html`, `usluge.html`, `radovi.html`, `o-nama.html`, `kontakt.html`
- `assets/css/style.css` — boje i fontovi su na vrhu, u `:root`
- `assets/js/main.js` — mobilni meni i galerija radova
- `assets/data/radovi.json` — spisak radova za galeriju
- `assets/img/` — slike, `assets/video/` — snimci

## Kako se dodaje rad u galeriju (radovi.json)
1. Sliku stavi u `assets/img/radovi/` (npr. `rez-sivac.webp`), a snimak u `assets/video/`. Za snimak dodaj i `"poster"` (slika koja se vidi pre puštanja).
2. U `assets/data/radovi.json` u stavci upiši putanju u `"fajl"`, npr.
   `"fajl": "assets/img/radovi/rez-sivac.webp"`, a za snimak `"tip": "video"`.
3. `"demo": true` promeni u `"demo": false` (tada nestaje roze etiketa).
4. `"kategorija"` mora biti jedna od: `presecanje`, `spolja`, `iznutra`, `podzidjivanje`, `podovi`, `objekti`.

Link `radovi.html#objekti` otvara galeriju već filtriranu na tu kategoriju.

Napomena: JSON se ne učitava kad se fajl otvori duplim klikom (file://).
Pregledaj preko Go Live (Live Server) u VS Code-u ili na hostingu.

## Šta je još privremeno (roze etiketa `demo-note`)
- Email `info@example.com` — treba pravi email
- Radno vreme — nije dostavljeno
- Logo — za sada tekstualni znak „HIDRO / RM" sa linijom reza

## Slike i snimci
- Slike su u `assets/img/radovi/` (WebP, do 900 px), snimci u `assets/video/` (MP4, bez zvuka).
- Na fotografijama su zamućeni kućni brojevi i tabla sa imenom ulice.
- Originali nisu u repou (sajt je javan). Čuvaju se van sajta.
- Slika `rez-zida-testerom-2.webp` (lice majstora) nije na sajtu dok klijent ne potvrdi.

## Snimci
Kratke snimke (do ~30 s) kompresovati na 3–10 MB (MP4), bez zvuka ako idu kao pozadina.
Duže snimke staviti na YouTube i ugraditi, da sajt ostane brz.
