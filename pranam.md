# pranam.html — Build Instructions

Source: Siddha - Moksh — no Figma frame; layout follows the "Pranam" pages of the other projects (card, white circle with ring, rounded video box, title, Home pill).
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built**

---

## Navigation

← from: `mokshchar.html` (the Pranam arrow on the last slide, bottom right)
← back arrow (top left) → `mokshchar.html`
→ Home pill (bottom of the card) → `index.html`

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| images/background.png | page background (`.page-bg`) | 1920x1080 |
| images/sidha-bg.png | stage backdrop, same as the other detail pages | 1920x1080 |
| images/pranam-image.png | the card | 837x838 |
| images/home-btn-1.png | Home pill art | 421x131 |
| images/arrow-back.png | back arrow (top left) | 155x155 |
| images/stage-spacer.png | gives `.stage` its height | 1920x1080 |
| videos/pranam.mp4 | looping muted video in the circle | — |

Missing: none

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Abril Fatface | "Pranam" title, Home label | AbrilFatface-Regular.ttf |
| ITF Devanagari | Hindi text | ITFDevanagari-Book.ttf |
| Noto Sans Gujarati | Gujarati text | NotoSansGujarati-Regular.ttf |

---

## 1. Palette

```
--pranam-ring:   #6e95ff   border of the white circle (and its thin outer line)
--white:         #ffffff   disc, title, Home label
```

---

## 2. Structure (frame y in px, % of the 1920 x 1080 stage)

```
.stage
├── img.stage-spacer
├── #langSelect                      (same as the other pages)
├── img.stage-bg
├── a.pranam-back                    left 3.3438%  top 5.3426%  w 3.5417%   -> mokshchar.html
├── .pranam-card > img               left 31.268%  top 14.4898%  w 38.339%
├── .pranam-disc                     left 35.474%  top 21.9657%  w 29.573%  (round, white)
├── .pranam-ring                     same box, border 0.7523vw #6e95ff
├── .pranam-video > video            left 39.036%  top 25.9259%  w 22.448%  (415:464, rounded)
├── h1.pranam-title                  centre x 50.26%  centre y 18.1481%
└── a.pranam-home                    left 41.273%  top 75.8787%  w 18.638%   -> index.html
```

## 3. Text (data-t)

| key | en | hi | gj |
|---|---|---|---|
| pranam.title | Pranam | प्रणाम | પ્રણામ |
| pranam.home | Home | होम | હોમ |

## 4. Behaviour

- The video is `autoplay muted loop playsinline preload="auto"`.
- No page script: the language switch is `custom.js`, the text fill is `data.js`.
