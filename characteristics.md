# characteristics.html — Build Instructions

Source: no Figma frame — built by reusing the Qualities page (`qualities.md`) with the supplied `assets/images/charcard1..5/` folders.
Base frame size: **1920 x 1080**
**STATUS: built**

## Navigation
← from: sidha.html ("Characteristics of Siddha") · Siddha pill → sidha.html · Moksh pill → `#` · home icon → index.html

## Structure
Same as qualities.html: list view (Swiper of cards, 3 visible, empty slides at both ends, rays rotate with the slider) and detail view (card morphs into a Swiper image frame; caption slides vertically per slide). Shares `qualities.css` and `qualities.js`; `characteristics.css` only centres the single-line detail title.

## Cards
| # | Title | Card image | Detail slides |
|---|---|---|---|
| 1 | Perfect | charcard1/1.png | detail.png (1) |
| 2 | Permanent | charcard2/2.png | detail1–2 |
| 3 | Personal | charcard3/3.png | detail1–2 |
| 4 | Pure | charcard4/4.png | detail1 (1) |
| 5 | Priceless | charcard5/5.png | detail1–6 |

Detail views with one slide have no prev/next arrows.

## Open questions
1. No card subtitles or caption text were supplied — the caption pill repeats the card title as a placeholder on every slide.
2. Hindi / Gujarati copy missing — English placeholder.
3. Page title "Characteristics of Siddha" taken from the button label on sidha.html.
