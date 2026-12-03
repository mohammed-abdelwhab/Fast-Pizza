---
name: Artisan Wood-Fired Hearth
colors:
  surface: '#fff8f5'
  surface-dim: '#e0d8d5'
  surface-bright: '#fff8f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#faf2ee'
  surface-container: '#f4ece8'
  surface-container-high: '#eee7e3'
  surface-container-highest: '#e9e1dd'
  on-surface: '#1e1b19'
  on-surface-variant: '#5a4138'
  inverse-surface: '#33302d'
  inverse-on-surface: '#f7efeb'
  outline: '#8e7166'
  outline-variant: '#e2bfb2'
  surface-tint: '#a73a00'
  primary: '#a33900'
  on-primary: '#ffffff'
  primary-container: '#cc4900'
  on-primary-container: '#fffbff'
  inverse-primary: '#ffb599'
  secondary: '#855300'
  on-secondary: '#ffffff'
  secondary-container: '#fea619'
  on-secondary-container: '#684000'
  tertiary: '#006947'
  on-tertiary: '#ffffff'
  tertiary-container: '#00855b'
  on-tertiary-container: '#f5fff6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbce'
  primary-fixed-dim: '#ffb599'
  on-primary-fixed: '#370e00'
  on-primary-fixed-variant: '#7f2b00'
  secondary-fixed: '#ffddb8'
  secondary-fixed-dim: '#ffb95f'
  on-secondary-fixed: '#2a1700'
  on-secondary-fixed-variant: '#653e00'
  tertiary-fixed: '#6ffbbe'
  tertiary-fixed-dim: '#4edea3'
  on-tertiary-fixed: '#002113'
  on-tertiary-fixed-variant: '#005236'
  background: '#fff8f5'
  on-background: '#1e1b19'
  surface-variant: '#e9e1dd'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 56px
    fontWeight: '800'
    lineHeight: 60px
    letterSpacing: -0.03em
  display-hero-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 40px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 30px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 24px
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-base:
    fontFamily: Inter
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 22px
  body-sm:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.06em
  label-base:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  price-tabular:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '700'
    lineHeight: 22px
    letterSpacing: -0.01em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-mobile: 0.75rem
  gutter-tablet: 1rem
  margin: 1.5rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system establishes a high-efficiency, artisan pizza ordering atmosphere designed for speed, sensory delight, and frictionless mobile-first checkout. It refines traditional rustic pizzeria aesthetics into an elevated, contemporary culinary digital experience. 

### Visual Movement & Tone
The design language combines **Modern Culinary Minimalism** with **Tactile Warmth**:
- **Appetizing and Focused:** Deep warm charcoal architectural frames provide stark photographic contrast, making ingredients, blistered crusts, and melted cheeses the undisputed heroes.
- **Sensory and Urgent:** Vibrant brick-oven terracotta and ember orange signals drive intuitive action, conveying the speed and warmth of a 450° oven.
- **Tactile and Crisp:** Daylight-bright card surfaces, rounded pill-shaped controls, subtle hairline outlines, and spring-loaded micro-interactions deliver confidence and physical feedback.

### Emotional Response
Users should feel immediate hunger, unquestioned culinary quality, operational velocity, and absolute control during order customization and tracking.

## Colors

The palette establishes an appetizing, high-contrast culinary baseline that balances wood-fired slate depth with vibrant ingredient-inspired accents.

### Palette Architecture
- **Primary — Brick-Oven Terracotta (`#EA580C`) & Ember Orange (`#F97316`):** Drives primary conversion paths, high-intent checkout triggers, active progress states, and key price callouts. Hover states resolve to Deep Crust Rust (`#C2410C`).
- **Secondary — Golden Mozzarella (`#F59E0B`):** Warm secondary accent for pricing badges, crust highlights, and pending status pills. Paired with Soft Butter (`#FEF3C7`) containers and Amber Roast (`#92400E`) labels.
- **Tertiary — Fresh Basil Emerald (`#10B981`):** Dedicated to freshness, dietary/vegetarian indicators, positive confirmation dialogs, and initial "Add to cart" triggers. Paired with Mint Mist (`#D1FAE5`) backgrounds and Deep Herb (`#065F46`) typography.
- **Neutral Foundation — Wood-Fired Charcoal (`#1C1917`):** Anchors navigation headers, sticky summary docks, and display typography on light canvases. Surfaces transition to Warm Alabaster (`#FAFAF9`) for the page canvas and Crisp Porcelain (`#FFFFFF`) for cards and inputs.

### Surface System
- **Canvas Base:** `#FAFAF9` (Warm Alabaster) prevents digital eye strain and provides separation against card panels.
- **Card/Input Surface:** `#FFFFFF` (Crisp Porcelain) ensures rich photographic dynamic range.
- **Elevated Dark Surfaces:** `#1C1917` (Deep Charcoal) for sticky navigation and docked checkout bars, accented with `#292524` (Elevated Slate) for secondary inner containers.
- **Borders & Dividers:** Hairline Warm Border (`#E7E5E4`) for cards and separators; Stone Border (`#D6D3D1`) for default input boundaries.

## Typography

The typography strategy pairs **Plus Jakarta Sans** for warm, geometric, human-centric editorial displays with **Inter** for ultra-precise UI controls, tabular data, and ingredient readability.

### Rules & Application
- **Editorial Punch:** Headings above 24px utilize tight negative tracking (`-0.02em` to `-0.03em`) to mimic culinary magazine typography and wood-fired oven signage.
- **Tabular Figures:** All financial figures, item counters, and time estimations must use `font-variant-numeric: tabular-nums` to eliminate visual shifting during live quantity recalculations.
- **Menu Readability:** Ingredients and preparation details must be rendered in `body-sm` (`#57534E`) with generous line-height (`1.4`–`1.5`) rather than decorative italics to maintain instant scanning during rapid scrolling.
- **Micro-Badges:** Status labels, vegetarian tags, and priority markers use uppercase `label-caps` with positive tracking (`0.06em`) for legibility inside compact chips.

## Layout & Spacing

The layout is grounded in a rigorous **4px/8px modular rhythm**, utilizing a responsive fluid grid system designed for effortless thumb navigation on handheld devices and structured presentation on wide screens.

### Grid Architecture
- **Mobile (<640px):** 2-column menu layout with `12px` gutters and `16px` outer page margins. Checkouts and order summaries collapse into a single stacked column.
- **Tablet (640px–1023px):** 3-column menu layout with `16px` gutters and `20px` margins.
- **Desktop (>=1024px):** 4-column menu layout with `20px` gutters and `24px` margins, contained within a centered `max-w-7xl` (`1280px`) shell.
- **Focused Flows:** Funnel flows (`Cart`, `CreateOrder`, and `Order`) restrict content to a single centered column (`max-w-2xl` / `672px`) to maximize completion speed.

### Spacing Behaviors
- **Component Padding:** Cards and grouped containers enforce `space-md` (`16px`) padding on mobile, scaling to `space-lg` (`24px`) on desktop.
- **Docked Safety Zones:** Main scroll views reserve `80px` of bottom padding to prevent the persistent floating cart bar from occluding content.

## Elevation & Depth

Visual hierarchy combines **crisp low-contrast outlines** with **tactile ambient shadows** and **warm tonal stacking**. Heavy drop shadows are avoided in favor of clean, culinary daylight clarity.

### Depth Hierarchy
- **Level 0 (Canvas):** Flat base surface (`#FAFAF9`) creating a subtle, glare-free foundation.
- **Level 1 (Cards & Controls):** Crisp porcelain surfaces (`#FFFFFF`) with a hairline border (`1px solid #E7E5E4`) and an ultra-subtle ambient shadow (`0 1px 3px 0 rgba(28, 25, 23, 0.04), 0 1px 2px -1px rgba(28, 25, 23, 0.02)`).
- **Level 2 (Hover & Active Lift):** Interactive menu cards lift `-2px` on the Y-axis, transitioning to an amber-tinted shadow (`0 10px 15px -3px rgba(234, 88, 12, 0.08), 0 4px 6px -4px rgba(28, 25, 23, 0.05)`).
- **Level 3 (Sticky & Docked Bars):** The persistent bottom cart bar and top navigation utilize deep charcoal (`#1C1917`) with a sharp `1px` structural divider and a diffuse upward grounding shadow (`0 -4px 16px -2px rgba(28, 25, 23, 0.12)`).
- **Level 4 (Modals & Overlays):** Modal dialogs layer over a `rgba(28, 25, 23, 0.65)` backdrop with `backdrop-filter: blur(4px)` and high-depth diffusion (`0 25px 50px -12px rgba(28, 25, 23, 0.25)`).

## Shapes

The design system employs **Rounded** structural containers paired with **Pill-shaped** interactive components to project friendliness, organic warmth, and tactile ergonomics.

### Shape Hierarchy
- **Cards, Panels & Dialogs:** `rounded-2xl` (`16px`) creates softened structural framing that mirrors artisan baking pans and rounded slate boards.
- **Buttons, Steppers & Badges:** `rounded-full` (`9999px`) for all interactive triggers, quantity counters, and status badges. The circular ends provide clear tap affordance.
- **Form Inputs:** `rounded-xl` (`12px`) provides balanced alignment against rectangular form grids, transitioning to `rounded-full` strictly for search inputs in the header.
- **Media Containers:** Image containers inside cards use `rounded-xl` (`12px`) or bleed directly into the upper half of `rounded-2xl` frames with matching top-corner radiuses.

## Components

### Buttons & Interactive Controls
- **Primary Action (Brick-Oven CTA):** Pill-shaped (`rounded-full`), solid terracotta (`#EA580C`), crisp white text (`14px`, bold). Minimum touch height is `44px` (`px-6 py-2.5`). On hover, transitions to `#C2410C` with subtle elevation. Active press applies `scale(0.97)`. Focus emits a `2px` ember outline (`#F97316`) with a `2px` offset.
- **Culinary Add Action (Emerald Add-to-Cart):** Outlined pill button with `2px solid #10B981` and `#065F46` label on menu cards. Hover transitions instantly to solid `#10B981` with white text. Disabled or added states shift to `#E7E5E4` outline and `#78716C` text.
- **Destructive Button:** Solid Crimson (`#DC2626`) for order cancellation modals. In-cart item removal uses a compact `32px` circular icon button with a soft hover transition to `#FEE2E2` fill and `#DC2626` icon.

### Chips & Badges
- **Vegetarian / Fresh:** Mint Mist background (`#D1FAE5`), Deep Herb text (`#065F46`), `rounded-full`, `px-2.5 py-0.5`, `label-caps` typography.
- **Priority / Hot:** Soft Tomato background (`#FEE2E2`), Crimson Ink text (`#991B1B`), subtle pulsing terracotta indicator dot.
- **Sold Out:** Applied as an absolute backdrop veil (`rgba(28, 25, 23, 0.65)`) over the image with a centered dark-framed badge (`#292524`), displaying uppercase white text.

### Menu Cards
- Crisp white surface (`#FFFFFF`) with a `1px solid #E7E5E4` border and `rounded-2xl` perimeter.
- Top section holds a `1:1` aspect-ratio square food photograph on a `#F5F5F4` base, with smooth `1.04x` zoom on hover.
- Interior padding is `16px` (`p-4`), using flex-column layout to anchor the title (`headline-sm`), ingredients (`body-sm`), tabular price (`#1C1917`), and emerald add-to-cart button.

### Form Inputs
- Built with `rounded-xl` (`12px`), `#FFFFFF` background, and `1.5px solid #D6D3D1`.
- Height defaults to `44px` with `px-4`. Typography uses `body-base` with `#78716C` placeholder text.
- **Focus State:** Border shifts to `#EA580C` backed by an ambient halo (`box-shadow: 0 0 0 4px rgba(234, 88, 12, 0.15)`).
- **Error State:** Border shifts to `#DC2626`, displaying validation copy directly below the input in `body-sm` (`#DC2626`).

### Lists & Cart Line Items
- Horizontal strip card (`rounded-xl`, `#FFFFFF`, `border 1px solid #E7E5E4`, `p-3 sm:p-4`).
- Left side houses a `48px` rounded square thumbnail on toasted cream (`#FFF7ED`).
- Center stacks the pizza name (`Plus Jakarta Sans`, 700) over unit pricing breakdown.
- Right side docks a tactile circular stepper (`32px` circular `-` and `+` buttons) flanking a fixed-width tabular quantity counter, concluding with bold tabular line totals and a delete trigger.

### Order Status Tracker
- Card component with `rounded-2xl`, `#FFFFFF` surface, and `p-6` padding.
- Employs a 4-step horizontal progress tracker (*Received* &rarr; *Baking* &rarr; *En Route* &rarr; *Delivered*).
- Completed and active paths glow in vibrant `#EA580C`. The active step features a pulsing terracotta badge and prominent ETA countdown in `headline-lg` (`Plus Jakarta Sans`).

### Sticky Cart Overview Bar
- Anchored to the viewport bottom (`z-40`) in deep charcoal (`#1C1917`) with a prominent `2px` terracotta top accent line (`#EA580C`).
- Height is fixed at `64px`, presenting animated quantity counters, total price in golden mozzarella (`#F59E0B`), and a high-contrast white "Open cart &rarr;" pill button.