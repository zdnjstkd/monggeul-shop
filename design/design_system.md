---
name: "몽글상점 (Monggeul Shop) Design System"
description: "Warm cream, deep plum, mint, and coral storybook toy-shop design system for 몽글상점, an original cute monster goods web shop."
---

## Overview

**몽글상점(Monggeul Shop)** is a cozy, storybook-inspired desktop and responsive web shop selling original cute monster goods featuring **타보(Tabo, mint snail with a teapot shell)**, **루모(Lumo, plum badger with a lantern tail)**, and **퐁퐁(Pongpong, coral steamed-bun creature with button eyes)**.

The visual direction blends **tactile storybook warmth** with **chunky, toy-box clarity**:
- **Audience:** Collectors, gift shoppers, and fans of original character goods who enjoy browsing tactile plushies, keyrings, stationery cards, and desk figures.
- **Mood:** Playful, gentle, handcrafted, and inviting — like stepping into a sunlit neighborhood toy shop.
- **Style:** Chunky rounded cards (`24px`–`32px` radii) with soft plum-tinted outlines and subtle bottom-lip tactile elevation, warm cream surfaces, deep plum typography, and cheerful mint and coral accents.

## Colors

The palette pairs a **warm cream** canvas (`#FFF8EF`) and **deep plum** ink (`#32102F`) with **mint** (`#6ECDB0` / `#006B55`) and **coral** (`#F47C6A` / `#A13E30`) accents. Every interactive and text pair meets WCAG AA contrast.

- **Primary (Deep Plum):** Used for primary actions, brand wordmark, and key navigation emphasis.
- **Secondary (Mint):** Represents **타보(Tabo)** and fresh highlights, filter active states, and stock badges.
- **Tertiary (Coral):** Represents **퐁퐁(Pongpong)** and warm promotional badges, sale/new tags, and heart/favorite accents.
- **Surfaces (Warm Cream):** Layered cream tones (`#FFF8EF` → `#FAF3E8` → `#FFFFFF`) separate cards and sections gently without harsh gray boxes.

```yaml
colors:
  primary: "#32102F"
  on-primary: "#FFFFFF"
  primary-container: "#4A2545"
  on-primary-container: "#FFEBF7"
  secondary: "#006B55"
  on-secondary: "#FFFFFF"
  secondary-container: "#B9FFE6"
  on-secondary-container: "#00382B"
  tertiary: "#A13E30"
  on-tertiary: "#FFFFFF"
  tertiary-container: "#FFDAD4"
  on-tertiary-container: "#620F08"
  mint-accent: "#6ECDB0"
  coral-accent: "#F47C6A"
  plum-muted: "#61395B"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#93000A"
  background: "#FFF8EF"
  on-background: "#32102F"
  surface: "#FFF8EF"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#FAF3E8"
  surface-container: "#F4EDE2"
  surface-container-high: "#EEE7DC"
  surface-container-highest: "#E8E2D7"
  on-surface: "#32102F"
  surface-variant: "#EEDEE7"
  on-surface-variant: "#4E444B"
  outline: "#80747B"
  outline-variant: "#D9C8D2"
```

## Typography

A playful Korean display + clean body pairing hosted on Google Fonts:
- **Jua** (`font-display` / `font-headline`) brings friendly, rounded brush-pen warmth to headings, hero titles, and category headers (weight `400`).
- **Noto Sans KR** (`font-body` / `font-label`) ensures crisp readability for Korean product descriptions, KRW prices (`tabular-nums`), and form inputs.

```yaml
typography:
  display-lg:
    fontFamily: "Jua"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 58px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Jua"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Jua"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Jua"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Noto Sans KR"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans KR"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans KR"
    fontSize: 15px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Noto Sans KR"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Noto Sans KR"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop-first responsive grid (`max-w-7xl`, `1280px` target viewport) that collapses smoothly to 2 columns on tablet and 1 column on mobile. A strict `4px` / `8px` rhythm keeps chunky cards and generous breathing room aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 56px
  page-margin: 32px
```

## Elevation & Depth

Tactile storybook depth without heavy blurred drop-shadows:
- **Chunky Borders + Soft Bottom Lip:** Cards and interactive pills use `2px` `outline-variant` borders (`#D9C8D2`) paired with a crisp `0 4px 0` or `0 6px 0` solid-feel plum-tinted bottom shadow (`shadow-toy` / `border-b-4`), giving buttons and cards a playful toy-block feel.
- **Tonal Surface Layering:** Alternating `surface` (`#FFF8EF`), `surface-container-low` (`#FAF3E8`), and `surface-container-lowest` (`#FFFFFF`) creates clear hierarchy between page canvas, filter bars, and product cards.

## Shapes

Generous, pillowy corners throughout:
- **Buttons & Chips:** Full pill (`9999px`) for primary CTAs, category chips, and badges.
- **Product & Feature Cards:** Chunky `24px` (`rounded-xl`) or `32px` (`rounded-2xl`) outer corners with `16px` (`rounded-lg`) inner image frames.
- **Inputs & Steppers:** `16px` (`rounded-lg`) with `2px` borders so form fields feel friendly and approachable.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 24px
  xl: 32px
  full: 9999px
```

## Motion & Micro-interaction

Bouncy yet restrained micro-interactions:
- **Tactile Press:** Buttons and product cards lift slightly on hover (`-translate-y-0.5`) and press down cleanly on active (`translate-y-0.5`).
- **No Layout Animation:** Only `transform`, `opacity`, and `color` transition.

```yaml
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0.8, 0.2, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, friendly, polite Korean (`해요체`) with storybook charm — welcoming without being overly childish.
- **Terminology:** Consistent Korean e-commerce terms: `장바구니` (Cart), `주문하기` (Place Order), `품절 임박` / `재고 있음` (Stock status), `원` (KRW currency, e.g., `24,000원` with `tabular-nums`).
- **No Online Payment:** Order form on the Cart screen collects `성함` (Name), `연락처` (Phone), and `배송지 주소` (Address) for manual/offline order confirmation — no card or online payment fields.
- **Original Characters Only:** Strictly feature **타보**, **루모**, and **퐁퐁**; never reference any external franchise, character, or logo.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Stepper** → `@components/stepper.html` — `stepper-standard`, `stepper-invalid`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
