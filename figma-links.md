# Figma Frame Links

## Base frame width

1920

<!-- The Figma frame's width in px. Every px -> vw conversion divides by this.
     Get it wrong and the whole page mis-scales. Usually 1440 or 1920. -->

## Frame Index

## [index].html

| Frame | Node ID | Figma Link                                                                               |
| ----- | ------- | ---------------------------------------------------------------------------------------- |
| home1 |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=3-2&m=dev     |
| home2 |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=7-10596&m=dev |

## [sidha].html

| Frame | Node ID | Figma Link                                                                               |
| ----- | ------- | ---------------------------------------------------------------------------------------- |
| sidha |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=7-14056&m=dev |

## [qualities].html

| Frame  | Node ID | Figma Link                                                                               |
| ------ | ------- | ---------------------------------------------------------------------------------------- |
| point1 |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=25-143&m=dev  |
| Q1-1   |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=28-1620&m=dev |
| Q1-2   |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=28-1909&m=dev |
| p1     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=25-433&m=dev  |
| Q2-1   |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=28-2110&m=dev |
| Q2-2   |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=28-2311&m=dev |
| p3     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=25-620&m=dev  |
| p4     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=25-807&m=dev  |
| p5     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=25-994&m=dev  |
| p6     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=25-1181&m=dev |
| p7     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=25-1368&m=dev |
| p7     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=77-4871&m=dev |

## [moksh].html

| Frame  | Node ID | Figma Link                                                                               |
| ------ | ------- | ---------------------------------------------------------------------------------------- |
| moksh1 |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=12-3530&m=dev |
| m2     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=12-3670&m=dev |
| m3     |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=12-3806&m=dev |

## [mokshchar].html

| Frame | Node ID | Figma Link                                                                               |
| ----- | ------- | ---------------------------------------------------------------------------------------- |
| c1    |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=29-5434&m=dev |
| c2    |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=29-6330&m=dev |
| c3    |         | https://www.figma.com/design/sf21d8QDdJHxSMtrYdoKw8/Siddha---Moksh?node-id=29-6550&m=dev |

---

## How to Read Each Frame

For every frame listed above, read ALL of the following from the Figma MCP
local server using get_design_context / get_metadata:

- Layout & spacing — exact positions, padding, margin, gap, alignment
- Layer names — use as class names and image filenames
- Layer hierarchy — parent > child order must match in the HTML DOM
- Colors & gradients — exact hex/rgba values
- Typography — font family, size, weight, letter spacing, line height
- Images — read layer name, map to /assets/images/[layer-name].png
- Prototypes & interactions — every click, tap, hover action
- Navigation targets — which frame or page each interaction leads to
- Animations & transitions — type, duration, easing
- Overlays — position, backdrop, close behavior
- Scroll behavior — fixed, sticky, overflow settings
- Component states — default, hover, pressed, disabled
- Variants — all variant properties for each component
- Auto layout — direction, spacing, padding, fill/hug/fixed sizing
- Constraints — how layers scale or pin relative to parent

Note: layers at `opacity: 0` in a frame are usually that state's start/end
position for an animation, not separate elements. Check whether two frames are
two pages or one page in two states before building.

Note: a layer positioned beyond the frame edge (e.g. `left: 2063px` in a
1920-wide frame) is parked off-canvas. Ask before building it.

---

## Interaction Map

> Fill after reading Figma. Drives click events and navigation.

| Page | Layer Name | Interaction | Target | Animation |
| ---- | ---------- | ----------- | ------ | --------- |
|      |            |             |        |           |

---

## Sliders

> Fill when a page has a slider. Swiper.js only.

| Page | Slider Layer | Slides (node ids) | Effect | Synced with |
| ---- | ------------ | ----------------- | ------ | ----------- |
|      |              |                   |        |             |

---

## Translations

> Figma usually carries English only. Every visible text node needs all three.

| Page | English | Hindi | Gujarati |
| ---- | ------- | ----- | -------- |
|      |         |       |          |
