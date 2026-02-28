# UI/UX Design Guidelines

## QR Vehicle Contact App — Thailand Market

**Version:** 1.0  
**Date:** February 28, 2026  
**Author:** Amaan (Product Design Manager)  
**Status:** Active — Design System Locked  
**Platform:** iOS + Android (React Native) / Web (Next.js)  
**Framework References:** Apple HIG, UI/UX Pro Max, Nielsen's Heuristics  

---

## Table of Contents

1. [Design Philosophy & Principles](#1-design-philosophy--principles)
2. [Design Tokens](#2-design-tokens)
3. [Color System](#3-color-system)
4. [Typography System](#4-typography-system)
5. [Spacing & Layout System](#5-spacing--layout-system)
6. [Iconography](#6-iconography)
7. [Component Library](#7-component-library)
8. [Scanner Web Page Guidelines](#8-scanner-web-page-guidelines)
9. [Vehicle Owner App Guidelines](#9-vehicle-owner-app-guidelines)
10. [Navigation Patterns](#10-navigation-patterns)
11. [Interaction & Motion](#11-interaction--motion)
12. [Accessibility (WCAG + Thai)](#12-accessibility-wcag--thai)
13. [Dark Mode](#13-dark-mode)
14. [Thai Language Typography](#14-thai-language-typography)
15. [UX Heuristics Checklist](#15-ux-heuristics-checklist)
16. [Anti-Patterns to Avoid](#16-anti-patterns-to-avoid)
17. [Pre-Delivery QA Checklist](#17-pre-delivery-qa-checklist)
18. [Screen Inventory & Wireframe Specs](#18-screen-inventory--wireframe-specs)

---

## 1. Design Philosophy & Principles

### Core Philosophy

> **Fast. Private. Familiar.**  
> Every design decision optimizes for three things: speed of contact (under 10 seconds from scan to call), trust through visible privacy, and familiarity with Thai digital patterns (LINE, PromptPay, 7-Eleven kiosks).

### Design Principles

#### Principle 1: Instant Clarity (Nielsen #1, #6)
The scanner page must communicate its purpose within 1 second of loading. No onboarding, no tutorials, no friction. A stranger scanning a QR code on a car they're blocked by should understand exactly what to do without any prior knowledge of our product.

**Applied as:** Large action buttons with Thai labels, vehicle icon confirmation, single-screen reason → contact flow.

#### Principle 2: Privacy as a Visible Feature (Nielsen #1)
Privacy is not a footnote — it is a primary UI element. Users must SEE that their data is protected. The scanner must SEE that they cannot access the owner's personal information.

**Applied as:** Shield icons, "Anonymous Call" labels, "Your number stays private" reassurance copy, encryption badges.

#### Principle 3: Thumb-Zone Design (Fitts's Law)
Primary actions live in the bottom 60% of the screen. The most important button is the largest and closest to the thumb. This is especially critical in our app because users will often be outdoors, standing next to a vehicle, possibly in a hurry or frustrated.

**Applied as:** Bottom-anchored CTA buttons, bottom sheet interactions, bottom tab navigation in the owner app.

#### Principle 4: Reduce to the Essential (Hick's Law + Miller's Law)
Every screen has ONE primary action. Secondary actions are visually subordinate. The scanner page offers a maximum of 5 reason choices (within Miller's 7±2), then a maximum of 4 contact methods.

**Applied as:** Single-column layouts, progressive disclosure, grouped choices capped at 5.

#### Principle 5: Feel Like LINE, Not Like a Foreign App (Jakob's Law)
Thai users spend 95% of their digital communication time in LINE. Our notification cards, chat interface, and interaction patterns should feel like a natural extension of LINE — not a foreign app they need to learn.

**Applied as:** LINE-style Flex Message cards, chat bubble UI patterns, green accent echoing LINE's brand familiarity, bottom navigation matching Thai app conventions.

---

## 2. Design Tokens

All values below are the **single source of truth**. No magic numbers in code. Every spacing, color, font size, and radius must reference these tokens.

### Token Naming Convention

```
{category}-{property}-{variant}

Examples:
color-primary-default
color-primary-light
spacing-md
radius-lg
font-heading-lg
shadow-card
```

### Base Unit

```
BASE = 8px

All spacing derives from this unit:
4px  = 0.5x (micro — rare, icon padding only)
8px  = 1x   (tight)
12px = 1.5x (compact)
16px = 2x   (standard — most common)
20px = 2.5x (comfortable)
24px = 3x   (spacious)
32px = 4x   (section gap)
40px = 5x   (large gap)
48px = 6x   (section separator)
64px = 8x   (major section)
80px = 10x  (content block — ref: uploaded image)
96px = 12x  (header/nav area — ref: uploaded image)
```

---

## 3. Color System

### Philosophy

Clean, trustworthy, and high-contrast. The palette draws from the uploaded reference image's minimal black/white/purple approach, extended with semantic colors for our vehicle-safety context. Purple as the primary accent conveys trust and innovation while differentiating us from LINE's green.

### Primary Palette

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `color-primary-default` | `#6C3AE0` | `#8B6CEF` | Primary buttons, active states, links, brand accent |
| `color-primary-light` | `#EDE5FB` | `#2D1F5E` | Primary tint backgrounds, selected states |
| `color-primary-dark` | `#4A1FB5` | `#A78DF5` | Pressed states, hover |
| `color-primary-subtle` | `#F6F2FF` | `#1A1333` | Lightest tint, card highlights |

### Neutral Palette

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `color-neutral-900` | `#0F172A` | `#F8FAFC` | Primary text, headings |
| `color-neutral-700` | `#334155` | `#CBD5E1` | Secondary text, body |
| `color-neutral-500` | `#64748B` | `#94A3B8` | Tertiary text, placeholders |
| `color-neutral-300` | `#CBD5E1` | `#475569` | Borders, dividers |
| `color-neutral-200` | `#E2E8F0` | `#334155` | Input borders, subtle dividers |
| `color-neutral-100` | `#F1F5F9` | `#1E293B` | Card backgrounds, secondary surfaces |
| `color-neutral-50` | `#F8FAFC` | `#0F172A` | Page backgrounds |
| `color-neutral-white` | `#FFFFFF` | `#1A1A2E` | Card surfaces, input backgrounds |

### Semantic Palette

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `color-success` | `#16A34A` | `#4ADE80` | Tag active, call connected, success states |
| `color-success-bg` | `#F0FDF4` | `#052E16` | Success background tint |
| `color-warning` | `#D97706` | `#FBBF24` | Towing alert, expiring documents |
| `color-warning-bg` | `#FFFBEB` | `#422006` | Warning background tint |
| `color-error` | `#DC2626` | `#F87171` | Error states, emergency reason, failed calls |
| `color-error-bg` | `#FEF2F2` | `#450A0A` | Error background tint |
| `color-info` | `#2563EB` | `#60A5FA` | Informational badges, tips |
| `color-info-bg` | `#EFF6FF` | `#172554` | Info background tint |

### Third-Party Brand Colors (Exact — Do Not Modify)

| Brand | Color | Usage |
|---|---|---|
| LINE Green | `#06C755` | "Contact via LINE" button only |
| WhatsApp Green | `#25D366` | "Contact via WhatsApp" button only |
| PromptPay Blue | `#003B71` | PromptPay payment badge only |

### Color Contrast Requirements

| Text Type | Minimum Ratio | Standard |
|---|---|---|
| Body text on backgrounds | 4.5:1 | WCAG AA |
| Large text (18pt+ or 14pt bold+) | 3:1 | WCAG AA |
| UI components (icons, borders) | 3:1 | WCAG AA |
| Non-text contrast (buttons, inputs) | 3:1 | WCAG AA |

### Color Do's and Don'ts

**DO:**
- Use `color-neutral-900` for primary text in light mode (never lighter than `neutral-700` for body)
- Use semantic colors for their defined purposes only
- Test every color combination with a contrast checker
- Use `color-primary-light` as a tint background, not `color-primary-default` at low opacity

**DON'T:**
- Use `color-neutral-500` for body text (fails WCAG AA on white — contrast ratio ~3.2:1)
- Use brand colors (LINE green, WhatsApp green) for any purpose other than those brand integrations
- Place colored text on colored backgrounds without verifying contrast
- Use red and green as the ONLY differentiator (color blindness accessibility)

---

## 4. Typography System

### Font Stack

```css
/* Primary — System fonts for maximum performance + Thai support */
--font-primary: -apple-system, BlinkMacSystemFont, 'Segoe UI', 
                'Noto Sans Thai', 'Sarabun', system-ui, sans-serif;

/* For React Native */
fontFamily: Platform.select({
  ios: 'System',      /* SF Pro — includes Thai glyphs */
  android: 'Roboto',  /* Fallback to Noto Sans Thai */
})

/* Web — Google Fonts (if custom font needed) */
/* Heading: Inter (Latin) + Noto Sans Thai (Thai) */
/* Body: Inter (Latin) + Noto Sans Thai (Thai) */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Noto+Sans+Thai:wght@400;500;600;700&display=swap');
```

### Why These Fonts

- **Inter**: Industry-standard UI font. Excellent legibility at small sizes, large x-height, tabular figures for numbers. Free, open source.
- **Noto Sans Thai**: Google's Thai script font, designed alongside Inter for harmonious pairing. Covers all Thai diacritical marks perfectly. Same weight range as Inter.
- **System fonts (SF Pro / Roboto)**: For the native app, system fonts ensure the best rendering, Thai support, and Dynamic Type compliance on iOS.

### Type Scale

Based on Apple's Dynamic Type system + the uploaded reference image spacing analysis.

| Token | Size | Weight | Line Height | Letter Spacing | Usage |
|---|---|---|---|---|---|
| `font-display` | 34px | Bold (700) | 40px (1.18) | -0.4px | Hero text, scanner page title |
| `font-heading-xl` | 28px | Bold (700) | 34px (1.21) | -0.3px | Screen titles, section headers |
| `font-heading-lg` | 22px | SemiBold (600) | 28px (1.27) | -0.2px | Card titles, modal headers |
| `font-heading-md` | 20px | SemiBold (600) | 26px (1.30) | -0.1px | Subsection headers |
| `font-heading-sm` | 17px | SemiBold (600) | 22px (1.29) | 0 | List item titles, label emphasis |
| `font-body-lg` | 17px | Regular (400) | 24px (1.41) | 0 | Primary body text |
| `font-body-md` | 16px | Regular (400) | 22px (1.38) | 0 | Callout text, secondary body |
| `font-body-sm` | 15px | Regular (400) | 20px (1.33) | 0 | Subheadline, compact body |
| `font-caption-lg` | 13px | Regular (400) | 18px (1.38) | 0 | Footnotes, timestamps, helper text |
| `font-caption-sm` | 12px | Medium (500) | 16px (1.33) | 0.2px | Badges, tags, overlines |
| `font-caption-xs` | 11px | Medium (500) | 14px (1.27) | 0.3px | Legal text, tertiary labels |

### Type Scale Visual Reference

```
font-display     34px Bold     "Contact Vehicle Owner"
font-heading-xl  28px Bold     "My Vehicles"
font-heading-lg  22px Semi     "Scan History"
font-heading-md  20px Semi     "Notification Settings"
font-heading-sm  17px Semi     "Honda City — กทม 1234"
font-body-lg     17px Regular  "Someone scanned your vehicle at Sukhumvit Soi 23"
font-body-md     16px Regular  "Select a reason for contacting the owner"
font-body-sm     15px Regular  "Tap to view scan details"
font-caption-lg  13px Regular  "2 minutes ago · Sukhumvit"
font-caption-sm  12px Medium   "ACTIVE"  "PREMIUM"
font-caption-xs  11px Medium   "By continuing, you agree to our Terms"
```

### Line Length Rule

Maximum **65-75 characters per line** for body text (per UI/UX Pro Max guidelines). On mobile (375px width with 16px padding each side = 343px content), this is naturally enforced. On wider screens (scanner marketing page), constrain text containers to `max-width: 600px`.

### Typography Do's and Don'ts

**DO:**
- Use `font-body-lg` (17px) as the minimum for any body text on mobile (Apple HIG + reference image)
- Use the SemiBold weight for headings, Regular for body — never more than 2 weights per screen
- Set `line-height: 1.5` minimum for Thai script (diacritical marks need vertical space)
- Use tabular figures (`font-variant-numeric: tabular-nums`) for any numbers in tables or timestamps

**DON'T:**
- Go below 11px for any visible text (accessibility violation)
- Use more than 3 font sizes on a single screen (cognitive overload)
- Use ALL CAPS for Thai text (Thai script has no uppercase concept — it looks unnatural)
- Mix Thai and Latin fonts at different sizes in the same line (align baselines carefully)

---

## 5. Spacing & Layout System

### Spacing Scale (from Reference Image + Apple HIG)

The uploaded reference image documents specific spacing values used in professional UI. We adopt these as our standard:

```
SPACING TOKENS
──────────────────────────────────────────

spacing-2xs    4px     Micro gaps: icon-to-label inside buttons
spacing-xs     8px     Tight: between related inline elements
                       (ref image: 8px between input field and edge)
spacing-sm    12px     Compact: between list items in dense UI
spacing-md    16px     Standard: horizontal page padding, 
                       between form fields, vertical section gap
                       (ref image: 16px bottom padding)
spacing-lg    20px     Comfortable: between card content blocks
spacing-xl    24px     Spacious: between distinct content groups
spacing-2xl   32px     Section: between major page sections
spacing-3xl   40px     Large gap: above/below CTAs
spacing-4xl   48px     Section separator
spacing-5xl   56px     Input field height 
                       (ref image: 56px input height)
spacing-6xl   64px     Major breaks
spacing-7xl   80px     Content block height
                       (ref image: 80px content block area)
spacing-8xl   96px     Navigation/header area height
                       (ref image: 96px header zone)
```

### Touch Target Sizes (from Reference Image + Apple HIG)

| Element | Minimum Size | Recommended | Reference |
|---|---|---|---|
| Any tappable element | 44×44px | 48×48px | Apple HIG + ref image (44×44 annotated) |
| Primary CTA button | 44px height | 50-56px height | Full width on mobile |
| Icon button | 44×44px | 44×44px | Even if icon is 24px, tap area is 44px |
| List row | 44px height | 56-64px height | Comfortable tap + content |
| Tab bar item | 44×44px | 48×48px | Including icon + label |

### Page Layout — Mobile (375px baseline)

```
┌─────────────────────────────────┐
│         STATUS BAR (44px)       │  ← System, do not overlap
├─────────────────────────────────┤
│      NAVIGATION BAR (96px)      │  ← 96px total (ref image)
│  ← 16px │  Title    │ 16px →   │     Includes status bar
├─────────────────────────────────┤
│                                 │
│  ├── 16px padding ──┤          │  ← Standard horizontal padding
│                                 │     (ref image: 16px margins)
│  ┌─────────────────────────┐   │
│  │     CONTENT AREA        │   │
│  │                         │   │
│  │  Scroll region          │   │
│  │                         │   │
│  │  Section gap: 32px      │   │
│  │  Item gap: 12-16px      │   │
│  │  Card padding: 16px     │   │
│  │                         │   │
│  └─────────────────────────┘   │
│                                 │
├─────────────────────────────────┤
│  BOTTOM SAFE AREA (34px)        │  ← Home indicator
│  TAB BAR (49px + 34px = 83px)   │
└─────────────────────────────────┘
```

### Page Layout — Scanner Web Page (Mobile Browser)

```
┌─────────────────────────────────┐
│       BROWSER CHROME (~56px)     │  ← Not our control
├─────────────────────────────────┤
│                                 │
│  ├── 16px ──┤    ├── 16px ──┤  │
│                                 │
│  🚗  Vehicle Icon               │  80px block
│  "Contact this vehicle's owner"  │
│                                 │  32px gap
│  ── Reason Selector ──          │
│  [Wrong Parking] [Emergency]     │  Each: 56px height
│  [Lights On]     [Towing]        │  Gap: 12px
│  [Other]                         │
│                                 │  32px gap
│  ── Contact Options ──          │
│  [📞 Call Owner      ← 56px h ] │  Primary CTA
│  [💬 Send Message    ← 50px h ] │  Secondary
│  [🟢 LINE           ← 50px h ] │  Tertiary
│  [📱 WhatsApp       ← 50px h ] │  Tertiary
│                                 │  24px gap
│  ┌───────────────────────────┐  │
│  │ 🛡️ Your call is anonymous │  │  Trust badge: 16px padding
│  │ Owner won't see your #    │  │
│  └───────────────────────────┘  │
│                                 │
│  ═══════════════════════════════│  Divider
│                                 │
│  ┌───────────────────────────┐  │
│  │ Get YOUR QR tag            │  │  Marketing CTA
│  │ Protect your vehicle       │  │  80px total height
│  │ in 2 minutes               │  │
│  │ [Get My QR Tag →]         │  │
│  └───────────────────────────┘  │
│                                 │
│  🌐 TH | EN                     │  Language toggle
│                                 │
└─────────────────────────────────┘
```

### Responsive Breakpoints

| Token | Width | Target |
|---|---|---|
| `breakpoint-sm` | 375px | iPhone SE, older Androids (minimum supported) |
| `breakpoint-md` | 393px | iPhone 15 Pro, standard Android |
| `breakpoint-lg` | 430px | iPhone 15 Pro Max, large Android |
| `breakpoint-tablet` | 768px | Scanner page on tablet, building portal |
| `breakpoint-desktop` | 1024px | Building management portal |
| `breakpoint-wide` | 1280px | Marketing website |

### Grid System

```
Mobile (375-430px):     Single column, 16px horizontal padding
Tablet (768px+):        2 columns, 24px gap, 24px horizontal padding
Desktop (1024px+):      3-4 columns, 24px gap, max-width: 1200px, centered
```

---

## 6. Iconography

### Icon System

| Property | Value |
|---|---|
| Library | Lucide React (primary) + custom vehicle icons |
| Default size | 24×24px (rendered in 44×44px touch target) |
| Stroke width | 1.5px (Lucide default — matches our thin aesthetic) |
| Color | Inherits from parent text color (currentColor) |
| Format | SVG only — never PNG, never emoji |

### Icon Categories Needed

```
NAVIGATION (Lucide)
  home, bell, car, settings, user, menu, 
  arrow-left, chevron-right, x

ACTIONS (Lucide)
  phone, message-circle, scan, qr-code,
  plus, edit, trash-2, copy, share-2, 
  download, external-link

REASONS (Custom + Lucide)
  parking-circle (custom), alert-triangle, 
  lightbulb, truck, help-circle

STATUS (Lucide)
  check-circle, x-circle, clock, 
  shield, shield-check, eye-off, lock

VEHICLES (Custom SVG)
  car-front, motorcycle, pickup-truck, 
  van, scooter

THIRD-PARTY (Brand SVGs from Simple Icons)
  line-messenger, whatsapp, apple, google
```

### Iconography Rules

**DO:**
- Use Lucide icons for all standard UI actions
- Use `stroke-width: 1.5` consistently
- Wrap icons in 44×44px touch targets for interactive icons
- Use `color: currentColor` so icons adapt to text color and dark mode
- Create custom SVGs for vehicle types (maintain Lucide's visual style)

**DON'T:**
- Use emojis (🚗 📞 🟢) as functional UI icons — they render inconsistently across devices and violate professional UI standards
- Mix icon libraries (don't combine Lucide with Heroicons or Font Awesome)
- Use filled/solid icons for navigation — use outline/stroke consistently
- Size icons smaller than 20px in any context

---

## 7. Component Library

### 7.1 Buttons

#### Primary Button (CTA)

```
┌─────────────────────────────────┐
│         Call Owner               │  
└─────────────────────────────────┘
Height:          56px (spacing-5xl — ref image)
Width:           Full width (100% - 32px padding)
Background:      color-primary-default (#6C3AE0)
Text:            16-17px, SemiBold, #FFFFFF
Border radius:   14px (radius-lg)
Padding:         16px horizontal
Icon:            24px, left-aligned, 8px gap to text
States:
  Default:       bg #6C3AE0
  Pressed:       bg #4A1FB5 (color-primary-dark), scale(0.98)
  Disabled:      bg #CBD5E1, text #94A3B8
  Loading:       bg #6C3AE0, spinner replacing text
```

#### Secondary Button

```
Height:          50px
Background:      transparent
Border:          1.5px solid color-neutral-300
Text:            16px, Medium, color-neutral-900
Border radius:   12px
States:
  Default:       border #CBD5E1
  Pressed:       bg color-neutral-100, border #94A3B8
  Disabled:      border #E2E8F0, text #94A3B8
```

#### Tertiary Button (Text Link)

```
Height:          44px (minimum touch target)
Background:      transparent
Text:            15-16px, Medium, color-primary-default
Padding:         8px horizontal
States:
  Default:       text #6C3AE0
  Pressed:       text #4A1FB5, opacity 0.8
```

#### Brand Integration Buttons (LINE / WhatsApp)

```
LINE Button:
  Height:        50px
  Background:    #06C755 (LINE brand green)
  Text:          16px, SemiBold, #FFFFFF
  Icon:          LINE logo SVG, 24px, left
  Border radius: 12px

WhatsApp Button:
  Height:        50px
  Background:    #25D366 (WhatsApp brand green)
  Text:          16px, SemiBold, #FFFFFF
  Icon:          WhatsApp logo SVG, 24px, left
  Border radius: 12px

Note: These are the ONLY contexts where brand colors 
      are used. Never use LINE green or WhatsApp green 
      for any other purpose.
```

#### Button Hierarchy Rule

Every screen follows this visual hierarchy:

```
Primary   →  1 per screen (max). Filled, largest, bottom-positioned.
Secondary →  1-2 per screen. Outlined, medium emphasis.
Tertiary  →  Unlimited. Text only, low emphasis.
Brand     →  Only for LINE/WhatsApp actions. Self-colored.
```

### 7.2 Input Fields

Based on the uploaded reference image (56px height, 8px inner padding, rounded corners).

#### Standard Text Input

```
┌──────────────────────────────────┐
│  Label text                      │
│  ┌────────────────────────────┐  │
│  │ Placeholder text        🔍 │  │
│  └────────────────────────────┘  │
│  Helper text or error message    │
└──────────────────────────────────┘

Field Height:      56px (ref image measurement)
Border:            1.5px solid color-neutral-300
Border radius:     12px
Background:        color-neutral-white
Padding:           16px horizontal, centered vertical
Text:              17px Regular, color-neutral-900
Placeholder:       17px Regular, color-neutral-500
Label:             13px Medium, color-neutral-700 (above field, 8px gap)
Helper text:       13px Regular, color-neutral-500 (below field, 4px gap)
Error text:        13px Regular, color-error (below field, 4px gap)
Trailing icon:     24px, color-neutral-500

States:
  Default:         border color-neutral-300
  Focused:         border color-primary-default (2px), 
                   shadow 0 0 0 4px color-primary-light
  Error:           border color-error, error text visible
  Disabled:        bg color-neutral-100, text color-neutral-500
  Filled:          border color-neutral-300, label floats above
```

#### Phone Number Input (Thailand)

```
┌────────────────────────────────────┐
│  Phone Number                      │
│  ┌──────┬─────────────────────┐   │
│  │ +66 ▼│ 81-234-5678         │   │
│  └──────┴─────────────────────┘   │
│  We'll send you an OTP             │
└────────────────────────────────────┘

Country code area:   72px wide, bg color-neutral-100
Divider:            1px vertical, color-neutral-300
Input format:       Auto-format to XX-XXX-XXXX
Keyboard:           numeric (tel)
```

#### Search Input

```
Height:            44px (compact)
Border radius:     22px (pill shape)
Background:        color-neutral-100
Border:            none
Icon:              Search icon, 20px, left, color-neutral-500
Clear button:      X icon, right, appears when text entered
```

### 7.3 Cards

#### Scan Alert Card (Most Important Card in the App)

```
┌─────────────────────────────────────┐
│  ┌───┐                             │
│  │ 🅿 │  Wrong Parking       2m ago │  Icon: 40px circle bg
│  └───┘  Sukhumvit Soi 23           │
│                                     │
│  "Please move your car, I'm         │
│   blocked and need to leave"        │
│                                     │
│  ┌──────────┐  ┌──────────┐        │
│  │ 📞 Call   │  │ 💬 Reply │        │  44px height buttons
│  └──────────┘  └──────────┘        │
│                                     │
│  📍 View on Map                     │  Text link
└─────────────────────────────────────┘

Card padding:      16px
Background:        color-neutral-white
Border:            1px solid color-neutral-200
Border radius:     16px (radius-xl)
Shadow:            0 1px 3px rgba(0,0,0,0.08), 
                   0 1px 2px rgba(0,0,0,0.06)
Reason icon:       40×40px circle, semantic color background
                   (parking: info-bg, emergency: error-bg, etc.)
Time:              font-caption-lg, color-neutral-500, right-aligned
Message:           font-body-md, color-neutral-700, italic
Action buttons:    Side by side, 12px gap, secondary style
```

#### Vehicle Card (Dashboard)

```
┌─────────────────────────────────────┐
│  ┌────────┐                        │
│  │  Car   │  Honda City             │
│  │  Icon  │  กทม AB 1234           │
│  └────────┘  ● Active · 3 scans    │
│                           today     │
│                          ──→        │  Chevron right
└─────────────────────────────────────┘

Height:            80px content area (ref image)
Padding:           16px
Vehicle icon:      48×48px, custom SVG in neutral-100 circle
Badge "Active":    font-caption-sm, color-success, dot indicator
Chevron:           16px, color-neutral-500
```

#### Trust Badge Card (Scanner Page)

```
┌─────────────────────────────────────┐
│  🛡  Your call is anonymous          │
│     Owner won't see your number     │
└─────────────────────────────────────┘

Background:        color-primary-subtle (#F6F2FF)
Border:            1px solid color-primary-light
Border radius:     12px
Padding:           12px 16px
Icon:              Shield-check, 20px, color-primary-default
Text:              font-body-sm, color-neutral-900 (line 1)
                   font-caption-lg, color-neutral-700 (line 2)
```

### 7.4 Reason Selector (Scanner Page)

```
OPTION A: Grid Layout (Recommended for 5 items)

┌──────────────┐  ┌──────────────┐
│   🅿          │  │   ⚠️         │
│  Wrong        │  │  Emergency   │
│  Parking      │  │              │
└──────────────┘  └──────────────┘
┌──────────────┐  ┌──────────────┐
│   💡          │  │   🚛         │
│  Lights On /  │  │  About to    │
│  Window Open  │  │  be Towed    │
└──────────────┘  └──────────────┘
┌──────────────────────────────────┐
│   📋  Other Reason               │
└──────────────────────────────────┘

Each cell:
  Height:          80px
  Background:      color-neutral-white
  Border:          1.5px solid color-neutral-200
  Border radius:   14px
  Padding:         12px
  Icon:            32px, semantic color (custom SVG, not emoji)
  Label:           font-body-sm, SemiBold, color-neutral-900
  
Selected state:
  Border:          2px solid color-primary-default
  Background:      color-primary-subtle
  Icon color:      color-primary-default
```

### 7.5 Bottom Sheet

```
┌─────────────────────────────────────┐
│                                     │
│          ── Drag Handle ──          │  4×36px, color-neutral-300
│                                     │  12px from top
│  Sheet Title                        │  font-heading-lg
│  Description or content here        │  font-body-md
│                                     │
│  [ Content / Form / Actions ]       │
│                                     │
│  [Primary Action Button]            │  Sticky to bottom
│                                     │
│  ────── Safe Area (34px) ──────     │
└─────────────────────────────────────┘

Background:        color-neutral-white
Border radius:     24px (top-left, top-right only)
Shadow:            0 -4px 24px rgba(0,0,0,0.12)
Drag handle:       4px height, 36px width, centered, 
                   color-neutral-300, radius-full
Detents:           50% (medium), 90% (large)
Backdrop:          rgba(0,0,0,0.4) overlay on content behind
```

### 7.6 Notification Card (LINE Flex Message)

```
LINE Flex Message Layout:

┌─────────────────────────────────────┐
│  🚗  Your vehicle was scanned!       │
│                                     │
│  Reason:     🅿 Wrong Parking        │
│  Time:       14:32 · Feb 28, 2026   │
│  Location:   Sukhumvit Soi 23       │
│                                     │
│  Message:                           │
│  "Please move your car, I'm         │
│   blocked"                          │
│                                     │
│  ┌──────┐ ┌──────┐ ┌──────┐       │
│  │ Call │ │Reply │ │ Map  │        │
│  └──────┘ └──────┘ └──────┘       │
└─────────────────────────────────────┘

Implementation: LINE Flex Message JSON
Max width:      Controlled by LINE (typically ~300px)
Colors:         Use our brand purple as accent
Buttons:        LINE's button component, action URLs
```

### 7.7 Badge / Tag

```
Status Badge:
  Height:        22px
  Padding:       4px 8px horizontal
  Border radius: 11px (pill)
  Text:          font-caption-sm, SemiBold
  
  Variants:
    Active    → bg color-success-bg, text color-success
    Inactive  → bg color-neutral-100, text color-neutral-500
    Premium   → bg color-primary-light, text color-primary-default
    Emergency → bg color-error-bg, text color-error
```

### 7.8 Toast / Snackbar

```
┌─────────────────────────────────────┐
│  ✓  Message sent to vehicle owner   │
└─────────────────────────────────────┘

Position:        Bottom, 16px from bottom safe area, centered
Height:          44-56px (auto based on text)
Background:      color-neutral-900 (dark on light mode)
Text:            font-body-sm, #FFFFFF
Border radius:   12px
Padding:         12px 16px
Icon:            20px, left
Duration:        3 seconds, auto-dismiss
Animation:       Slide up 200ms ease-out, slide down on dismiss
Shadow:          0 4px 12px rgba(0,0,0,0.15)
```

---

## 8. Scanner Web Page Guidelines

The scanner page is the single most critical surface. It has unique constraints because it must work for ANY person with ANY phone without ANY prior knowledge.

### Performance Targets

| Metric | Target | Why |
|---|---|---|
| First Contentful Paint (FCP) | < 800ms | Thai 4G average speed. User is impatient (blocked car). |
| Time to Interactive (TTI) | < 1.5s | Reason buttons must be tappable immediately |
| Total page weight | < 200KB | Include everything: HTML, CSS, JS, icons |
| Largest Contentful Paint (LCP) | < 1.0s | Main heading + reason buttons |

### Layout Rules

- **No horizontal scroll** — ever, on any device from 320px upward
- **No modals or popups** — everything flows in a single scroll
- **No login required** — scanner is always anonymous
- **Language toggle visible** — TH/EN in top-right corner, persistent
- **Marketing CTA below fold** — never before the contact options

### Visual Hierarchy (top to bottom)

```
1. Vehicle confirmation      → "Contact this vehicle's owner"
2. Reason selection          → 5 choices, grid layout
3. Contact options           → Call (primary CTA), Message, LINE, WhatsApp
4. Trust badge               → "Anonymous. Owner won't see your number."
5. Marketing conversion      → "Get YOUR QR tag in 2 minutes"
6. Language toggle            → TH | EN
```

### Cognitive Load Management

**Hick's Law applied**: The scanner makes exactly 2 decisions:
1. Select reason (5 options — within Miller's 7±2)
2. Select contact method (4 options — pre-sorted by effectiveness)

**Progressive Disclosure**: Contact options only appear AFTER reason is selected. This prevents the scanner from feeling overwhelmed and ensures we capture the reason data.

---

## 9. Vehicle Owner App Guidelines

### Navigation Structure (Bottom Tab Bar)

```
[🏠 Home]  [🔔 Alerts]  [🚗 Vehicles]  [⚙ Settings]

4 tabs (within Apple's 5-tab maximum)
Active tab:    color-primary-default icon + label
Inactive tab:  color-neutral-500 icon + label
Badge:         Red dot on Alerts tab for new scans
Tab bar:       Background blur (iOS) / white with top border (Android)
Height:        49px + safe area
```

### Screen Layout Patterns

#### Pattern A: Dashboard (Home)

```
[Nav bar: Title left, profile avatar right]
[Summary card: "3 scans today · All tags active"]
[Recent Scans section: horizontal scroll cards]
[My Vehicles section: vertical list]
[Quick Actions: "Order Tags" | "Share QR"]
```

#### Pattern B: Detail View (Scan Detail)

```
[Nav bar: ← Back, "Scan Detail"]
[Map: 200px height, showing scan location]
[Scan info card: reason, time, message, location]
[Action buttons: Call Back | Reply]
[Chat thread: if messages exchanged]
```

#### Pattern C: Form (Add Vehicle)

```
[Nav bar: ← Cancel, "Add Vehicle", Save]
[Vehicle type selector: segmented control]
[License plate input]
[Nickname input]
[Photo upload (optional)]
[Sticky bottom: Save button]
```

#### Pattern D: Settings (List)

```
[Nav bar: "Settings"]
[Grouped list: insetGrouped style]
  Section: Notifications
    LINE Notifications    [toggle]
    WhatsApp              [toggle]
    Push Notifications    [toggle]
    Quiet Hours           [chevron →]
  Section: Privacy
    Allow Calls           [toggle]
    Allow Messages        [toggle]
    Auto-respond Message  [chevron →]
  Section: Account
    Language              TH [chevron →]
    Export My Data        [chevron →]
    Delete Account        [chevron →, red text]
```

---

## 10. Navigation Patterns

### Bottom Tab Navigation (Owner App)

| Tab | Icon (Lucide) | Label TH | Label EN | Badge |
|---|---|---|---|---|
| Home | `home` | หน้าหลัก | Home | — |
| Alerts | `bell` | แจ้งเตือน | Alerts | Red dot for unread |
| Vehicles | `car` | รถของฉัน | My Cars | — |
| Settings | `settings` | ตั้งค่า | Settings | — |

### Navigation Depth Rules

```
Tab → Screen → Detail → Sub-detail (MAX 3 levels deep)

Example:
Vehicles → Honda City → Scan History → Scan Detail

Never deeper than 3 levels from a tab root.
Back navigation always available via:
  - ← Back button (top-left)
  - iOS swipe-from-left-edge gesture
  - Android back button
```

### Sheet Navigation (for quick tasks)

Use bottom sheets instead of new screens for:
- Reason selector on scanner page
- Quick reply to a scan
- Tag activation (scan to link)
- Language selection

---

## 11. Interaction & Motion

### Animation Tokens

| Token | Duration | Easing | Usage |
|---|---|---|---|
| `motion-instant` | 100ms | `ease-out` | Toggles, state changes |
| `motion-fast` | 150ms | `ease-out` | Button press, hover feedback |
| `motion-normal` | 200ms | `ease-in-out` | Page transitions, card expand |
| `motion-slow` | 300ms | `ease-in-out` | Sheet open/close, modals |
| `motion-gentle` | 400ms | `cubic-bezier(0.4, 0, 0.2, 1)` | Skeleton loading, entrance animations |

### Micro-Interactions

| Interaction | Animation | Duration |
|---|---|---|
| Button press | Scale to 0.97, bg darken | 100ms |
| Button release | Scale to 1.0, bg restore | 150ms |
| Reason card select | Border change + bg tint + checkmark | 200ms |
| New scan notification | Slide in from top + haptic | 300ms |
| Tab switch | Cross-fade content | 200ms |
| Pull to refresh | Spring animation on release | 400ms |
| Call connecting | Pulsing ring animation | Loop until connected |
| Toast appear | Slide up from bottom | 200ms ease-out |
| Toast dismiss | Slide down + fade | 150ms ease-in |

### Performance Rules

- **Always use `transform` and `opacity`** for animations — never animate `width`, `height`, `top`, `left` (causes layout thrash)
- **Respect `prefers-reduced-motion`**: disable all non-essential animations
- **No animation > 400ms** except loading spinners
- **No bounce/overshoot** on primary actions (feels unserious for a safety/utility app)

### Haptic Feedback (iOS)

| Action | Haptic Type |
|---|---|
| Button tap | `impact(style: .light)` |
| Reason selected | `impact(style: .medium)` |
| Call connected | `notification(type: .success)` |
| Error occurred | `notification(type: .error)` |
| Tag activated | `notification(type: .success)` |
| Pull to refresh | `impact(style: .light)` at threshold |

---

## 12. Accessibility (WCAG + Thai)

### Non-Negotiable Requirements

| Requirement | Implementation | Standard |
|---|---|---|
| Color contrast | All text ≥ 4.5:1 ratio | WCAG 2.1 AA |
| Touch targets | All interactive elements ≥ 44×44px | Apple HIG |
| Focus indicators | 2px solid focus ring, color-primary-default | WCAG 2.1 AA |
| Screen reader labels | ARIA labels on all interactive elements | VoiceOver + TalkBack |
| Dynamic Type | Support iOS Dynamic Type up to xxxLarge | Apple HIG |
| Reduced motion | Check `prefers-reduced-motion`, disable non-essential animation | WCAG 2.1 AA |
| Semantic HTML | Correct heading hierarchy (h1 → h2 → h3), landmark regions | Web only |
| Form labels | Every input has a visible `<label>` | WCAG 2.1 AA |
| Error messages | Inline, specific, near the field, not color-only | Nielsen #9 |
| Keyboard navigation | Tab order matches visual order | Web only |

### Thai-Specific Accessibility

- **Thai screen readers**: Test with VoiceOver Thai language pack and TalkBack Thai
- **Thai line breaking**: Use CSS `word-break: keep-all` to prevent breaking Thai words mid-syllable
- **Vowel marks**: Ensure sufficient `line-height` (min 1.5) so Thai diacritical marks above/below consonants don't overlap
- **Font size**: Never below 16px for Thai body text (Thai characters are visually denser than Latin)

### Accessible Color Pairs (Pre-Verified)

| Foreground | Background | Ratio | Pass |
|---|---|---|---|
| `#0F172A` on `#FFFFFF` | neutral-900 on white | 15.4:1 | AAA |
| `#334155` on `#FFFFFF` | neutral-700 on white | 8.6:1 | AAA |
| `#6C3AE0` on `#FFFFFF` | primary on white | 5.2:1 | AA |
| `#FFFFFF` on `#6C3AE0` | white on primary | 5.2:1 | AA |
| `#FFFFFF` on `#06C755` | white on LINE green | 3.1:1 | AA Large |
| `#FFFFFF` on `#DC2626` | white on error | 4.6:1 | AA |

---

## 13. Dark Mode

### Implementation Strategy

Support dark mode from Day 1. Use the semantic color tokens defined in Section 3 — every token has both light and dark values.

### Key Dark Mode Rules

| Element | Light Mode | Dark Mode |
|---|---|---|
| Page background | `#F8FAFC` (neutral-50) | `#0F172A` (neutral-50 dark) |
| Card background | `#FFFFFF` | `#1A1A2E` |
| Card border | `#E2E8F0` | `#334155` |
| Primary text | `#0F172A` | `#F8FAFC` |
| Secondary text | `#334155` | `#CBD5E1` |
| Primary button | `#6C3AE0` | `#8B6CEF` (slightly lighter) |
| Input border | `#CBD5E1` | `#475569` |
| Input background | `#FFFFFF` | `#1E293B` |
| Dividers | `#E2E8F0` | `#334155` |
| Shadows | `rgba(0,0,0,0.08)` | `rgba(0,0,0,0.3)` |

### Dark Mode Mistakes to Avoid

- **Never use pure black `#000000`** as background — use `#0F172A` for depth
- **Never use full white `#FFFFFF`** for text — use `#F8FAFC` to reduce eye strain
- **Increase shadow opacity** in dark mode (elements need more elevation cues)
- **Don't invert the primary color** — just lighten it slightly for readability
- **Test brand buttons** (LINE, WhatsApp) on dark backgrounds for sufficient contrast

---

## 14. Thai Language Typography

### Thai Script Characteristics

Thai script has unique properties that affect UI design:

1. **No spaces between words** — Thai uses spaces only between sentences/clauses. Word boundaries are determined by dictionary-based algorithms. This means line-wrapping must be Thai-aware.

2. **Vertical stacking** — Thai has vowels and tone marks that appear above, below, and around consonants, requiring extra vertical space.

3. **No uppercase/lowercase** — There is only one case, so don't use `text-transform: uppercase` or `text-transform: capitalize` on Thai text.

4. **Longer than English** — Thai translations are typically 30-50% longer than English equivalents. All UI containers must accommodate this.

### Thai Typography Rules

| Rule | Implementation |
|---|---|
| Line height | Minimum `1.5` for Thai (vs 1.4 for Latin-only). Recommended: `1.6` |
| Word breaking | Use `word-break: keep-all` + Thai line-breaking library (Intl.Segmenter or ICU) |
| Font size | Minimum 16px for Thai body text (Thai glyphs need more pixels for clarity) |
| Mixed Thai/Latin | Use `Noto Sans Thai` for Thai + `Inter` for Latin. Both have matching x-heights. |
| Numbers | Use Arabic numerals (0-9) — Thai numerals (๐-๙) are understood but less common in digital UI |
| Honorifics | Use คุณ (Khun) for second-person reference. Use ค่ะ/ครับ polite particles in system messages |
| Date format | DD/MM/YYYY (Thai convention). Optional: Buddhist Era year (พ.ศ. 2569 = 2026 CE) |
| Time format | HH:MM (24-hour is common, but offer 12-hour AM/PM option) |
| Currency | ฿ symbol before number, no space: ฿149, ฿1,499 |

### String Length Testing

Always test Thai translations at 1.5× English length:

| English | Thai | Length Increase |
|---|---|---|
| "Call Owner" (10 chars) | "โทรหาเจ้าของ" (13 chars) | +30% |
| "Wrong Parking" (13 chars) | "จอดรถขวางทางผิดที่" (18 chars) | +38% |
| "Get Your QR Tag" (15 chars) | "รับ QR Tag สำหรับรถคุณ" (22 chars) | +47% |
| "Your vehicle was scanned" (24) | "มีคนสแกน QR ที่รถของคุณ" (24) | 0% |

**Design for the longest string.** If a button breaks at 1.5× English length, the container is too small.

---

## 15. UX Heuristics Checklist

Apply for every screen before handoff. Reference: Nielsen's 10 Usability Heuristics.

| # | Heuristic | Check | Applied How |
|---|---|---|---|
| 1 | **Visibility of system status** | Is the user always aware of what's happening? | Scan status indicator, call connecting animation, message sent confirmation, tag activation progress |
| 2 | **Match between system and real world** | Does the language match how Thai users think about parking? | Thai-first copy, familiar terms (จอดรถขวาง not "vehicle obstruction"), reason icons match real situations |
| 3 | **User control and freedom** | Can users undo or escape any action? | Cancel call, unsend message within 5s, back button on every screen, disable tag anytime |
| 4 | **Consistency and standards** | Does the app follow Thai mobile conventions? | Bottom tab nav (like LINE, Grab, SCB Easy), familiar patterns, platform-native components |
| 5 | **Error prevention** | Do we prevent errors before they happen? | Confirm before tag deactivation, validate phone number format, prevent duplicate tag activation |
| 6 | **Recognition rather than recall** | Do we show information instead of asking users to remember? | Scan history with full context, vehicle thumbnails, recent contacts list, pre-filled LINE messages |
| 7 | **Flexibility and efficiency** | Do we support both novice and power users? | Quick actions on dashboard, LINE MINI App shortcut, 1-tap callback from notification |
| 8 | **Aesthetic and minimalist design** | Is every element necessary? | Single purpose per screen, no decorative elements that don't serve function, clean whitespace |
| 9 | **Help users recognize and recover from errors** | Are error messages helpful? | Specific messages: "This tag is already linked to another vehicle" not "Error 409", inline field errors |
| 10 | **Help and documentation** | Can users find help? | In-app help center, FAQ, onboarding tooltips, "How it works" section on scanner page |

---

## 16. Anti-Patterns to Avoid

Based on UX Designer skill + UI/UX Pro Max pre-delivery checklist.

| Anti-Pattern | Risk in Our App | Prevention |
|---|---|---|
| **Mystery meat navigation** | Scanner page buttons without labels | Always pair icons WITH text labels. Never icon-only for primary actions. |
| **Modal overload** | Showing login/signup as a modal when scanner wants to call | Scanner flow is 100% modal-free. Owner app uses bottom sheets for quick tasks, full screens for complex flows. |
| **Infinite scroll without orientation** | Scan history with no way to find a specific scan | Add date headers, search/filter, "jump to top" button after 20+ items. |
| **Dark patterns** | Tricking users into premium or hiding privacy controls | Transparent pricing, clear toggle labels, easy account deletion, no confirmshaming. |
| **Form fatigue** | Asking for too much during registration | MVP registration: LINE Login (1 tap) → Vehicle type (1 tap) → Done. License plate, photo, documents all optional. |
| **Zombie toggles** | Notification toggles that don't clearly show what will happen | Each toggle has a descriptive subtitle: "Receive LINE messages when someone scans your tag" |
| **Feature soup** | Cramming dashboard with every feature | Home screen: summary card + recent scans + vehicles. Everything else behind a tap. |
| **Emoji as icons** | Using 🚗 📞 🔔 in production UI | All icons are Lucide SVGs. Emojis are only used in informal copy (LINE messages, marketing). |
| **Inconsistent interaction** | Call button works differently on scanner page vs. app | Standardize: every "Call" action goes through the same VoIP flow with the same UI. |
| **Layout shift on load** | Scanner page jumping as images load | Reserve exact dimensions for all async content. Use skeleton screens. |
| **No empty states** | Blank screen when user has no scans | Design empty states: "No scans yet — your tag is active and ready. When someone scans it, you'll see it here." |
| **Color-only indicators** | Red/green for active/inactive tags | Always pair color with icon + text: "● Active" or "○ Inactive" |

---

## 17. Pre-Delivery QA Checklist

Run through this checklist before marking any screen as "Ready for Development."

### Visual Quality
- [ ] No emojis used as functional UI icons (SVG only)
- [ ] All icons from Lucide React, consistent 24px / 1.5px stroke
- [ ] Brand logos (LINE, WhatsApp) are official SVGs from Simple Icons
- [ ] Hover/press states don't cause layout shift (use `transform`, not `width`)
- [ ] Colors use only defined tokens (no hex codes outside the system)
- [ ] Typography uses only defined scale (no font sizes outside the system)
- [ ] Spacing uses only defined tokens (no arbitrary px values)

### Thai Language
- [ ] All strings tested at 1.5× English length
- [ ] Thai text renders correctly with diacritical marks (สระ, วรรณยุกต์)
- [ ] No `text-transform: uppercase` applied to Thai strings
- [ ] Line height ≥ 1.5 for Thai body text
- [ ] Proper polite particles (ค่ะ/ครับ) in system messages
- [ ] Numbers in Arabic numerals (not Thai numerals) for UI

### Interaction
- [ ] All tappable elements ≥ 44×44px touch target
- [ ] All interactive elements have `cursor: pointer` (web)
- [ ] Press states provide immediate visual feedback (< 100ms)
- [ ] Transitions are smooth, 150-300ms, using ease-out
- [ ] Focus states visible for keyboard navigation (web)
- [ ] Loading states designed for every async operation

### Light/Dark Mode
- [ ] Primary text contrast ≥ 4.5:1 in both modes
- [ ] Cards visible and distinguished from background in both modes
- [ ] Input fields clearly visible and bordered in both modes
- [ ] Brand buttons (LINE, WhatsApp) contrast-safe in both modes
- [ ] Shadows adjusted (higher opacity in dark mode)

### Layout
- [ ] Content fits viewport at 375px width (no horizontal scroll)
- [ ] Safe areas respected (no content behind status bar, nav bar, home indicator)
- [ ] Bottom CTA buttons remain above keyboard when keyboard is visible
- [ ] Tested at 375px, 393px, 430px (iPhone SE through Pro Max)
- [ ] Scanner web page tested at 320px (oldest supported)

### Accessibility
- [ ] All images have descriptive alt text
- [ ] All form inputs have visible labels
- [ ] Color is not the only indicator of state (always icon + text)
- [ ] Screen reader announcement order matches visual hierarchy
- [ ] `prefers-reduced-motion` disables non-essential animation
- [ ] Error messages are inline, specific, and near the problem

### Performance (Scanner Page Only)
- [ ] Total page weight < 200KB
- [ ] FCP < 800ms on simulated Thai 4G
- [ ] No external font requests blocking render
- [ ] All images use WebP with fallback
- [ ] Critical CSS inlined, non-critical deferred

---

## 18. Screen Inventory & Wireframe Specs

### Complete Screen List

#### Scanner Web Experience (7 screens)

| # | Screen | Type | Priority |
|---|---|---|---|
| S1 | Scanner Landing Page | Web page | P0 |
| S2 | Reason Selected → Contact Options | Web page (state change) | P0 |
| S3 | In-Browser Chat with Owner | Web page | P0 |
| S4 | Calling Owner (WebRTC in browser) | Web page | P0 |
| S5 | "Get Your QR" Marketing Page | Web page | P0 |
| S6 | Tag Purchase Flow (guest checkout) | Web page | P1 |
| S7 | Error: Tag Not Found / Deactivated | Web page | P0 |

#### Vehicle Owner App (22 screens)

| # | Screen | Type | Priority |
|---|---|---|---|
| A1 | Splash / Loading | App | P0 |
| A2 | Onboarding (3 slides) | App | P1 |
| A3 | Sign Up (LINE Login / Phone) | App | P0 |
| A4 | OTP Verification | App | P0 |
| A5 | Add First Vehicle | App | P0 |
| A6 | Choose/Generate QR Tag | App | P0 |
| A7 | Notification Setup (LINE connect) | App | P0 |
| A8 | Dashboard / Home | App | P0 |
| A9 | Scan Alert (Push → Full Screen) | App | P0 |
| A10 | Scan History (Timeline) | App | P0 |
| A11 | Scan Detail | App | P0 |
| A12 | In-App Chat (with scanner) | App | P0 |
| A13 | VoIP Call Screen | App | P0 |
| A14 | Vehicle Detail | App | P0 |
| A15 | Vehicle Edit | App | P0 |
| A16 | Tag Management | App | P0 |
| A17 | Activate Tag (Scan QR) | App | P0 |
| A18 | Order Physical Tags | App | P1 |
| A19 | Notification Settings | App | P0 |
| A20 | Privacy Settings | App | P0 |
| A21 | Account Settings | App | P0 |
| A22 | Digital QR Viewer / Share | App | P0 |

#### Building Management Portal (6 screens)

| # | Screen | Type | Priority |
|---|---|---|---|
| B1 | Building Dashboard | Web app | P2 |
| B2 | Vehicle Registry | Web app | P2 |
| B3 | Entry/Exit Logs | Web app | P2 |
| B4 | Guard Scan App | Mobile web | P2 |
| B5 | Resident Management | Web app | P2 |
| B6 | Analytics Dashboard | Web app | P2 |

### Wireframe Specifications per Screen

#### S1: Scanner Landing Page — Wireframe Spec

```
VIEWPORT: 375 × 812px (iPhone baseline)
HEADER ZONE: 0-96px (status bar + minimal branding)
  - 16px top padding
  - App logo: 32px height, centered
  - Language toggle: TH|EN, top-right, 44×44px tap area
  
CONTENT ZONE: 96px-680px
  - 32px top margin from header
  - Vehicle icon: 64×64px, centered, neutral-100 circle
  - Heading: font-display (34px Bold)
    "ติดต่อเจ้าของรถ"
    "Contact vehicle owner"
    Centered, max-width 300px
  - 24px gap
  - Subheading: font-body-md (16px Regular)
    "เลือกเหตุผลที่คุณติดต่อ"
    Centered, color-neutral-700
  - 24px gap
  - Reason grid: 2 columns, 12px gap
    Each cell: (375-32-12)/2 = 165.5px wide × 80px tall
    5 items (2+2+1)
  - 32px gap
  - Contact options (appear after reason selected):
    Primary CTA: full width, 56px height
    Secondary buttons: full width, 50px height, 12px gaps
  - 24px gap
  - Trust badge card: full width, auto height
  
MARKETING ZONE: 680px+
  - 1px divider, color-neutral-200
  - 24px gap
  - Marketing card: full width, 80px min height
    "Get YOUR QR tag" heading
    "Protect your vehicle in 2 minutes" body
    CTA button inside
  - 32px bottom padding
```

#### A8: Dashboard / Home — Wireframe Spec

```
VIEWPORT: 375 × 812px
TAB BAR: 49px + 34px safe area = 83px (bottom)
NAV BAR: 96px (top, includes status bar)
  - Title: "Home" / "หน้าหลัก", font-heading-xl, left-aligned
  - Right: Profile avatar, 32px circle, tap → A21

SCROLLABLE CONTENT: 96px to (812-83)px = 633px visible

SECTION 1: Summary Card (16px from top)
  - Full width card, 16px margin horizontal
  - Height: auto (~80px)
  - Content: "3 scans today · All tags active"
  - Icon: Activity icon, color-primary

SECTION 2: Recent Scans (32px gap from section 1)
  - Section header: "Recent Scans" + "See All →"
  - Horizontal scroll: Scan alert cards, 280px wide, 12px gap
  - Each card: condensed scan alert (reason, time, truncated message)
  - Min 1 card visible, peek of 2nd card at right edge

SECTION 3: My Vehicles (32px gap)
  - Section header: "My Vehicles" + "Add +"
  - Vertical list: Vehicle cards, 80px height, 12px gap
  - Max 3 visible, "See All" if more

SECTION 4: Quick Actions (32px gap)
  - Horizontal row: 2 action buttons, equal width, 12px gap
  - "Order Tags" | "Share QR"
  - Each: 56px height, secondary button style, icon + label
  
BOTTOM: 32px padding before tab bar
```

---

## Appendix A: Design Token Export Formats

### CSS Custom Properties

```css
:root {
  /* Colors */
  --color-primary: #6C3AE0;
  --color-primary-light: #EDE5FB;
  --color-primary-dark: #4A1FB5;
  --color-primary-subtle: #F6F2FF;
  
  --color-neutral-900: #0F172A;
  --color-neutral-700: #334155;
  --color-neutral-500: #64748B;
  --color-neutral-300: #CBD5E1;
  --color-neutral-200: #E2E8F0;
  --color-neutral-100: #F1F5F9;
  --color-neutral-50: #F8FAFC;
  --color-white: #FFFFFF;
  
  --color-success: #16A34A;
  --color-warning: #D97706;
  --color-error: #DC2626;
  --color-info: #2563EB;
  
  --color-line-green: #06C755;
  --color-whatsapp-green: #25D366;
  
  /* Typography */
  --font-primary: -apple-system, BlinkMacSystemFont, 'Inter', 
                  'Noto Sans Thai', system-ui, sans-serif;
  
  --font-size-display: 34px;
  --font-size-heading-xl: 28px;
  --font-size-heading-lg: 22px;
  --font-size-heading-md: 20px;
  --font-size-heading-sm: 17px;
  --font-size-body-lg: 17px;
  --font-size-body-md: 16px;
  --font-size-body-sm: 15px;
  --font-size-caption-lg: 13px;
  --font-size-caption-sm: 12px;
  --font-size-caption-xs: 11px;
  
  /* Spacing */
  --spacing-2xs: 4px;
  --spacing-xs: 8px;
  --spacing-sm: 12px;
  --spacing-md: 16px;
  --spacing-lg: 20px;
  --spacing-xl: 24px;
  --spacing-2xl: 32px;
  --spacing-3xl: 40px;
  --spacing-4xl: 48px;
  --spacing-5xl: 56px;
  --spacing-6xl: 64px;
  --spacing-7xl: 80px;
  --spacing-8xl: 96px;
  
  /* Radius */
  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 14px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
  --shadow-md: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06);
  --shadow-lg: 0 4px 12px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.06);
  --shadow-xl: 0 8px 24px rgba(0,0,0,0.12);
  
  /* Motion */
  --motion-instant: 100ms;
  --motion-fast: 150ms;
  --motion-normal: 200ms;
  --motion-slow: 300ms;
  --motion-gentle: 400ms;
  --motion-ease-out: cubic-bezier(0.0, 0.0, 0.2, 1);
  --motion-ease-in-out: cubic-bezier(0.4, 0.0, 0.2, 1);
  
  /* Z-Index Scale */
  --z-base: 0;
  --z-dropdown: 10;
  --z-sticky: 20;
  --z-overlay: 30;
  --z-modal: 40;
  --z-toast: 50;
}
```

### Tailwind Config Extension

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C3AE0',
          light: '#EDE5FB',
          dark: '#4A1FB5',
          subtle: '#F6F2FF',
        },
        success: '#16A34A',
        warning: '#D97706',
        error: '#DC2626',
        info: '#2563EB',
        line: '#06C755',
        whatsapp: '#25D366',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Thai', ...defaultTheme.fontFamily.sans],
      },
      fontSize: {
        'display': ['34px', { lineHeight: '40px', fontWeight: '700' }],
        'heading-xl': ['28px', { lineHeight: '34px', fontWeight: '700' }],
        'heading-lg': ['22px', { lineHeight: '28px', fontWeight: '600' }],
        'heading-md': ['20px', { lineHeight: '26px', fontWeight: '600' }],
        'heading-sm': ['17px', { lineHeight: '22px', fontWeight: '600' }],
        'body-lg': ['17px', { lineHeight: '24px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '22px', fontWeight: '400' }],
        'body-sm': ['15px', { lineHeight: '20px', fontWeight: '400' }],
        'caption-lg': ['13px', { lineHeight: '18px', fontWeight: '400' }],
        'caption-sm': ['12px', { lineHeight: '16px', fontWeight: '500' }],
        'caption-xs': ['11px', { lineHeight: '14px', fontWeight: '500' }],
      },
      spacing: {
        '5xl': '56px',
        '7xl': '80px',
        '8xl': '96px',
      },
      borderRadius: {
        'lg': '14px',
        'xl': '16px',
        '2xl': '24px',
      },
    },
  },
}
```

---

## Appendix B: Figma Handoff Notes

### Layer Naming Convention

```
Screen / Section / Component / State

Examples:
Scanner / Header / Logo / Default
Scanner / ReasonGrid / Card-Parking / Selected
App-Home / RecentScans / ScanCard / Default
App-Home / TabBar / Tab-Home / Active
```

### Component Variants to Design

Each component needs these states in Figma:

| Component | Required States |
|---|---|
| Button (Primary) | Default, Pressed, Disabled, Loading |
| Button (Secondary) | Default, Pressed, Disabled |
| Input Field | Default, Focused, Filled, Error, Disabled |
| Reason Card | Default, Selected |
| Scan Alert Card | New (unread), Read, With message, Without message |
| Vehicle Card | Active, Inactive |
| Toggle | On, Off |
| Tab Bar Item | Active, Inactive, With badge |
| Toast | Success, Error, Info |
| Badge | Active, Inactive, Premium, Emergency |

### Auto Layout Rules (Figma)

- All components use Auto Layout
- Spacing values from design tokens only
- Padding values from design tokens only
- Min width for buttons: 120px
- Min height for buttons: 44px (touch target)
- Text resizing: "Hug contents" for labels, "Fill container" for body text in cards

---

*End of UI Guidelines v1.0*

*This document is the single source of truth for all design decisions. No magic numbers. No ad-hoc colors. No unapproved typography. Every pixel references a token defined here.*
