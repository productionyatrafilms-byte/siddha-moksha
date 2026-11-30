# index.html — Build Instructions

Source: Siddha - Moksh — file key `sf21d8QDdJHxSMtrYdoKw8`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

## Navigation
← from: none · → to: `sidha.html` (Siddha button). Moksh button: no frame in Figma, links `#`.

Frames `home1` (3:2) and `home2` (7:10596) are ONE page in two states. `.stage.is-intro` = home1, class removed after load = home2. Intro: 8 side Buddhas stacked behind the centre one (offsets from home1), title above frame, buttons below frame; they transition to home2 positions.

## 0. Assets
| File | Use |
|---|---|
| home-bg.png | rays, clouds, moon, corner ornaments, bubbles (rendered from Figma layers 7:10597–7:13981, no text) |
| buddha-center / r1..r4 / l1..l4.png | 9 Buddha silhouettes, node 7:10616 … 7:13584 |
| home-icon.png | HOME 12:4018 |
Fonts: Italiana (title), Abril Fatface (buttons) — `/fonts/`.

## 1. Palette
`#e1c2ff → #827eff` button gradient · `rgba(95,136,255,.2)` title pill · text-shadow `rgba(34,0,73,.55)`

## 2. Structure
Spacer 1920x1080 (content fills the frame). All children absolute, % positions.

## 3. Frame 7:10596
3.1 title pill x351 y46 w1191 h181, Italiana 150px white, border 4 white, r116.5
3.2 buttons Siddha x662 y929, Moksh x980 y929, 269x85, Abril 48px
3.3 back/home icon x94 y97 (68x62)
3.4 Buddhas absolute at Figma boxes (see home.css)

## 5. Open questions
1. Hindi / Gujarati copy not in Figma — English placeholder used in `.hindi` / `.gujrati`.
2. Intro moon/rays differ slightly in home1; the final moon is kept static.
3. Frame's 10px white rim + 30px radius is omitted (full-bleed background).
