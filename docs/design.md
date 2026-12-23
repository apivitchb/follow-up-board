---
name: "Follow-up Board"
description: "Dark-mode technology SaaS design system for Follow-up Board, a clean and focused contact follow-up management workspace."
---

## Overview

Follow-up Board is a focused, dark-mode technology SaaS workspace built for professionals and teams who track client, partner, and lead follow-ups without CRM bloat. The visual personality is **quietly technical, crisp, and high-clarity**—prioritizing instant scannability of follow-up statuses, due dates, and next actions.

The aesthetic combines deep slate-obsidian surfaces with restrained electric-sky accents and semantic status indicators. Generous whitespace, tabular numerals, and subtle tonal layering replace heavy borders and decorative clutter so users can scan today's follow-up queue and manage contacts effortlessly.

## Colors

The palette anchors on deep neutral-slate dark surfaces (`#0F1418` to `#252B2E`) to prevent halation while keeping text crisp. An electric sky-blue primary (`#8ED5FF` in dark mode, `#00668A` in light mode) guides primary actions and active navigation states, while semantic status tokens (`success`, `warning`, `error`) communicate contact follow-up progress at a glance.

- **Primary:** Electric sky accent for primary buttons, active nav indicators, and focus rings.
- **Surfaces:** Layered dark neutrals (`surface` → `surface-container-low` → `surface-container` → `surface-container-high`) create depth without heavy shadows.
- **Semantic Status:** `success` (completed/closed), `warning` (waiting reply), and `error` (overdue/destructive) are reserved strictly for status badges, alerts, and destructive actions.

```yaml
colors:
  success: "#059669"
  on-success: "#1C1C1C"
  success-container: "#064E3B"
  on-success-container: "#A7F3D0"
  warning: "#D97706"
  on-warning: "#2A2A2A"
  warning-container: "#78350F"
  on-warning-container: "#FDE68A"
  light:
    primary: "#00668A"
    on-primary: "#FFFFFF"
    primary-container: "#38BDF8"
    on-primary-container: "#004965"
    secondary: "#3B6379"
    on-secondary: "#FFFFFF"
    secondary-container: "#BDE5FF"
    on-secondary-container: "#40677E"
    tertiary: "#855300"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#F1A02B"
    on-tertiary-container: "#613B00"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F5FAFF"
    on-background: "#171C20"
    surface: "#F5FAFF"
    surface-dim: "#D6DBDF"
    surface-bright: "#F5FAFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#EFF4F9"
    surface-container: "#EAEEF3"
    surface-container-high: "#E4E9EE"
    surface-container-highest: "#DEE3E8"
    on-surface: "#171C20"
    surface-variant: "#D9E4ED"
    on-surface-variant: "#3E484F"
    outline: "#6E7980"
    outline-variant: "#BDC8D1"
    inverse-surface: "#2C3135"
    inverse-on-surface: "#EDF1F6"
    inverse-primary: "#7BD0FF"
  dark:
    primary: "#8ED5FF"
    on-primary: "#00354A"
    primary-container: "#38BDF8"
    on-primary-container: "#004965"
    secondary: "#A4CCE6"
    on-secondary: "#023449"
    secondary-container: "#214B61"
    on-secondary-container: "#92BAD4"
    tertiary: "#FFC176"
    on-tertiary: "#472A00"
    tertiary-container: "#F1A02B"
    on-tertiary-container: "#613B00"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F1418"
    on-background: "#DEE3E8"
    surface: "#0F1418"
    surface-dim: "#0F1418"
    surface-bright: "#343A3E"
    surface-container-lowest: "#0A0F12"
    surface-container-low: "#171C20"
    surface-container: "#1B2024"
    surface-container-high: "#252B2E"
    surface-container-highest: "#303539"
    on-surface: "#DEE3E8"
    surface-variant: "#3E484F"
    on-surface-variant: "#BDC8D1"
    outline: "#87929A"
    outline-variant: "#3E484F"
    inverse-surface: "#DEE3E8"
    inverse-on-surface: "#2C3135"
    inverse-primary: "#00668A"
```

## Typography

A technical, modern sans-serif pairing balances geometric clarity in headings with high legibility in dense tables and forms:
- **Headline (`Alata`):** Crisp geometric character for page titles, KPI figures, and section headers.
- **Body (`Instrument Sans`):** Clean neo-grotesque readability for contact rows, form labels, and notes.
- **Mono (`Spline Sans Mono`):** Tabular precision for dates, contact handles, and numeric counters.

```yaml
typography:
  display-lg:
    fontFamily: "Alata"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Alata"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Alata"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Desktop-first SaaS shell with a persistent 240px left navigation sidebar and a fluid main workspace (`max-w-7xl` content area). A strict 4px/8px spacing scale governs all padding, gaps, and grid gutters. On smaller viewports, multi-column KPI grids collapse cleanly to single or two-column stacks.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 32px
```

## Elevation & Depth

Follow-up Board uses **tonal surface layering** paired with **subtle 1px `outline-variant` ghost borders** rather than drop shadows. Base canvas sits on `surface` (`#0F1418`), sidebar and primary cards sit on `surface-container-low` (`#171C20`), interactive rows and inputs sit on `surface-container` (`#1B2024`), and hover/elevated states step up to `surface-container-high` (`#252B2E`).

## Shapes

Crisp, technical corner radii: compact `8px` (`DEFAULT`) for buttons, inputs, and table rows; `12px` (`md`) for metric and content cards; `16px` (`lg`) for form containers and dialogs; and `full` (`9999px`) for status pills.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and immediate. Hover transitions on table rows, nav items, and buttons resolve in `120ms` using `ease-out`, while modal or drawer entrances decelerate smoothly over `220ms`. Only `transform`, `opacity`, and color properties are animated.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, helpful, and concise Thai SaaS copy without unnecessary filler.
- **Action labels:** Use clear verb phrases (`เพิ่มผู้ติดต่อ`, `บันทึกข้อมูล`, `แก้ไข`, `ลบรายการ`).
- **Numbers & dates:** Format dates consistently in short Thai format (e.g., `23 ธ.ค. 2026`) with `tabular-nums` on all metrics and date columns.
- **Empty & status states:** Clear, actionable messages when filters return no contacts (`ไม่พบรายชื่อที่ตรงกับเงื่อนไข`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
