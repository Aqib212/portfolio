---
name: Md. Zahiruddin Aqib · Portfolio
description: A product-grade developer portfolio for a backend and API engineer; the shipped work leads.
colors:
  ground: "#faf7f2"
  surface: "#f2ede5"
  card: "#ffffff"
  ink: "#1c1915"
  ink-hover: "#332d27"
  text: "#39322b"
  muted: "#6b6258"
  line: "#e7e1d7"
  line-strong: "#d4ccbf"
  accent: "#146c52"
  accent-hover: "#0e5440"
  accent-tint: "#e3efe7"
typography:
  display:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.375rem, 1.6rem + 3vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.035em"
    fontFeature: "\"cv11\", \"ss01\""
  headline:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.625rem, 1.3rem + 1.2vw, 2.125rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"cv11\", \"ss01\""
  body-small:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "\"tnum\""
rounded:
  tag: "6px"
  sm: "8px"
  md: "12px"
  pill: "999px"
spacing:
  "1": "0.5rem"
  "2": "1rem"
  "3": "1.5rem"
  "4": "2.5rem"
  "5": "4rem"
  "6": "clamp(4.5rem, 3rem + 5vw, 7.5rem)"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
    height: "44px"
  button-solid-hover:
    backgroundColor: "{colors.ink-hover}"
  button-line:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0.6rem 1.15rem"
    height: "44px"
  button-lg:
    padding: "0.8rem 1.4rem"
    height: "52px"
  nav-link:
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "0.45rem 0.75rem"
  nav-link-active:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
  product-pill:
    backgroundColor: "{colors.accent-tint}"
    textColor: "{colors.accent-hover}"
    rounded: "{rounded.pill}"
    padding: "0.25rem 0.65rem"
  tag:
    textColor: "{colors.muted}"
    rounded: "{rounded.tag}"
    padding: "0.2rem 0.55rem"
  project-card:
    backgroundColor: "{colors.card}"
    rounded: "{rounded.md}"
    padding: "1.5rem"
  input:
    backgroundColor: "{colors.ground}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 0.85rem"
---

# Design System: Md. Zahiruddin Aqib · Portfolio

## Overview

**Creative North Star: "The Shipped Changelog"**

A conventional developer portfolio finished to product-software polish: a warm paper page, warm near-black type, hairline rules and one deep green for anything you can follow. It reads like a well-kept product site rather than a template. The page is quiet so the work can be loud; the only saturated colour anywhere lives inside the hand-drawn project covers.

Density is moderate and editorial: generous section padding, a 1120px content column, and two-column grids that collapse to one. Hierarchy comes from Inter's weight and tracking, not from colour, ornament or size jumps. Depth is almost absent; cards lift with a soft shadow only when hovered.

The form is deliberate. The owner chose the familiar portfolio shape over unconventional directions, so the system competes on finish (spacing, type, states), not on novelty. Rejected outright: the iPortfolio template idiom of a left sidebar, typing hero, icon stat counters, filter rows and underlined section headings.

**Key Characteristics:**
- Warm paper ground, near-black ink, one deep green accent.
- Inter only, tight negative tracking on headings, tabular numerals for dates.
- Hairline borders and 12px corners; pills for controls.
- Flat at rest; a soft offset shadow and 2px lift on card hover only.
- Colour is carried by the project cover illustrations, never by the chrome.

## Colors

A warm paper neutral system (hue ~75, tuned to the earthy project covers) with a single forest-green accent; everything else is warm ink and taupe grey.

### Primary
- **Ledger Green** (`accent`): text links, card-title hover, focus outlines, form focus border, caret and the product-pill text. It marks "this goes somewhere". It is not used for buttons or large fills.
- **Deep Ledger Green** (`accent-hover`): hover state for links; text colour inside product pills and the form success message.
- **Mint Wash** (`accent-tint`): product-pill fill, text selection, form focus ring halo, success message background.

### Neutral
- **Paper Ground** (`ground`): page background, header (at 94% opacity), input fills.
- **Linen Surface** (`surface`): alternating section bands and the active nav-link pill.
- **Card White** (`card`): project cards, facts panel, contact form, line-button fill.
- **Ink** (`ink`): headings, the solid primary button, the brand name.
- **Ink Lift** (`ink-hover`): hover fill of the solid button.
- **Body Slate** (`text`): running copy.
- **Muted Slate** (`muted`): metadata, dates, section intros, nav links at rest, tag text.
- **Hairline** (`line`): card borders, section dividers, header rule, tag borders.
- **Strong Hairline** (`line-strong`): line-button and input borders, publication rules, list markers.

### Named Rules
**The Covers Carry Colour Rule.** Colour appears only inside the project cover illustrations, drawn from one cover palette: five earthy hues at matched OKLCH lightness (dark stop L 0.36 C 0.08, light stop L 0.56 C 0.11): terracotta #602b1e→#ab5a46 (Restaurant), olive #3c4202→#737c24 (Recipe), ochre #553600→#9a6a17 (Inventory), slate blue #173f65→#3d78b2 (Fixed assets), plum #4f2e57→#915e9c (Utility billing). Detail shapes use the cover's own light stop or white; never green, which belongs to the accent. Interface chrome stays ink, grey and one green.

**The Green Means Go Rule.** The accent marks things you can follow or are focused on: links, focus, product pills. Primary actions are ink, not green.

## Typography

**Display Font:** Inter (with system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Inter
**Label/Mono Font:** Inter with tabular numerals

**Character:** One family doing all the work through weight (400 to 700) and tracking. Stylistic sets `cv11` and `ss01` are on globally for the cleaner single-storey forms.

### Hierarchy
- **Display** (700, fluid 2.375 to 3.75rem, 1.05, -0.035em): the name on the home hero and the case-study title. One per page.
- **Headline** (650, fluid 1.625 to 2.125rem, 1.2, -0.02em): section headings and case-study module headings.
- **Title** (650, 1.1875 to 1.3125rem, 1.2, -0.02em): card, role and publication titles.
- **Body** (400, 1.0625rem, 1.65): running text; hero lede at 1.1875rem. Measure held by containers at 34 to 40rem.
- **Body small** (400, 0.9375rem, 1.6): card descriptions, outcomes, sidebar text, buttons (at 600).
- **Label** (500, 0.875rem, tabular numerals): dates, project meta, the employer line above the work grid, stack and fact terms. Sentence case, no letter-spacing, no uppercase.

### Named Rules
**The Tight Heading Rule.** Every heading is ink, weight 650 or 700, negative tracking (-0.02em; -0.035em at display), balanced wrapping. No underlines, rules or accent bars beneath headings.

**The Short Brand Rule.** The header brand uses the short name "Zahiruddin Aqib"; the hero h1 carries the full "Md. Zahiruddin Aqib". The full name truncates at 320px beside the three header icon buttons.

**The Tabular Dates Rule.** Any date or year range uses tabular numerals in the muted label style.

## Layout

A single centred column capped at 1120px with fluid side padding (1.25 to 2rem). Sections are stacked bands with fluid vertical padding (4.5 to 7.5rem), separated by a hairline, alternating Paper Ground and Linen Surface. A sticky 64px header sits on top; anchor scrolling is offset to clear it.

Content grids are asymmetric two-column splits by fractions (5:7 for about and contact, 8:4 for experience, 7:4 for the case-study intro, 5:6 for case-study modules). The work grid is two equal columns with one full-width "wide" card that lays its cover beside its text at 7:6. Timelines and publications use a fixed 9.5rem left metadata column beside the content.

Spacing follows a six-step scale (0.5, 1, 1.5, 2.5, 4rem, then the fluid section step). Grid gaps are 1.5rem; column gaps between major halves are 4rem.

Breakpoints follow Bootstrap's: below 992px the header nav collapses into a toggle panel and two-column splits stack; below 768px the work grid and modules go single-column; below 576px metadata columns and form fields stack.

## Elevation & Depth

Flat by default. Depth is conveyed by tonal bands (ground against surface) and white cards on hairline borders. Shadow appears as a state response on cards, plus two small structural cases: the hover shadow reused under the hero portrait and a short drop under the open mobile menu panel.

### Shadow Vocabulary
- **Hover lift** (`box-shadow: 0 12px 32px -12px rgb(28 25 21 / 0.18), 0 2px 6px -2px rgb(28 25 21 / 0.08)`): project cards on hover, paired with a 2px upward translate and a stronger border.
- **Hero portrait**: the hover shadow, under the large 4:5 portrait in the hero's right column (below the text on phones).
- **Menu drop** (`box-shadow: 0 16px 24px -16px rgb(28 25 21 / 0.2)`): the mobile nav panel.
- **Focus halo** (`box-shadow: 0 0 0 3px #e3efe7`): form fields on focus.

### Named Rules
**The Lift On Hover Rule.** Surfaces are flat at rest. A card earns its shadow only while hovered; nothing ships with a resting drop shadow.

## Shapes

Three corner registers: full pills (999px) for every control a visitor presses (buttons, nav links, product pills, the menu toggle); 12px for containers (cards, form panel, facts panel, module images); 8px for inputs and messages, 6px for passive stack tags. The hero portrait is a 12px-radius 4:5 photo. Borders are always 1px hairlines; covers are clipped to 16:9 inside their card.

## Components

### Buttons
Confident, pill-shaped, ink-first.
- **Shape:** full pill (999px), 1px border, minimum 44px tall (52px large).
- **Solid:** Ink fill, white text, 600 weight at 0.9375rem; hovers to Ink Lift. The primary profile action (LinkedIn) and form submit.
- **Line:** Card White fill, ink text, Strong Hairline border; on hover the border turns ink. The secondary action (GitHub, download).
- **Press:** 1px downward translate on active. Transitions 0.2s on the out-expo curve.
- **Header size:** in the top bar, line buttons shrink to 38px tall at 0.875rem.
- Brand marks (LinkedIn, GitHub) sit left of the label as inline icons.

### Text Link
Accent-coloured, 600 weight, no underline at rest, underline on hover; a trailing arrow nudges 3px in its direction on hover. Used for "See the work", "Case study" and back links.

### Chips
- **Product pill:** Mint Wash fill, Deep Ledger Green text, 0.8125rem 600, pill shape; darkens to `#cfe3d6` on hover. Each links to a live Cubix product page.
- **Stack tag:** no fill, Hairline border, muted 0.8125rem 500 text, 6px corners. Passive, never a link.

### Cards / Containers
- **Corner Style:** 12px.
- **Background:** Card White on either band.
- **Shadow Strategy:** none at rest; Hover lift on hover (see Elevation).
- **Border:** 1px Hairline, strengthening to Strong Hairline on hover.
- **Internal Padding:** 1.5rem; wide card 1.5rem by 2.5rem.
- **Anatomy:** 16:9 cover on top (separated by a hairline), then a muted employer · dates line, title, description, product pills (after a muted "Runs in" label) or tags, and a text link pinned to the bottom.

### Inputs / Fields
- **Style:** Paper Ground fill, Strong Hairline border, 8px corners, 1rem text; labels above in ink 0.875rem 600.
- **Focus:** border turns Ledger Green with a 3px Mint Wash halo; no outline.
- **Error / Success:** full-width 8px message blocks; success in Mint Wash with Deep Ledger Green text, error in `#fdecea` with `#8a1c12` text.

### Navigation
- **Top bar:** sticky, 64px, Paper Ground at 94% with a hairline below. Name left in ink 650; section links and the two profile buttons right.
- **Links:** muted 0.9375rem 500 pill links; hover to ink; active (scrollspy or current page) is ink on a Linen Surface pill.
- **Mobile (below 992px):** a 44px round line toggle opens a full-width panel below the header with stacked 8px-cornered links and the profile buttons stretched side by side.

### Timeline Row (signature)
A two-column row: a 9.5rem muted tabular date column, then the role title, muted employer line and a bulleted list with Strong Hairline markers. Rows are separated by hairlines. Publications reuse the same structure with Strong Hairline rules top and bottom.

### Project Cover (signature)
Hand-drawn, text-free 800 by 450 SVG illustrations: one gradient field per project from the cover palette, carrying a large product-shot window (title-bar dots, soft tinted drop shadow) that sits fully inside the frame with a gradient margin on every side and shows that module's UI in abstract bars, chips and shapes, never text or numbers. Covers are never cropped: a fixed 16:9 box with `object-fit: contain`; the wide card insets its cover instead of stretching it. On card hover the image zooms 3.5%, which only trims gradient margin. They are the page's only source of colour and are never replaced with company screenshots or logos.

## Do's and Don'ts

### Do:
- **Do** keep primary actions in Ink (`#1c1915`) pills and secondary actions in white line pills; the green accent is for links, focus and product pills.
- **Do** use the 12px corner for containers and full pills for anything pressable.
- **Do** set every date and year range in the muted label style with tabular numerals.
- **Do** separate sections with a 1px Hairline and alternate Paper Ground and Linen Surface bands.
- **Do** let covers carry colour: one cover-palette gradient per project carrying a large product-shot window of that module's UI, fully in frame, abstract shapes only, no text or numbers.
- **Do** keep hover motion small: 2px lift on cards, 3px arrow nudge, 1px press, 0.2 to 0.25s on `cubic-bezier(0.16, 1, 0.3, 1)`, all disabled under reduced motion.

### Don't:
- **Don't** reintroduce the template idiom: left sidebar, typing hero, icon stat counters, filter button rows, or underlines and bars under section headings.
- **Don't** add a second typeface; Inter is the only family.
- **Don't** put saturated colour or gradients in interface chrome (buttons, bands, headers).
- **Don't** give cards a resting shadow.
- **Don't** set labels in uppercase or with wide letter-spacing.
