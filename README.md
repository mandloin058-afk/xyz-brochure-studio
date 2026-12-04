# XYZ Brochure Studio

HR student ka naam aur course daalta hai, aur uska personalized digital brochure (admission pass, fee plans, syllabus timeline, din ka schedule, documents list, FAQ) turant ban jaata hai.
Poora frontend hai. Koi backend, install ya build nahi chahiye.

## Chalane ka tareeka
- `index.html` ko double click karke browser me kholo, ya
- Cursor / VS Code me folder kholo aur Live Server chalao, ya terminal me: `python -m http.server 5500` phir `http://localhost:5500`

## Files
- `index.html`   page ka structure aur HR desk form
- `css/style.css`  poora design (colors upar `:root` me tokens hain: `--orange`, `--ink`, `--peach`)
- `js/art.js`    saari images SVG vector me (hero illustration, pahaad ka safar, admission ki seedhi)
- `js/data.js`   courses, fee, syllabus, roles, FAQ, timings. Yahan apni asli details daalo
- `js/app.js`    brochure banane ka logic

## Apni coaching ke hisaab se badalna
1. `js/data.js` me `INSTITUTE` (naam, phone, address) aur `COURSES` (fee, syllabus, salary range) badlo.
2. Naya course jodna ho to `COURSES` me ek aur block copy karke naam, `code`, `months`, `fee`, `modules` badal do.
3. Colors badalne ho to `css/style.css` ke upar `--orange`, `--ink`, `--peach` badlo.

## PDF
Brochure ready hone par "PDF save karo" dabao, phir printer me "Save as PDF" chuno. Sirf brochure print hoga.
