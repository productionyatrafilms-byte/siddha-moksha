# qualities.html — Build Instructions

Source: Siddha - Moksh — file key `sf21d8QDdJHxSMtrYdoKw8`
Base frame size: **1920 x 1080**
**STATUS: built**

## Navigation
← from: sidha.html · Siddha pill → sidha.html · Moksh pill → `#` (no frame) · home icon → index.html

All 12 frames are ONE page, two views:
- **List view** (25:143, 25:433, 25:620, 25:807, 25:994, 25:1181, 25:1368, 77:4871): Swiper of 8 cards, 3 visible, 1 per step. Slides = [empty, 8 cards, empty] so 8 positions: point1 → p1 → p3 → p4 → p5 → p6 → p7 → last. Prev hidden at first position, next faded at last.
- **Detail view** (28:1620 / 28:1909 = Anant Gyan, 28:2110 / 28:2311 = Anant Darshan): click a card → title pill, 2-slide image Swiper, caption pill, prev/next, back arrow returns to list.

## 0. Assets
qualities-bg.png, card-*.png (8), detail-gyan-1/2.png, detail-darshan-1/2.png, arrow-next.png (prev = mirrored), arrow-back.png, home-icon.png

## 3. List view
3.1 title pill x330 y66 w1252 h142, Italiana 96px
3.2 card 414x672, white, r35, shadow 0 10 8 #9870b8, pitch 637px, first card x120 y275; inner border 2 #827eff r26; title Berkshire Swash 50px #613684, subtitle 32px; image 347x347 r22
3.3 arrows x971 (next) / x866 (prev), y968
3.4 Siddha / Moksh pills 149x47 at x31 / x1741, y998, Abril 32px

## 4. Detail view
4.1 pill x607 y57 w710, white, border 4 #827eff; title Italiana 80px #6749ff, sub Actor 36px
4.2 image frame x510 y260 867x571, border 10 white, bg #b0adff, r29
4.3 caption pill x262 y878 w1397 h138, border 5 #827eff, Baloo 40px #613684
4.4 prev x349 / next x1467, y503; back arrow x438 y263

## 5. Open questions
1. Only Gyan and Darshan have detail frames; other cards are not clickable.
2. Gyan slide 2 caption is a duplicate of slide 1 in Figma — kept as is.
3. Hindi / Gujarati copy missing — English placeholder.
