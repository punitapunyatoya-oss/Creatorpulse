---
name: CreatorPulse
description: Monochrome iPhone app where every claim about a creator's followers sits beside its proof.
colors:
  ink: "#111111"
  ink-secondary: "#636366"
  on-ink: "#ffffff"
  ground: "#fafafa"
  surface: "#ffffff"
  fill: "#f2f2f2"
  fill-strong: "#e6e6e6"
  line-strong: "#cfcfcf"
  hairline: "rgba(0,0,0,.12)"
  hairline-strong: "rgba(0,0,0,.2)"
  bar-material: "rgba(250,250,250,.82)"
  positive: "#1a7a44"
  positive-bg: "#e7f4ec"
  warning: "#8a5a00"
  negative: "#c4262e"
  brand-orange: "#f9a03f"
  brand-pink: "#e1306c"
  brand-purple: "#833ab4"
  ink-dark: "#f5f5f6"
  ink-secondary-dark: "#9e9ea6"
  on-ink-dark: "#000000"
  ground-dark: "#000000"
  surface-dark: "#141416"
  fill-dark: "#1f1f22"
  fill-strong-dark: "#2b2b2f"
  line-strong-dark: "#46464b"
  hairline-dark: "rgba(255,255,255,.12)"
  hairline-strong-dark: "rgba(255,255,255,.22)"
  bar-material-dark: "rgba(10,10,11,.78)"
  positive-dark: "#4cc77f"
  positive-bg-dark: "#12301f"
  warning-dark: "#e8b54a"
  negative-dark: "#ff5a5f"
typography:
  display:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "34px"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "26px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  numeral:
    fontFamily: "Geist, -apple-system, BlinkMacSystemFont, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
  ui-headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.35
    fontFeature: "tnum"
  subhead:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
  footnote:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.35
  tab-label:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 500
rounded:
  bar: "4px"
  tile: "8px"
  inset: "10px"
  group: "12px"
  floating: "14px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  gutter: "16px"
  lg: "24px"
  section: "28px"
  header-inset: "32px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    typography: "{typography.ui-headline}"
    rounded: "{rounded.group}"
    padding: "0 20px"
    height: "50px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui-headline}"
    rounded: "{rounded.group}"
    padding: "0 20px"
    height: "50px"
  button-small:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "36px"
  chip:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 14px"
    height: "34px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
  segmented:
    backgroundColor: "{colors.fill-strong}"
    rounded: "9px"
    padding: "2px"
  segmented-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "7px"
    height: "32px"
  list-group:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.group}"
  list-row:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    padding: "11px 16px"
    height: "44px"
  idea-card:
    backgroundColor: "{colors.fill}"
    typography: "{typography.subhead}"
    rounded: "{rounded.inset}"
    padding: "12px"
  confirmation:
    backgroundColor: "{colors.positive-bg}"
    textColor: "{colors.ink}"
    typography: "{typography.subhead}"
    rounded: "{rounded.group}"
    padding: "14px 16px"
  toast:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-ink}"
    rounded: "{rounded.floating}"
    padding: "11px 16px"
  tab-bar:
    backgroundColor: "{colors.bar-material}"
    textColor: "{colors.ink-secondary}"
    typography: "{typography.tab-label}"
    height: "50px"
---

# Design System: CreatorPulse

## Overview

**Creative North Star: "Claim, Then Proof"**

CreatorPulse is a monochrome instrument that lives on a creator's iPhone. Every sentence the app says about followers ("6 creator–fan outcomes, 1 more than last week") sits directly above the evidence that makes it true: the bar chart, the quoted comment, the count. The system is built so that nothing competes with that pairing. One neutral ramp carries every surface, ink is the only tint, and the brand gradient is reduced to a handful of identity marks.

The density is iOS Settings, not a dashboard. Content sits in inset grouped lists on a near-white ground, with large titles that hand off to a translucent nav bar on scroll. There are no hero metrics, no KPI tiles and no gradient cards; numbers appear inline in Geist with tabular figures, aligned right in rows or set as the subject of a single sentence. Native iOS conventions (push and pop, sheets, action sheets, tab bar, segmented controls) are followed closely so the app reads as one of Apple's own, then made quieter.

Light and dark are equal citizens. Dark inverts the ramp onto true black (#000 ground) with raised greys, drops the resting shadow entirely and lifts the status colours for contrast.

**Key Characteristics:**
- One neutral ramp, ink as the only interactive colour.
- Brand gradient reserved for identity and "the leading one" marks.
- Geist for titles and numbers, SF Pro for everything you read or tap, tabular figures throughout.
- Inset grouped lists with half-point hairlines as the main container.
- Every claim row expands in place to the comments and numbers behind it.

## Colors

A near-achromatic ramp from paper white to ink, with three muted status hues and one binding brand gradient held in reserve.

### Primary
- **Ink** (light {colors.ink}, dark {colors.ink-dark}): the tint of the whole app. Primary button fill, selected chip, selected picker, focus ring, toast, meter fill, current tab. Text on it uses On-Ink.

### Neutral
- **Ground** (light {colors.ground}, dark true black): the screen behind everything; the colour the large title sits on.
- **Surface** (white / {colors.surface-dark}): grouped list cells, action-sheet groups, segmented thumb.
- **Fill** ({colors.fill}): chips at rest, content-idea insets, row pressed state, empty-state icon discs.
- **Fill Strong** ({colors.fill-strong}): segmented track, avatar discs, unselected chart bars, meter tracks.
- **Line Strong** ({colors.line-strong}): unchecked picker ring, sheet grabber, low-priority meter fill.
- **Hairline** and **Hairline Strong**: 0.5px row separators (Hairline) and the edge under translucent bars and around secondary buttons (Hairline Strong).
- **Ink Secondary** ({colors.ink-secondary}; dark {colors.ink-secondary-dark}): subtitles, proof text, footnotes, axis labels, inactive tabs, chevrons.

### Tertiary (status)
- **Positive** ({colors.positive}) with **Positive Bg**: "added", "confirmed" tags and the honest "Opened in WhatsApp, you press send" confirmation band.
- **Warning** ({colors.warning}): pending tags only.
- **Negative** ({colors.negative}): tab badges, error-state icon, destructive action-sheet item (Log out).

### Brand
- **Pulse Gradient** (135deg: {colors.brand-orange} → {colors.brand-pink} at 55% → {colors.brand-purple}): binding brand asset from PRODUCT.md.

### Named Rules
**The Ink Is the Tint Rule.** Interactive emphasis is ink on ground, never a hue. Primary actions are solid ink; secondary actions are ink text inside a Hairline Strong outline. No blue links, no coloured buttons.

**The Reserved Gradient Rule.** The Pulse Gradient appears only on identity and "the leading one": the logo tile, this week's chart bar, the leading theme's meter, and the media-kit header ring (the Home row to the kit uses a neutral tile). It never fills a button, card, background, or text.

**The Status Is Text Rule.** Status hues colour words and small marks (tags, badges, an icon). The only status fill is Positive Bg behind a hand-off confirmation.

## Typography

**Display Font:** Geist (self-hosted variable, 100–900; falls back to the system face)
**Body Font:** SF Pro via `-apple-system` (with Helvetica Neue, system-ui)

**Character:** Geist is the voice of claims and numbers, slightly tighter and more engineered than the system face; SF Pro is the voice of the phone itself, so every control feels native.

### Hierarchy
- **Display** (Geist 700, 34px, 1.12, -0.025em): the large screen title ("This week"). 40px on the sign-in screen and on wide viewports (≥700px).
- **Headline** (Geist 600, 26px, 1.2, -0.02em): the claim sentence on Home, the media-kit name and stat figures. The supporting half of a claim drops to Ink Secondary in the same size.
- **Title** (Geist 650, 22px, 1.2, -0.015em): empty and error state headings; split-stat figures under the chart.
- **Numeral** (Geist 600, 17px, -0.01em, tabular): right-aligned row values and ranks; 13px above chart bars, 15px on horizontal bars.
- **UI Headline** (SF 600, 17px): nav title, row titles, buttons, section headers at 15px.
- **Body** (SF 400, 17px, 1.35): rows, fields, action sheets (19px). Drafted messages use 16px at 1.45.
- **Subhead** (SF 400, 15px, 1.4): row subtitles, proof quotes, ledes (max 560px), toasts.
- **Footnote** (SF 400, 13px): sources, section footers, tag text (600), chart axis at 11px.
- **Tab Label** (SF 500, 10px; current tab 650).

### Named Rules
**The Two Voices Rule.** Geist sets what the app claims and counts; SF Pro sets what the user reads, taps or types. A button or row title in Geist, or a number in SF, is off-system.

**The Tabular Rule.** Tabular figures are on at the body level so every count lines up across rows and weeks.

## Layout

A single scrolling column per view, content capped at 720px and centred on wider screens. The horizontal gutter is 16px everywhere: list groups inset 16px from the screen edge, rows pad 16px inside, section headers and footers sit at 32px so they align with cell text. Sections are 28px apart; action stacks start 24px below content with 10px between buttons.

Each view has a 44px nav bar (logo or back on the left, avatar or action on the right) under the safe area, then the Display title, an optional lede, and grouped sections. Root screens carry a five-item tab bar (Home, Demand, Talent, Fans, Events); detail screens push over them. Sign in keeps its Google button in a pinned bottom bar.

On a phone, or any coarse pointer or viewport ≤500px wide, the app runs full-bleed with real safe-area insets. On desktop it renders inside a 393 × 852 iPhone frame on a grey backdrop as a presentation device only; that frame is not part of the system.

## Elevation & Depth

Depth is iOS material, not shadow. The nav and tab bars are translucent (`saturate(180%) blur(20px)` over Bar Material) with a 0.5px Hairline Strong edge, and the nav bar only becomes material once content scrolls under it. Grouped cells sit on the ground by tone (white on #fafafa) with a whisper shadow in light mode and none in dark.

### Shadow Vocabulary
- **Cell rest** (`0 1px 2px rgba(0,0,0,.05)`, light only): grouped list containers.
- **Thumb** (`0 1px 3px rgba(0,0,0,.12)`): the selected segment.
- **Pushed edge** (`-12px 0 32px rgba(0,0,0,.14)`): the leading edge of a view during push and pop.
- **Sheet** (`0 -10px 40px rgba(0,0,0,.18)`): bottom sheets, over a 32% black dim.
- **Toast** (`0 8px 24px rgba(0,0,0,.18)`).

### Named Rules
**The Only Things That Float Rule.** A shadow means the element is moving over content: a pushed view, a sheet, a toast. Resting content never casts more than the cell-rest whisper.

## Shapes

Soft, continuous iOS corners at a small set of radii: 12px for grouped lists, primary buttons, sheets and confirmations; 14px for floating elements (action-sheet groups, toast); 10px for insets within a cell; 8px for the logo tile and focus ring; 4px tops on chart bars. Pills (half the height) for chips and small buttons; circles for avatars, pickers and the media-kit ring. Lines are 0.5px hairlines, inset 16px from the left (62px past an icon), never full-width boxes around content.

## Components

### Buttons
Quiet and certain: one solid ink action, everything else outlined.
- **Shape:** gently rounded (12px), 50px tall, full width in action stacks.
- **Primary:** ink fill, On-Ink text, SF 600 17px.
- **Secondary:** transparent with a 1px inset Hairline Strong ring, ink text.
- **Small:** 36px pill, 15px text, auto width, used inline (Not now, Copy).
- **Press:** scale to 0.97 over 120ms on the system ease; disabled drops to 35% opacity.
- **Focus:** 2px ink outline, 2px offset.

### Chips
- **Style:** Fill background, 34px pill, SF 500 15px; scroll horizontally or wrap.
- **State:** selected inverts to ink fill and On-Ink text (platform filters, work types).

### Segmented Control
Fill Strong track (9px radius, 2px padding) with a Surface thumb (7px radius) and thumb shadow; selected label 650. In dark the thumb is a lifted grey.

### Grouped Lists (primary container)
- **Corner Style:** 12px, clipped.
- **Background:** Surface on Ground.
- **Rows:** minimum 44px, 11px × 16px padding, 12px gap; title (SF 600 17px) over subtitle (Subhead, Ink Secondary); value in Numeral on the right; chevron in Ink Secondary at 60%.
- **Separators:** 0.5px Hairline, inset from 16px.
- **Pressed:** row background to Fill.
- **Section header and footer:** 15px semibold header with an optional 13px secondary count, 13px footer, both inset 32px.

### Claim → Proof Expander (signature)
A claim row whose chevron rotates 90° to reveal, inside the same cell, the evidence: quoted comments with their source line, a content-idea inset (Fill, 10px radius, 12px padding), meters and actions. Children rise 6px into place over 360ms with a 40ms stagger.

### Meters and Chart
4px meters (6px on the media kit) with a Fill Strong track and ink fill; the leading item takes the gradient, low items Line Strong. The Home chart is eight equal columns, 132px tall, Fill Strong bars with only the current week in the gradient, value above and week label below; bars grow from the baseline on arrival.

### Navigation
- **Nav bar:** 44px, three-column grid; title fades in when the large title scrolls away.
- **Tab bar:** five tabs on bar material, 25px line icons (24px grid, 1.8 stroke), current tab ink at 2.2 stroke and 650 label, others Ink Secondary; red count badge.
- **Sheets and action sheets:** bottom sheet from under the status area with a 36 × 5px grabber; iOS action sheet with 14px groups, 56px items at 19px, destructive item in Negative.

### Feedback
Toast in ink at the bottom above the tab bar. Hand-off confirmation band in Positive Bg that states what happened truthfully. Loading uses shimmering skeleton blocks (10px radius); empty and error states centre a 56px Fill disc icon, a Title heading, a 15px explanation and one button.

## Do's and Don'ts

### Do:
- **Do** put the proof (chart, quote, count, source) in the same view as the claim it supports, reachable in one tap.
- **Do** use ink for every primary action and the Hairline Strong outline for every secondary one.
- **Do** keep the gradient to the logo, the current week, the leading theme and the media-kit monogram.
- **Do** set numbers in Geist with tabular figures; set controls and reading text in SF Pro.
- **Do** build screens from inset grouped lists at 16px gutters with 0.5px inset hairlines.
- **Do** keep touch targets at 44px or more and ship every screen in light and dark.
- **Do** fall back to cross-fades under Reduce Motion.

### Don't:
- **Don't** use gradient cards, hero metrics or KPI tiles; a number belongs in a sentence or a row.
- **Don't** put the brand gradient on buttons, backgrounds, text or decorative fills.
- **Don't** introduce an accent hue for interaction; status colours are for status only.
- **Don't** shadow resting content beyond the cell-rest whisper.
- **Don't** add uppercase kickers or eyebrow labels above titles; section headers are sentence-case 15px semibold.
