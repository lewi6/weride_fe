---
version: 1.0
name: YouRide-Design-System
description: The design system for YouRide (weRide) — a Rwanda intercity carpooling and parcel-delivery web application. Built on a crisp mist canvas (#F5F9FA) with hairline white cards (#ffffff), a three-role color architecture pairing Deep Petrol (#0F3D4C) for brand chrome and combined mode controls, Lake Kivu Teal (#0F766E) for passenger seats and primary CTAs, and Burnt Tangerine (#C2410C) for parcels and cargo, Plus Jakarta Sans + DM Sans + JetBrains Mono typography with tabular RWF figures, shadcn/ui (@base-ui/react) primitives, and restrained fine-pointer micro-interactions.

colors:
  # Brand Anchor & Navigation Chrome (Deep Petrol)
  brand-anchor: "#0F3D4C"
  on-brand-anchor: "#ffffff"

  # Semantic Aliases
  primary: "#0F766E"
  on-primary: "#ffffff"
  secondary: "#C2410C"
  on-secondary: "#ffffff"

  # Brand & Passenger (Lake Kivu Teal) Track
  forest: "#0F766E"
  forest-hover: "#115E59"
  sage: "#CCFBF1"
  sage-muted: "#F0FDFA"
  sage-border: "#99F6E4"

  # Parcel / Cargo (Burnt Tangerine) Track
  terracotta: "#C2410C"
  terracotta-hover: "#9A3412"
  goods-foreground: "#ffffff"
  terracotta-soft: "#FFEDE8"
  terracotta-tint: "#FFF7F5"
  terracotta-border: "#FDBA74"

  # Neutrals & Surfaces
  cream: "#F5F9FA"
  card: "#ffffff"
  muted: "#E9F1F3"
  border: "#D8E6EA"
  border-strong: "#B5CED5"
  ink: "#0F3D4C"
  ink-secondary: "#234E5C"
  muted-text: "#475569"
  primary-foreground: "#ffffff"

  # Semantic & Data Visualization
  destructive: "#dc2626"
  destructive-soft: "#ffedea"
  destructive-border: "#ffd7d3"
  chart-1: "#0F766E"
  chart-2: "#C2410C"
  chart-3: "#14B8A6"
  chart-4: "#F97316"
  chart-5: "#475569"

typography:
  page-title:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: -0.025em
  page-title-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.025em
  section-heading:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: -0.025em
  price-primary:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.0
    fontFeature: tnum
  modal-title:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.35
  brand-wordmark:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.0
    letterSpacing: -0.025em
  route-stop:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 1.35
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.45
  body-strong:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  time-tabular:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.35
    fontFeature: tnum
  ui-label:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.35
  ui-caption:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  micro-eyebrow:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0.05em
    textTransform: uppercase
  plate-mono:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    textTransform: uppercase

rounded:
  md: 6px
  lg: 8px
  xl: 12px
  2xl: 16px
  pill: 9999px

spacing:
  xxs: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  3xl: 28px
  4xl: 32px

motion:
  in:
    duration: 150ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)"
  out:
    duration: 120ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)"
  press:
    duration: 90ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)"
  card-hover:
    duration: 180ms
    delay: 0ms
    timingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)"

components:
  header-bar:
    backgroundColor: "{colors.card}"
    borderBottom: "1px solid {colors.border}"
    padding: "{spacing.lg} {spacing.4xl}"
  sticky-control-bar:
    backgroundColor: "rgb(245 249 250 / 0.92)"
    backdropFilter: "blur(12px)"
    borderBottom: "1px solid {colors.border}"
    padding: "{spacing.md} {spacing.4xl}"
  button-seat-primary:
    backgroundColor: "{colors.forest}"
    hoverBackgroundColor: "{colors.forest-hover}"
    textColor: "{colors.primary-foreground}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.xl}"
    padding: "0 {spacing.lg}"
  button-parcel-primary:
    backgroundColor: "{colors.terracotta}"
    hoverBackgroundColor: "{colors.terracotta-hover}"
    textColor: "{colors.goods-foreground}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.xl}"
    padding: "0 {spacing.lg}"
  button-outline:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.border}"
    textColor: "{colors.ink}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.xl}"
    padding: "0 {spacing.lg}"
  trip-card:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.border}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.lg} {spacing.xl}"
  filter-sidebar:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.2xl}"
    padding: "{spacing.xl}"
  search-tray:
    backgroundColor: "{colors.cream}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.2xl}"
    padding: "10px"
  badge-seat:
    backgroundColor: "{colors.sage}"
    textColor: "{colors.forest}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
  badge-parcel:
    backgroundColor: "{colors.terracotta-soft}"
    textColor: "{colors.terracotta}"
    typography: "{typography.ui-label}"
    rounded: "{rounded.pill}"
    padding: "0 10px"
  seat-panel:
    backgroundColor: "{colors.sage-muted}"
    border: "1px solid {colors.sage-border}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
  parcel-panel:
    backgroundColor: "{colors.terracotta-tint}"
    border: "1px solid {colors.terracotta-border}"
    rounded: "{rounded.xl}"
    padding: "{spacing.lg}"
  text-input:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.border}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.xl}"
    padding: "0 {spacing.md}"
  booking-modal:
    backgroundColor: "{colors.card}"
    border: "1px solid {colors.border}"
    rounded: "{rounded.2xl}"
    backdrop: "rgb(15 61 76 / 0.45)"
---

# YouRide Design System (`DESIGN.md`)

> **Source of truth:** Extracted directly from `src/index.css`, `index.html`, `components.json`, `src/App.tsx`, `src/components/ui/*`, and `src/components/you-ride/*`.

---

## 1. Overview & Visual Philosophy

YouRide is a Rwanda intercity carpooling and parcel-delivery platform connecting drivers, passengers, and parcel senders across corridors such as Kigali ↔ Musanze, Huye, Rubavu, and Rwamagana.

The interface prioritizes **clarity, speed of comparison, and trust** over decorative flourishes. It operates exclusively in **light mode** (`color-scheme: light`), pairing a crisp mist page canvas (`#F5F9FA`) with clean white cards (`#ffffff`) separated by 1px hairline borders (`#D8E6EA`). Elevation is flat by default; depth is introduced only through subtle hover lift on fine-pointer devices, a translucent sticky mode bar, and floating popovers/modals.

### Three-Role Color Architecture (Chrome + Dual-Track)

To prevent navigation and combined-mode tabs from competing with conversion CTAs, YouRide separates **Brand/Navigation Chrome** from the two transport tracks:

- **Deep Petrol (`--brand-anchor` `#0F3D4C`)** — Brand monogram (`YR`), active primary navigation (`Find a trip`), active **Both (Seats + Goods)** mode tab, and primary headings (`--ink`).
- **Lake Kivu Teal (`--forest` `#0F766E`)** — Passenger seats, primary conversion CTAs (`Select trip`, `Book seat`), verified driver trust, and departure origin markers.
- **Burnt Tangerine (`--terracotta` `#C2410C`)** — Parcel & trunk cargo capacity, per-kg rates, accepted goods tags, destination markers, star ratings, and goods-only CTAs.

When a trip or mode supports **both** seats and parcels, Deep Petrol anchors the navigation and **Both** tab while Lake Kivu Teal leads the seat pricing and primary CTA, and Burnt Tangerine highlights parcel badges, per-kg pricing, and the accepted cargo strip. When a trip or mode is **goods-only**, the card timeline, avatar fallback, active tab, and CTA shift cleanly to Burnt Tangerine.

**Key Characteristics:**

- Light-only utilitarian transit aesthetic inspired by classic vertical route timelines (BlaBlaCar-style scannability).
- Zero hardcoded hexes inside components — all colors reference semantic CSS custom properties from `src/index.css`.
- Tabular figures (`font-variant-numeric: tabular-nums`) on every RWF price, departure/arrival time, duration, stepper counter, and earnings summary.
- Idiomatic **shadcn/ui** (`base-nova` style) built on **`@base-ui/react`** primitives and **Lucide** icons.
- Fine-pointer micro-interactions (`yr-card`, `yr-btn`, `yr-arrow`) gated by `@media (hover: hover) and (pointer: fine)` with full `prefers-reduced-motion` support.

---

## 2. Color System

All colors are defined as CSS variables in `:root` and exposed to Tailwind CSS v4 via `@theme inline` in [src/index.css](file:///Users/lewisizere/Projects/weRide/src/index.css).

### Brand Anchor & Navigation Chrome (Deep Petrol)

| CSS Variable        | Tailwind Token                          | Hex       | Role                                                                                           |
| ------------------- | --------------------------------------- | --------- | ---------------------------------------------------------------------------------------------- |
| `--brand-anchor`    | `bg-brand-anchor` / `text-brand-anchor` | `#0F3D4C` | Brand monogram (`YR`), active nav pill (`Find a trip`), active `Both (Seats + Goods)` mode tab |
| `--on-brand-anchor` | `text-on-brand-anchor`                  | `#ffffff` | Foreground text on `--brand-anchor` fills                                                      |

### Passenger Track (Lake Kivu Teal)

| CSS Variable     | Tailwind Token                                | Hex       | Role                                                                                                                     |
| ---------------- | --------------------------------------------- | --------- | ------------------------------------------------------------------------------------------------------------------------ |
| `--forest`       | `bg-forest` / `text-forest` / `border-forest` | `#0F766E` | Primary CTA (`Select trip`), seat prices, verified shield/check, origin pin, focus ring, active `People Only` tab        |
| `--forest-hover` | `hover:bg-forest-hover`                       | `#115E59` | Primary teal button hover state                                                                                          |
| `--sage`         | `bg-sage` / `border-sage`                     | `#CCFBF1` | Seat capacity badges, verified badges, active route/filter pills, passenger avatar fallback, text selection background   |
| `--sage-muted`   | `bg-sage-muted`                               | `#F0FDFA` | Soft-tinted passenger panels (seat stepper box, active onboarding step, signed-in driver nav pill, verified upload slot) |
| `--sage-border`  | `border-sage-border`                          | `#99F6E4` | 1px border on active route pills and passenger seat panels (parity with `--terracotta-border`)                           |

### Parcel & Cargo Track (Burnt Tangerine)

| CSS Variable          | Tailwind Token                                            | Hex       | Role                                                                                                                    |
| --------------------- | --------------------------------------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------- |
| `--terracotta`        | `bg-terracotta` / `text-terracotta` / `border-terracotta` | `#C2410C` | Goods-only CTA, active `Goods Only` tab, parcel per-kg rates, destination pin, driver rating star fill, parcel timeline |
| `--terracotta-hover`  | `hover:bg-terracotta-hover`                               | `#9A3412` | Parcel CTA hover state                                                                                                  |
| `--goods-foreground`  | `text-goods-foreground`                                   | `#ffffff` | Foreground text on `--terracotta` fills                                                                                 |
| `--terracotta-soft`   | `bg-terracotta-soft`                                      | `#FFEDE8` | Parcel capacity (`kg`) badges, selected parcel-type filter chips, goods-only avatar fallback, MTN MoMo icon surface     |
| `--terracotta-tint`   | `bg-terracotta-tint`                                      | `#FFF7F5` | Soft-tinted parcel panels (weight stepper box, Post Ride parcel block, carry-mode active parcel card)                   |
| `--terracotta-border` | `border-terracotta-border`                                | `#FDBA74` | 1px border on parcel panels and accepted-goods outline badges                                                           |

### Neutrals & Surfaces

| CSS Variable           | Tailwind Token                              | Hex       | Role                                                                                                 |
| ---------------------- | ------------------------------------------- | --------- | ---------------------------------------------------------------------------------------------------- |
| `--cream`              | `bg-cream` / `bg-background`                | `#F5F9FA` | App canvas, route search bar tray, nested summary wells, inactive filter chips, accepted-goods strip |
| `--card`               | `bg-card` / `bg-popover`                    | `#ffffff` | Header bar, trip cards, sidebar panels, form inputs, select popovers, modal surface                  |
| `--muted`              | `bg-muted`                                  | `#E9F1F3` | Subtle neutral fills and hover states on base shadcn primitives                                      |
| `--border`             | `border-border` / `border-input`            | `#D8E6EA` | 1px hairlines on cards, inputs, separators, header, and inactive switches                            |
| `--border-strong`      | `border-border-strong`                      | `#B5CED5` | Hover/active input and card border emphasis                                                          |
| `--ink`                | `text-ink` / `text-foreground`              | `#0F3D4C` | Headings, departure times, route cities, driver names, primary body copy                             |
| `--ink-secondary`      | `text-ink-secondary`                        | `#234E5C` | High-emphasis secondary labels and active filter headings                                            |
| `--muted-text`         | `text-muted-text` / `text-muted-foreground` | `#475569` | Subtitles, arrival times, durations, vehicle info, uppercase eyebrows, inactive nav/tabs             |
| `--primary-foreground` | `text-primary-foreground`                   | `#ffffff` | Foreground text on `--forest` fills                                                                  |

### Semantic & Chart Tokens

| CSS Variable              | Tailwind Token                            | Hex                                                   | Role                                             |
| ------------------------- | ----------------------------------------- | ----------------------------------------------------- | ------------------------------------------------ |
| `--destructive`           | `text-destructive` / `border-destructive` | `#dc2626`                                             | Validation & API error text and icons            |
| `--destructive-soft`      | `bg-destructive-soft`                     | `#ffedea`                                             | Soft-tinted error banner background              |
| `--destructive-border`    | `border-destructive-border`               | `#ffd7d3`                                             | 1px border on error banners                      |
| `--ring`                  | `ring-ring`                               | `#0F766E`                                             | Mapped to `--forest`; focus rings and outlines   |
| `--chart-1` … `--chart-5` | `chart-*`                                 | `#0F766E`, `#C2410C`, `#14B8A6`, `#F97316`, `#475569` | Teal → Tangerine → Teal-400 → Orange-500 → Slate |

---

## 3. Typography

### Font Families

Loaded in [index.html](file:///Users/lewisizere/Projects/weRide/index.html) (Google Fonts) and [src/index.css](file:///Users/lewisizere/Projects/weRide/src/index.css) (`@fontsource-variable/geist`):

- **Heading (`font-heading`):** `'Plus Jakarta Sans', 'Geist Variable', system-ui, sans-serif` — weights `500`, `600`, `700`, `800`. Used for page titles, route stops, RWF prices, modal titles, card titles, brand monogram, and stepper numbers.
- **Body & UI (`font-sans`):** `'DM Sans', 'Geist Variable', system-ui, sans-serif` — optical size `9..40`, weights `400`–`700`. Default document font on `html` for body copy, controls, labels, timestamps, and metadata.
- **Monospace (`font-mono`):** `'JetBrains Mono'` (Google Fonts), uppercase, used strictly for vehicle registration plates (e.g., `RAD 412 C`).

### Type Scale & Hierarchy

| Role                         | Utility Classes                                              | Size        | Weight  | Tracking / Feature      | Where Used                                                                              |
| ---------------------------- | ------------------------------------------------------------ | ----------- | ------- | ----------------------- | --------------------------------------------------------------------------------------- |
| Page Title                   | `font-heading text-2xl sm:text-3xl font-bold tracking-tight` | 24px → 30px | 700     | `-0.025em`              | Driver Onboarding & Post Ride headers                                                   |
| Feed / Success Heading       | `font-heading text-xl font-bold tracking-tight`              | 20px        | 700     | `-0.025em`              | Route feed title (`Kigali → Musanze`), confirmation titles, modal total fare            |
| Primary Price / Modal Title  | `font-heading text-lg font-bold leading-none`                | 18px        | 700–800 | `tabular-nums` (prices) | Seat fare (`3,500 RWF`), goods-only rate, earnings total, modal route heading           |
| Brand / Empty Heading        | `font-heading text-base font-bold`                           | 16px        | 700     | `-0.025em` (brand)      | `YouRide` header wordmark, empty/error card titles, profile preview name                |
| Route Origin / Destination   | `font-heading text-[15px] font-semibold`                     | 15px        | 600     | Normal                  | `TripCard` timeline stops (`Kigali (Nyabugogo)`, `Musanze`)                             |
| Body / Input / Driver / Time | `text-sm` (`font-normal` / `font-semibold`)                  | 14px        | 400–600 | `tabular-nums` (times)  | Descriptions, form inputs, departure/arrival times, driver names, secondary parcel rate |
| Controls / Badges / Metadata | `text-xs` (`font-medium` / `font-semibold`)                  | 12px        | 400–600 | Normal                  | Buttons, nav items, tabs, badges, filter chips, vehicle labels, helper text             |
| Eyebrow / Field Label        | `text-xs font-semibold tracking-wider uppercase`             | 12px        | 600     | `+0.05em`, uppercase    | Search bar (`FROM`, `TO`, `WHEN`), Select group headers, `Just posted by you` badge     |

### Numeric Discipline

Apply `.tabular-nums-tight` (`font-variant-numeric: tabular-nums`) to every numerical display that updates or aligns vertically:

- All RWF currency values (`formatRwf()` → `"3,500 RWF"` using `en-US` grouping)
- Departure / arrival times (`08:30`, `10:45`) and corridor durations (`2h 15m`)
- Seat and weight stepper counters (`3`, `25 kg`) and quick time/fare presets
- Potential trip earnings breakdown in `PostRideForm`

---

## 4. Layout, Grid & Spacing

### Spacing Rules

- **Container:** `max-w-6xl` (`1152px`) centered (`mx-auto`), with responsive horizontal gutters `px-4 sm:px-6 lg:px-8` (`16px` / `24px` / `32px`).
- **Narrow Confirmation Containers:** `max-w-2xl` (Post Ride published state) and `max-w-3xl` (Driver account ready state).
- **Flex + Gap Only:** Use `flex` + `gap-*` (e.g., `gap-1.5`, `gap-2.5`, `gap-4`, `gap-5`, `gap-7`) everywhere; avoid `space-x-*` and `space-y-*`.
- **Square Elements:** Use `size-*` (`size-3`, `size-4`, `size-8`, `size-9`, `size-12`) for icons, avatars, monogram, and icon buttons.

### Page Composition Grids

| View / Region                              | Grid Definition                                                          | Notes                                                                                            |
| ------------------------------------------ | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| Route Search Bar (`Find`)                  | `grid-cols-1 md:grid-cols-[1fr_auto_1fr_minmax(190px,auto)]` (`gap-2.5`) | From select, swap icon button, To select, When select inside a `rounded-2xl bg-cream p-2.5` tray |
| Find a Trip Main (`App.tsx`)               | `grid-cols-1 lg:grid-cols-[264px_minmax(0,1fr)]` (`gap-7`)               | Sticky 264px Filter Sidebar (`lg:top-20`) + Classic Timeline `TripCard` feed                     |
| Driver Onboarding (`DriverOnboarding.tsx`) | `grid-cols-1 lg:grid-cols-[minmax(0,1fr)_340px]` (`gap-7`)               | 3-step form card + sticky 340px Rider-Facing Profile Preview                                     |
| Post a Ride Studio (`PostRideForm.tsx`)    | `grid-cols-1 lg:grid-cols-[minmax(0,1fr)_410px]` (`gap-7`)               | 3-section trip form + sticky 410px Live `TripCard` Preview & Earnings Card                       |
| Booking Modal (`TripBookingModal.tsx`)     | `max-w-md` centered on `sm:+`, full-width bottom sheet on `< 640px`      | Backdrop `bg-ink/45 backdrop-blur-[2px]` at `z-50`                                               |

---

## 5. Shapes, Radius & Elevation

### Border Radius Scale

`--radius` is set to `0.75rem` (`12px`), with Tailwind v4 radii mapped proportionally in `src/index.css`. Component conventions follow:

| Class          | Typical Value            | Usage                                                                                                                                       |
| -------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| `rounded-2xl`  | 16px (surface container) | `TripCard`, Filter Sidebar, Onboarding & Post Ride cards, Search Bar tray, Modal container, Empty/Error states                              |
| `rounded-xl`   | 12px (controls & panels) | Primary/nav/outline buttons, inputs, select triggers & popovers, brand monogram (`YR`), `TabsList`, seat/parcel tinted panels, error alerts |
| `rounded-lg`   | 8px (nested interactive) | `TabsTrigger`, stepper `+/-` buttons, seat count & goods filter buttons, quick time slots, select items, upload triggers                    |
| `rounded-md`   | 6px (compact tags)       | Accepted goods outline badges inside `TripCard`                                                                                             |
| `rounded-full` | 9999px (pills & circles) | Capacity badges, verified badges, popular route pills, fare/vehicle presets, avatars, toggle switch, timeline dots                          |

### Elevation & Depth Levels

| Level             | Treatment                                                                                                                                        | Usage                                  |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------- |
| 0 — Canvas        | `bg-cream` (`#F5F9FA`), flat                                                                                                                     | Page background                        |
| 1 — Card          | `bg-card` (`#ffffff`) + `border border-border` (`#D8E6EA`), `shadow-none ring-0`                                                                 | All cards, sidebars, inputs, header    |
| 2 — Hover Lift    | `translateY(-2px)` + `box-shadow: 0 10px 24px -12px rgb(15 61 76 / 0.1)` + darkened border (`color-mix(in srgb, var(--ink) 22%, var(--border))`) | `.yr-card:hover` on fine pointers only |
| 3 — Sticky Chrome | `bg-cream/92 backdrop-blur-md border-b border-border` (`z-20`)                                                                                   | Sticky Mode Tabs & Sort bar            |
| 4 — Overlay       | `shadow-lg` (Select popovers) / `shadow-xl` over `bg-ink/45 backdrop-blur-[2px]` (Modal) at `z-50`                                               | Dropdown menus and `TripBookingModal`  |

---

## 6. Motion & Micro-Interactions

Defined in [src/index.css](file:///Users/lewisizere/Projects/weRide/src/index.css) using a single crisp deceleration curve:

- **Easing:** `--ease: cubic-bezier(0.2, 0.8, 0.2, 1)`
- **Timings:** `--m-in: 150ms` · `--m-out: 120ms` · `--m-press: 90ms` · card hover `180ms`

### Utility Classes

- **`.yr-card`** — Applied to `TripCard`. On `@media (hover: hover) and (pointer: fine)`, lifts `-2px`, darkens the border subtly toward `--ink`, and adds `--card-hover-shadow`.
- **`.yr-btn`** — Applied to primary CTAs, swap buttons, and outline action buttons. On fine-pointer hover, lifts `-1px` (`150ms`); on `:active`, depresses `translateY(1px) scale(0.985)` (`90ms`).
- **`.yr-arrow`** — Applied to trailing `ChevronRight` / `ArrowRight` icons inside `.yr-btn`; shifts `translateX(3px)` on button hover.
- **Reduced Motion:** `@media (prefers-reduced-motion: reduce)` forces `transition: none !important` and `transform: none !important` across `.yr-card`, `.yr-btn`, and `.yr-arrow`.

---

## 7. Components

### 7.1 shadcn/ui Primitives (`src/components/ui/`)

Configured in [components.json](file:///Users/lewisizere/Projects/weRide/components.json) with `style: "base-nova"`, `iconLibrary: "lucide"`, `cssVariables: true`, and `@base-ui/react`:

- **`Button`** (`button.tsx`) — Variants: `default`, `outline`, `secondary`, `ghost`, `destructive`, `link`; sizes `xs`, `sm`, `default`, `lg`, `icon*`. Icons use `data-icon="inline-start"` / `data-icon="inline-end"`.
- **`Card`** (`card.tsx`) — Composed with `CardHeader`, `CardContent`, `CardFooter`; YouRide cards override default ring/shadow to `gap-0 rounded-2xl border border-border bg-card py-0 shadow-none ring-0`.
- **`Badge`** (`badge.tsx`) — Pill-shaped status and capacity chips (`h-6 rounded-full px-2.5 text-xs`).
- **`Avatar`** (`avatar.tsx`) — Always pairs `Avatar` with `AvatarFallback` initials (`font-heading text-xs font-semibold`), tinted `bg-sage text-forest` (passenger/both) or `bg-terracotta-soft text-terracotta` (goods-only).
- **`Select`** (`select.tsx`) — Always passes an `items` label map to `<Select>`, nests `SelectItem` inside `SelectGroup`, and sets `alignItemWithTrigger={false}` with `sideOffset={6}` for clean floating menus.
- **`Tabs`** (`tabs.tsx`) — Segmented mode switcher (`Both` / `People Only` / `Goods Only` and modal `Book seat` / `Send parcel`). Active `Both` triggers use `data-active:bg-brand-anchor data-active:text-on-brand-anchor!`; active `People Only` / `Book seat` triggers use `data-active:bg-forest data-active:text-primary-foreground!`; active goods triggers use `data-active:bg-terracotta data-active:text-goods-foreground!`.
- **`Input` & `Label`** (`input.tsx`, `label.tsx`) — `h-10 rounded-xl border-border bg-card px-3 text-sm` for standard inputs, `h-9` for secondary hub/fare inputs.
- **`Separator`** (`separator.tsx`) — 1px `bg-border` horizontal dividers inside cards, sidebars, forms, and modals.

### 7.2 Signature YouRide Components (`src/components/you-ride/`)

#### `TripCard` (Classic Timeline)

The centerpiece unit of the application ([TripCard.tsx](file:///Users/lewisizere/Projects/weRide/src/components/you-ride/TripCard.tsx)):

1. **Top Row (`CardHeader`):** Seat (`bg-sage text-forest`) and/or parcel (`bg-terracotta-soft text-terracotta`) pill badges on the left; day label and route note (`Today · Direct intercity`) on the right.
2. **Timeline + Pricing Body (`CardContent`):**
   - Left: Tabular departure time, duration, and arrival time stacked vertically next to a **vertical dotted timeline** (hollow `size-2.5 border-2` origin dot → `border-l-2 border-dotted` line → solid `size-2.5` destination dot, colored `--forest` or `--terracotta` in goods-only mode) and truncated `font-heading text-[15px]` origin/destination stops.
   - Right: Tabular RWF pricing stack — `text-lg font-bold text-forest` per seat, optional `w-16` separator, and `text-sm` (or `text-lg` in goods-only mode) `font-bold text-terracotta` per kg.
   - Optional Accepted Goods Strip: `rounded-xl bg-cream/90 px-3 py-2` with `PackageCheck` icon and `border-terracotta-border/90 bg-card` outline badges.
3. **Driver Footer (`CardFooter`):** `size-9` initials `Avatar`, driver name + `BadgeCheck` (when verified) + Amber filled `Star` rating + vehicle model on the left; context-aware CTA button (`Select trip`, `Book seat`, or `Send parcel`) with animated `.yr-arrow` chevron on the right.

#### `TripBookingModal`

Responsive bottom-sheet / centered dialog ([TripBookingModal.tsx](file:///Users/lewisizere/Projects/weRide/src/components/you-ride/TripBookingModal.tsx)):

- Route header with departure/arrival timeline, driver trust strip (`bg-cream`), optional `Book seat` / `Send parcel` `Tabs`, tinted quantity stepper panel (`bg-sage-muted border-sage` for seats; `bg-terracotta-tint border-terracotta-border` for kg), selectable parcel category chips, tabular total fare + `Pay on pickup` pill, inline destructive error alert, and a centered checkmark confirmation state.

#### `DriverOnboarding` & `PostRideForm`

Two-column studio layouts pairing structured left-hand forms with sticky right-hand live previews:

- **Driver Onboarding** ([DriverOnboarding.tsx](file:///Users/lewisizere/Projects/weRide/src/components/you-ride/DriverOnboarding.tsx)): 3-step progress bar (`Identity & ID`, `Vehicle & Cargo`, `MoMo & Review`), dashed upload slots that turn `border-forest/50 bg-sage-muted/70` when attached, carry-mode cards, MTN MoMo / Airtel Money payout cards, and a live Rider-Facing Profile Preview.
- **Post a Ride** ([PostRideForm.tsx](file:///Users/lewisizere/Projects/weRide/src/components/you-ride/PostRideForm.tsx)): Origin/destination selectors with quick hub pills, quick departure time chips, RWF fare & per-kg presets, a live `TripCard` preview, and a tabular Potential Trip Earnings calculator.

### 7.3 Iconography

- Exclusively **Lucide React** (`lucide-react`), clean 2px outline stroke.
- Standard sizes: `size-3` (12px) inside pills/badges and rating stars, `size-3.5`–`size-4` (14–16px) in buttons, labels, and inputs, `size-5`–`size-6` (20–24px) in payout cards, empty states, and confirmation circles.
- Exception: Rating `Star` uses `fill-terracotta text-terracotta` for instant visual recognition.

---

## 8. Responsive & Accessibility Standards

### Breakpoints (Tailwind Defaults)

| Breakpoint | Width      | Key Layout Adaptations                                                                                                                                                                           |
| ---------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Mobile     | `< 640px`  | Single-column search bar, full-width mode tabs (`Both` shortened label, icons hidden), stacked sidebar above feed, modal docks to bottom (`rounded-t-2xl`), `h-10` CTA buttons for touch comfort |
| `sm`       | `≥ 640px`  | Modal centers (`sm:rounded-2xl`), full mode tab labels (`Both (Seats + Goods)`) with icons, inline sort bar, multi-column form fields, `h-9` desktop CTA buttons                                 |
| `md`       | `≥ 768px`  | Horizontal 4-column Route Search Bar (`From · Swap · To · When`)                                                                                                                                 |
| `lg`       | `≥ 1024px` | Two-column layouts activate (264px sticky Filter Sidebar; 340px sticky Driver Preview; 410px sticky TripCard Preview)                                                                            |

### Accessibility

- **Skip Link:** Hidden `Skip to main content` anchor targeting `#main-content`, visible on focus at `top-3 left-3 z-50`.
- **Focus Visible:** Global `2px solid var(--forest)` outline with `outline-offset: 2px` and `scroll-margin-top: 5.5rem` (prevents sticky mode bar from obscuring focused elements) on links, buttons, selects, inputs, and `[role="tab"]`.
- **Semantic States:** `aria-current="page"` on active primary nav buttons; `aria-pressed` on toggle pills and chips; `role="switch"` + `aria-checked` on the Verified Drivers toggle; `role="dialog"` + `aria-modal="true"` + `Escape` dismissal on `TripBookingModal`; `role="alert"` on all form and API error messages.
- **Loading & Stale Data:** Uses `Loader2` spinner on initial load and `opacity-70 transition-opacity` during TanStack Query `isPlaceholderData` filter transitions so the feed never flashes empty.

---

## 9. Do's and Don'ts

### Do

- Use semantic CSS tokens (`bg-brand-anchor`, `bg-forest`, `bg-sage`, `bg-terracotta`, `bg-terracotta-soft`, `bg-cream`, `text-ink`, `text-muted-text`, `border-border`) rather than raw hex values.
- Keep Deep Petrol (`brand-anchor`) for global navigation and `Both` mode chrome, Lake Kivu Teal (`forest`) strictly for passenger seats, primary CTAs, and verification, and Burnt Tangerine (`terracotta`) strictly for parcels, cargo, destination pins, and ratings.
- Add `.tabular-nums-tight` to every RWF amount, time, duration, and numeric counter.
- Compose shadcn/ui primitives from `src/components/ui/` and follow `@base-ui/react` rules (`SelectGroup`, `items` prop, `alignItemWithTrigger={false}`, `AvatarFallback`).
- Use `flex` + `gap-*` for layout spacing and `size-*` for square elements.

### Don't

- Don't add heavy drop shadows to resting cards — cards rely on `1px solid var(--border)` hairlines and subtle fine-pointer hover lift.
- Don't introduce dark mode or unmapped accent colors outside the Deep Petrol + Lake Kivu Teal + Burnt Tangerine + Mist Neutral palette.
- Don't share the same `bg-forest` fill between the `Both (Seats + Goods)` mode tab and the `Select trip` primary CTA—keep `Both` anchored in `bg-brand-anchor`.
- Don't mix Teal styling onto goods-only CTAs or Tangerine styling onto passenger-seat controls.
- Don't animate hover lifts on touch devices or ignore `prefers-reduced-motion`.
- Don't use `space-x-*` / `space-y-*` utilities or hand-roll custom select/tab widgets where shadcn/ui primitives exist.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
