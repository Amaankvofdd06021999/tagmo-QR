# Product Requirements Document (PRD)

## QR Vehicle Contact App — Thailand Market

**Version:** 1.0  
**Date:** February 27, 2026  
**Author:** Amaan (Product Design Manager)  
**Status:** Draft — Awaiting UI/UX Phase  

---

## Table of Contents

1. [Product Vision & Problem Statement](#1-product-vision--problem-statement)
2. [Market Context — Thailand](#2-market-context--thailand)
3. [Go-To-Market Strategy](#3-go-to-market-strategy)
4. [User Personas](#4-user-personas)
5. [Product Architecture Overview](#5-product-architecture-overview)
6. [Feature Specifications](#6-feature-specifications)
   - 6.1 Scanner Web Experience (No App Required)
   - 6.2 Vehicle Owner Mobile App
   - 6.3 LINE Integration
   - 6.4 WhatsApp Integration
   - 6.5 VoIP / WebRTC Calling System
   - 6.6 QR Tag Management
   - 6.7 Building/Society Management Portal
7. [User Flows](#7-user-flows)
8. [Technical Architecture](#8-technical-architecture)
9. [Data Model](#9-data-model)
10. [API Specification](#10-api-specification)
11. [Localization & Language](#11-localization--language)
12. [Privacy & Legal (PDPA Compliance)](#12-privacy--legal-pdpa-compliance)
13. [Revenue Model — Thailand](#13-revenue-model--thailand)
14. [Marketing Strategy — Thailand Launch](#14-marketing-strategy--thailand-launch)
15. [Success Metrics & KPIs](#15-success-metrics--kpis)
16. [Release Plan & Milestones](#16-release-plan--milestones)
17. [Risk Register](#17-risk-register)
18. [Open Questions & Decisions Needed](#18-open-questions--decisions-needed)

---

## 1. Product Vision & Problem Statement

### Vision

> **Make every parked vehicle in Thailand instantly contactable — without sharing anyone's personal information.**

### Problem Statement

Thailand has **~43 million registered vehicles** (21M cars + 22.6M motorbikes as of 2024) operating in cities with severe parking shortages. Bangkok's population density exceeds 5,000 people per sq km, and the country has **never had a comprehensive parking policy**.

The result is a deeply ingrained culture of double-parking, triple-parking, and blocking other vehicles. Current "solutions" are primitive:

| Current Behavior | Problem |
|---|---|
| Leave car in neutral, handbrake off | Others must physically push your car — causes damage, anger |
| Leave phone number on paper on dashboard | Privacy risk, paper blows away, fades in sun |
| Honk repeatedly until owner comes | Noise pollution, doesn't work if owner is far away |
| Call security guard at building | Guard may not know whose car it is |
| Write angry note on windshield | Doesn't solve the immediate problem |
| Do nothing, wait and rage | Wastes 15-60+ minutes of your day |

**Our app solves this** by giving every vehicle a QR code sticker. Anyone can scan it with their phone camera (no app needed) and instantly contact the vehicle owner through privacy-protected calls, LINE messages, WhatsApp, or SMS — all without ever knowing the owner's phone number.

### Why Thailand First

1. **Cultural product-market fit**: Double-parking is not just common — it is *the norm*. Thai media literally advises leaving your phone number on the dashboard. We digitize this behavior.
2. **Zero competition**: No QR vehicle contact app exists in Thailand.
3. **Massive addressable market**: 43M+ vehicles, 54M smartphone users.
4. **LINE dominance**: LINE has 54M+ Monthly Active Users in Thailand (~75% of the population). It IS the communication layer. Our LINE integration gives us instant distribution.
5. **QR culture**: Thailand ranks in the top 5 globally for QR code payment usage. Users already know how to scan QR codes daily via PromptPay, banking apps, and 7-Eleven.
6. **Low operating cost**: Thai market allows lean operation with local teams at 3-5x lower cost than Western markets.

---

## 2. Market Context — Thailand

### Total Addressable Market (TAM)

| Metric | Value | Source |
|---|---|---|
| Total registered vehicles | ~43.5 million | Dept. of Land Transport Thailand, 2024 |
| Registered cars (<7 seats) | ~11.88 million | Statista, Jan 2024 |
| Registered motorcycles | ~22.6 million | Statista, Jan 2024 |
| New vehicle registrations/month | ~40,000+ cars | Motorist Thailand, Jul 2024 |
| New motorcycle registrations (Bangkok alone) | ~505,750/year | Statista, 2023 |
| Smartphone penetration | ~78% (~54M users) | GSMA/NBTC |
| LINE MAU in Thailand | 54M+ | LINE Corp |
| QR payment adoption | Top 5 globally | Bank of Thailand |

### Serviceable Addressable Market (SAM)

**Target**: Urban vehicle owners in Bangkok, Chiang Mai, Phuket, Pattaya, Nonthaburi, and other metro areas where parking density creates the problem.

- Estimated urban vehicles: **~18-20 million**
- At ฿149-299/tag (~$4-8 USD): **SAM = ฿2.7B - ฿6B ($75M - $170M)**

### Serviceable Obtainable Market (SOM) — Year 1

- Target: **50,000 active tags** in Year 1
- Revenue target: **฿7.5M - ฿15M ($210K - $420K)**

### Competitive Landscape

| Competitor | Presence in Thailand | Threat Level |
|---|---|---|
| SamparkMe (India) | Website claims "available worldwide" but no Thai localization, no LINE, no Thai payment, no Thai language | Very Low |
| SeQR Contact (US) | Amazon.com only, no Thai market presence | None |
| CellOPark / PARKi / Secure Parking | Parking payment apps — completely different use case | None (potential partners) |
| LINE / WhatsApp | Communication platforms — not vehicle-specific solutions | Ecosystem partners, not competitors |

**Conclusion: We are first-to-market with zero direct competition in Thailand.**

---

## 3. Go-To-Market Strategy

### Phase 1: Seed (Months 1-2) — "Prove It Works"

**Geography**: 3-5 Bangkok condominiums + 2-3 shopping mall parking areas

**Tactic**: 
- Partner directly with juristic persons (condo management) to distribute **free tags to all residents**
- Each condo gets 100-300 free tags + a building management QR dashboard
- Security guards are trained to help scan/onboard
- Goal: **1,000 active tags, 50+ daily scans**

**Why condos first**: 
- Closed community = guaranteed repeat parking interactions
- Building management is a decision-maker who can mandate adoption
- Word-of-mouth within a building is instant
- B2B revenue opportunity from Day 1

### Phase 2: Grow (Months 3-4) — "Bangkok Takeover"

**Expand to**:
- Street parking in Sukhumvit, Silom, Chatuchak, Ratchada
- Partner with 10-20 parking attendants (blue-uniform guys who collect ฿5-10 fees) — give them tags to distribute
- Launch on Shopee Thailand and Lazada Thailand (the dominant e-commerce platforms)
- Activate social media: TikTok TH, Thai Facebook groups (car culture groups have 100K+ members), LINE OpenChat

**Content Strategy**:
- Viral videos showing: "Car blocked → Scan QR → Owner called → Car moved in 60 seconds"
- Thai-language memes about double-parking frustration (HUGE engagement topic)
- Partner with Thai car YouTubers/TikTokers for unboxing + demo content

### Phase 3: Scale (Months 5-8) — "All of Urban Thailand"

- Expand to Chiang Mai, Phuket, Pattaya, Hat Yai, Nonthaburi, Pathum Thani
- Launch motorbike-specific tags (smaller, helmet-attachable)
- Launch business/fleet tier (taxi companies, delivery services, corporate fleets)
- PR push: pitch to Techsauce, The Standard, Brand Inside, Khaosod, Thai PBS
- Apply to Thai Startup Incubators: dtac Accelerate, True Incube, Krungsri RISE

### Phase 4: Monetize & Defend (Months 9-12) — "Build the Moat"

- Launch premium subscription tier
- Launch building management SaaS product
- Develop API partnerships with insurance companies (accident documentation)
- Explore partnership with Bangkok Metropolitan Administration (BMA) for municipal parking
- Begin data collection for potential partnership with Thailand's Department of Land Transport

### Pricing Strategy — Thailand

| Tier | Price (THB) | Price (USD) | What's Included |
|---|---|---|---|
| **Free** | ฿0 | $0 | 1 digital QR (screenshot/print), 5 scans/month, text messaging only |
| **Basic Tag** | ฿149 one-time | ~$4 | 1 physical QR+NFC tag, unlimited scans, masked calls, LINE/WhatsApp notifications |
| **Duo Pack** | ฿249 one-time | ~$7 | 2 physical tags (car + motorbike), all Basic features |
| **Premium** | ฿99/month or ฿899/year | ~$3/mo or $25/yr | VoIP video calls, document vault, multi-vehicle (up to 5), scan analytics, priority support |
| **Building** | ฿1,499/month | ~$42/mo | Up to 200 vehicles, entry/exit logging, guard app, branded tags, analytics dashboard |
| **Enterprise** | Custom | Custom | API access, white-label, fleet management, custom integrations |

---

## 4. User Personas

### Persona 1: "Scanner" — The Person Who Needs You to Move

**Name**: Somchai  
**Age**: 32  
**Role**: Office worker in Sukhumvit, Bangkok  
**Scenario**: Comes back to his car after lunch. Another car is double-parked, blocking him. He's going to be late back to work.  
**Current behavior**: Honks, waits, asks nearby vendors, sometimes waits 20+ minutes.  
**With our app**: Scans QR on the blocking car → Selects "Wrong Parking" → Taps "Call Owner" → Owner picks up via LINE notification → Moves car in 2 minutes.  
**Key need**: Fast, frictionless, works WITHOUT downloading any app.  
**Language**: Thai (primary), some English  

### Persona 2: "Vehicle Owner" — The Person With the Tag

**Name**: Ploy  
**Age**: 28  
**Role**: Marketing manager, drives to work and parks at office building  
**Scenario**: Parks in a tight lot where she sometimes blocks others slightly. Has had angry notes left on her car. Worries about leaving phone number publicly.  
**With our app**: Puts QR tag on windshield → Gets LINE/push notification when someone scans → Can respond immediately → Her phone number stays private.  
**Key need**: Privacy, instant notifications (LINE!), peace of mind.  
**Language**: Thai (primary), reads English  

### Persona 3: "Building Manager" — The Condo Juristic Person

**Name**: Khun Prawit  
**Age**: 48  
**Role**: Juristic person manager for a 200-unit Bangkok condo  
**Scenario**: Daily parking complaints from residents about visitors blocking spots. Security guards spend 30+ minutes trying to find car owners.  
**With our app**: Issues QR tags to all residents → Guards scan incoming vehicles → Digital entry/exit log → Any resident can contact any vehicle owner instantly.  
**Key need**: Reduce complaints, digital record-keeping, professional image.  
**Language**: Thai  

### Persona 4: "Motorbike Rider" — Thailand's Majority Vehicle

**Name**: Bank  
**Age**: 22  
**Role**: University student, rides Honda Click 125  
**Scenario**: Parks at university, motorbike frequently knocked over or moved by others. Sometimes bikes get so packed together he can't get his out.  
**With our app**: Attaches small QR tag to bike body → Gets notified if someone scans → Can message "I'll be there in 5 minutes."  
**Key need**: Small affordable tag, quick mobile-first experience.  
**Language**: Thai  

---

## 5. Product Architecture Overview

The product consists of **four interconnected surfaces**:

```
┌─────────────────────────────────────────────────────────────────┐
│                        PRODUCT SURFACES                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  1. SCANNER WEB PAGE          2. VEHICLE OWNER APP              │
│  ┌─────────────────────┐     ┌─────────────────────┐           │
│  │ • No app download   │     │ • iOS + Android      │           │
│  │ • Mobile-optimized  │     │ • React Native       │           │
│  │ • Reason selection  │     │ • Tag management     │           │
│  │ • Message/Call/LINE │     │ • Scan history       │           │
│  │ • "Get Your QR" CTA │     │ • Notification hub   │           │
│  │ • Multi-language    │     │ • Document vault     │           │
│  └─────────┬───────────┘     └──────────┬──────────┘           │
│            │                            │                       │
│            └──────────┬─────────────────┘                       │
│                       ▼                                         │
│            ┌─────────────────────┐                              │
│            │  3. BACKEND API     │                              │
│            │  • Auth & Users     │                              │
│            │  • Tag Registry     │                              │
│            │  • Call Routing     │                              │
│            │  • Notifications    │                              │
│            │  • Analytics        │                              │
│            └─────────┬───────────┘                              │
│                      ▼                                          │
│            ┌─────────────────────┐                              │
│            │  4. BUILDING MGMT   │                              │
│            │     DASHBOARD       │                              │
│            │  • Vehicle logs     │                              │
│            │  • Guard app        │                              │
│            │  • Resident mgmt    │                              │
│            │  • Analytics        │                              │
│            └─────────────────────┘                              │
│                                                                 │
│  INTEGRATIONS:                                                  │
│  [LINE Messaging API] [WhatsApp Business API] [Twilio VoIP]    │
│  [Firebase Push] [Omise Payments] [AWS ap-southeast-1]          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 6. Feature Specifications

### 6.1 Scanner Web Experience (No App Required)

This is the **most critical surface** — it's what people see when they scan a QR code on someone's vehicle. It must be fast, require zero downloads, and work on any smartphone.

#### Scanner Landing Page Flow

```
SCAN QR CODE (any camera app)
       │
       ▼
┌──────────────────────────────────┐
│     LANDING PAGE (web, <1s)      │
│                                  │
│  🚗 [Vehicle Type Icon]         │
│  "Contact this vehicle's owner"  │
│                                  │
│  Why are you contacting them?    │
│  ┌────────────────────────────┐  │
│  │ 🅿️ Wrong Parking / Blocked │  │
│  │ 🚨 Emergency               │  │
│  │ 💡 Lights On / Window Open │  │
│  │ 🚛 About to be Towed       │  │
│  │ 📋 Other                   │  │
│  └────────────────────────────┘  │
│                                  │
│  ── After selecting reason ──    │
│                                  │
│  [📞 Call Owner]    (VoIP/PSTN)  │
│  [💬 Send Message]  (web chat)   │
│  [🟢 LINE]         (open LINE)   │
│  [📱 WhatsApp]     (open WA)     │
│                                  │
│  ─── Bottom Banner ───           │
│  "Get YOUR QR tag — protect your │
│   vehicle in 2 minutes"          │
│  [Get My QR Tag → ]             │
│                                  │
│  🌐 [TH] [EN] language toggle   │
└──────────────────────────────────┘
```

#### Scanner Page Requirements

| Requirement | Spec |
|---|---|
| Load time | < 1.5 seconds on 4G (Thai average) |
| App download required | **NO** — pure web, works in any browser |
| QR scanning | Works with native camera, LINE scanner, any QR app |
| Language | Thai default, English toggle. Auto-detect from browser locale |
| Call option | WebRTC in-browser call (no app) OR Twilio PSTN masked call fallback |
| Message option | Web-based text chat (stored server-side, pushed to owner via LINE/push/SMS) |
| LINE option | Deep link to LINE OA chat with pre-filled message including tag ID and reason |
| WhatsApp option | Deep link to WhatsApp with pre-filled message |
| Marketing CTA | Persistent bottom banner: "Get YOUR QR tag in 2 minutes" → links to purchase/registration flow |
| Scanner identity | Optional: scanner can enter their phone number for callback (not required) |
| Rate limiting | Max 3 scans of same tag per scanner per hour (prevent harassment) |
| Abuse reporting | "Report this tag" option for fake or misused tags |

#### "Get Your QR" Marketing Flow (On Scanner Page)

When a scanner sees the bottom banner and taps "Get My QR Tag", they enter the **acquisition funnel directly from the scan experience**:

```
Scanner taps "Get My QR Tag"
       │
       ▼
┌──────────────────────────────────┐
│   ACQUISITION LANDING PAGE       │
│                                  │
│  "Protect your vehicle.          │
│   Get YOUR QR tag in 2 minutes." │
│                                  │
│  How it works:                   │
│  1. Sign up (LINE login / phone) │
│  2. Choose your tag type         │
│  3. Receive & stick on vehicle   │
│  4. Get notified when scanned    │
│                                  │
│  [🆓 Start Free — Digital QR]   │
│  [🏷️ Order Physical Tag ฿149]   │
│                                  │
│  Trusted by [X] vehicles in BKK  │
│  ⭐⭐⭐⭐⭐ 4.8/5 rating           │
└──────────────────────────────────┘
```

**This is your primary growth loop**: Every scan creates a potential new customer. The person being inconvenienced by a parked car thinks "I need this for MY car too."

---

### 6.2 Vehicle Owner Mobile App

#### App Feature Map

```
HOME (Dashboard)
├── My Vehicles
│   ├── Vehicle 1 (Car)
│   │   ├── QR Tag Status (active/disabled)
│   │   ├── Scan History (timeline)
│   │   ├── Tag Settings (notifications, call toggle)
│   │   └── Documents (insurance, registration)
│   └── Vehicle 2 (Motorbike)
│       └── [same sub-items]
│
├── Notifications
│   ├── Scan Alerts (real-time)
│   ├── Messages from scanners
│   ├── Missed Calls
│   └── System Notifications
│
├── Communication
│   ├── In-App Chat (with recent scanners)
│   ├── Call History
│   └── Blocked Users
│
├── My Tags
│   ├── Active Tags (list with QR preview)
│   ├── Order New Tags
│   ├── Transfer Tag (to new owner)
│   └── Digital QR (download/share)
│
├── Settings
│   ├── Profile (name, phone, email)
│   ├── Notification Preferences
│   │   ├── LINE Notifications (on/off)
│   │   ├── WhatsApp Notifications (on/off)
│   │   ├── Push Notifications (on/off)
│   │   ├── SMS Fallback (on/off)
│   │   └── Quiet Hours (schedule)
│   ├── Privacy
│   │   ├── Enable/Disable calls
│   │   ├── Enable/Disable messages
│   │   ├── Auto-respond message
│   │   └── Block list management
│   ├── Language (TH / EN)
│   ├── Account Management
│   │   ├── Change Phone Number
│   │   ├── Delete Account (PDPA right)
│   │   └── Export My Data (PDPA right)
│   └── Help & Support
│
└── Building/Community (if applicable)
    ├── My Building
    ├── Resident Directory (vehicles only)
    └── Building Announcements
```

#### App Onboarding Flow

```
STEP 1: Sign Up
├── Option A: LINE Login (one-tap, recommended for Thailand)
├── Option B: Phone Number + OTP
├── Option C: Email + Password
└── Option D: Apple ID / Google Sign-In

STEP 2: Add Your First Vehicle
├── Vehicle type (Car / Motorbike / Pickup / Van / Other)
├── License plate number (optional but recommended)
├── Vehicle nickname ("My Honda City", "Bank's Click 125")
└── Vehicle photo (optional)

STEP 3: Get Your QR Tag
├── Option A: Generate FREE digital QR (download image / screenshot)
├── Option B: Order physical tag(s) — choose type, enter shipping address
└── Option C: Activate existing tag (scan tag QR to link to account)

STEP 4: Set Notification Preferences
├── Connect LINE account (recommended — one-tap OAuth)
├── Connect WhatsApp (enter number, verify)
├── Enable push notifications
└── Set quiet hours (optional)

STEP 5: Done! — Show "Your QR is active" confirmation
├── Instructions: "Stick your QR tag on your windshield"
├── Share with friends: referral link
└── Tutorial: "What happens when someone scans your tag"
```

#### Core App Screens

| Screen | Purpose | Priority |
|---|---|---|
| Dashboard / Home | Overview of all vehicles, recent scans, quick actions | P0 — MVP |
| Scan Alert (push notification → full screen) | "Someone scanned your car at [location] for [reason]" with Call Back / Message / Dismiss actions | P0 — MVP |
| Scan History | Timeline view of all scans with timestamp, GPS location (map), reason, scanner's message | P0 — MVP |
| In-App Chat | Text conversation with scanner (anonymized) | P0 — MVP |
| In-App VoIP Call | Voice/video call screen (WebRTC) | P0 — MVP |
| Tag Management | View active tags, order new, transfer ownership, deactivate | P0 — MVP |
| Digital QR Viewer | View/download/share your QR code image | P0 — MVP |
| Notification Settings | Granular control over LINE, WhatsApp, push, SMS | P0 — MVP |
| Document Vault | Upload/view insurance, registration, driver's license | P1 — Post-MVP |
| Emergency Contacts | Configure family/friends to notify in emergencies | P1 — Post-MVP |
| Scan Analytics | Charts: scans/week, peak times, location heatmap | P2 — Premium |
| Referral / Share | Invite friends, earn free tags or premium days | P1 — Post-MVP |
| Tag Purchase / E-commerce | Browse tag types, checkout, shipping tracker | P0 — MVP |

---

### 6.3 LINE Integration

LINE is the **#1 priority integration** for Thailand. With 54M+ MAU, it is more important than any other communication channel. 

#### LINE Integration Architecture

```
┌────────────────────────┐         ┌────────────────────────┐
│    OUR BACKEND API     │◄────────│   LINE PLATFORM         │
│                        │ webhook │                         │
│  • LINE Messaging API  │────────►│  • Official Account     │
│  • LINE Login OAuth    │         │  • Flex Messages        │
│  • LINE LIFF/MINI App  │         │  • Rich Menu            │
│  • LINE Notify         │         │  • LINE Beacon (future) │
└────────────────────────┘         └────────────────────────┘
```

#### LINE Features to Implement

| Feature | Implementation | Purpose |
|---|---|---|
| **LINE Login** | OAuth 2.0 via LINE Login API | Primary sign-up/login method for Thai users (one-tap) |
| **LINE Official Account** | Create OA for brand | Users "Add Friend" to receive scan notifications |
| **Scan Notification via LINE** | Messaging API → Push message | When someone scans your tag, you get a LINE message instantly with Flex Message card showing reason, location, and action buttons |
| **LINE Flex Messages** | Rich interactive cards | Beautiful scan alert cards with "Call Back", "Message", "View on Map" buttons |
| **LINE Rich Menu** | Persistent bottom menu in OA chat | Quick access: "My Vehicles", "Order Tags", "Scan History", "Settings" |
| **LINE MINI App** | Web app inside LINE (LIFF) | Full app experience without leaving LINE — huge for adoption |
| **LINE Notify** | Lightweight push notifications | Alternative to full Messaging API for simpler notifications |
| **LINE Pay** | Payment integration | Tag purchases directly within LINE ecosystem |

#### LINE Notification Flow (When Tag is Scanned)

```
1. Scanner scans QR tag
2. Backend identifies tag → looks up owner's LINE user ID
3. Backend sends Flex Message via LINE Messaging API:

   ┌─────────────────────────────────┐
   │  🚗 Your vehicle was scanned!   │
   │                                 │
   │  Reason: 🅿️ Wrong Parking      │
   │  Time: 14:32 — Feb 27, 2026    │
   │  Location: Sukhumvit Soi 23     │
   │  Message: "Please move your     │
   │  car, I'm blocked"              │
   │                                 │
   │  [📞 Call Back] [💬 Reply]      │
   │  [📍 View Map] [❌ Dismiss]     │
   └─────────────────────────────────┘

4. Owner taps "Call Back" → Opens in-app VoIP call to scanner
5. Owner taps "Reply" → Opens LIFF app / in-app chat with scanner
```

#### LINE MINI App Strategy

LINE MINI App is a **game-changer** for Thailand distribution. It allows users to access our full app experience inside LINE without downloading a separate app. 

As of 2025, LINE MINI Apps support QR code scanning, payments, and rich UI. This means:

- **New user flow**: Scan vehicle QR → lands on web page → "Continue in LINE" → opens LINE MINI App → full experience inside LINE
- **Existing user flow**: Open LINE → tap our MINI App in menu → see dashboard, scan history, manage tags
- **Distribution advantage**: Users don't need to go to App Store — they just add our LINE OA and the MINI App is available instantly

---

### 6.4 WhatsApp Integration

WhatsApp has ~30M users in Thailand — significant but secondary to LINE. It's important for:
- Expats and tourists (who don't use LINE)
- Backup notification channel
- International users scanning Thai vehicles

#### WhatsApp Implementation

| Feature | Implementation |
|---|---|
| Scan notification | WhatsApp Business API → send template message when tag is scanned |
| Scanner → Owner message | Deep link: `https://wa.me/?text=...` with pre-filled message containing tag ID and reason |
| Owner → Scanner callback | WhatsApp Business API reply (if scanner provided their number) |
| Registration via WhatsApp | Allow phone number verification via WhatsApp OTP |

#### WhatsApp Notification Template (Pre-approved)

```
🚗 Vehicle Alert!

Someone scanned your vehicle's QR tag.

📋 Reason: {{reason}}
⏰ Time: {{timestamp}}
📍 Location: {{location}}

💬 Their message: "{{scanner_message}}"

Tap to respond: {{app_deep_link}}
```

---

### 6.5 VoIP / WebRTC Calling System

#### Call Types

| Call Type | Initiator | Receiver | Technology | Cost |
|---|---|---|---|---|
| Browser-to-App | Scanner (web browser) | Owner (mobile app) | WebRTC via Twilio Voice SDK | ~$0.004/min |
| App-to-App | Owner (callback) | Scanner (if has app) | WebRTC peer-to-peer | Free (data only) |
| PSTN Fallback | Scanner/Owner | Either party | Twilio Programmable Voice | ~$0.013/min |
| Video Call | Either (premium) | Either (premium) | WebRTC via Twilio Video or Daily.co | ~$0.004/min |

#### Call Flow

```
Scanner taps "Call Owner" on web page
       │
       ▼
[Does scanner have app installed?]
       │
  YES ─┤── NO
       │       │
       ▼       ▼
  App VoIP    Browser WebRTC
  Call        Call (no download)
       │       │
       └───┬───┘
           ▼
  Backend creates call room
  (Twilio Voice / WebRTC signaling)
           │
           ▼
  Push notification to owner's app
  + LINE notification
  + WhatsApp notification (parallel)
           │
           ▼
  Owner answers → WebRTC audio stream
  connects both parties (encrypted)
           │
           ▼
  [Owner doesn't answer in 30s?]
       │
  YES ─┤── NO (answered)
       │       │
       ▼       ▼
  Fallback:    Call proceeds
  Send SMS     normally
  + LINE msg   │
  with         Call ends →
  scanner's    Log to scan
  message      history
```

#### Call Privacy Architecture

- Both parties get **anonymous temporary identifiers** — no real phone numbers ever exposed
- Calls are **end-to-end encrypted** (SRTP/DTLS built into WebRTC)
- Call recordings: **NEVER** — we do not record calls (PDPA compliance)
- Call metadata (duration, timestamp): stored for scan history, auto-deleted after 90 days

---

### 6.6 QR Tag Management

#### Tag Lifecycle

```
MANUFACTURED → SHIPPED → ACTIVATED → ACTIVE → [TRANSFERRED / DEACTIVATED / EXPIRED]
```

#### Tag Types for Thailand

| Tag | Form Factor | Ideal For | Price Point |
|---|---|---|---|
| **Car Window Cling** | 7cm × 7cm static cling (inside windshield) | Cars, trucks, vans | ฿149 |
| **Motorbike Sticker** | 5cm × 5cm weatherproof vinyl | Motorbike body, under seat | ฿99 |
| **Helmet Tag** | 3cm × 3cm mini sticker | Helmet exterior | ฿79 |
| **NFC + QR Combo** | 7cm × 7cm PVC with NFC chip | Premium option (tap OR scan) | ฿249 |
| **Premium Metal** | Anodized aluminum, engraved QR | Luxury vehicles | ฿499 |
| **Building Pack (50)** | Vinyl stickers, custom branded | Condo/office buildings | ฿4,999 |

#### QR Code Content

Each QR code encodes a simple URL:

```
https://app.yourappname.com/t/{tag_uuid}
```

- `tag_uuid`: unique 12-character alphanumeric ID (e.g., `Ab3xK9mP2qZ4`)
- The URL resolves to the scanner landing page
- All data (owner identity, vehicle info) lives server-side — the QR itself contains NO personal data
- Dynamic: if owner changes phone number, the same QR still works

#### Tag Activation Flow

```
User receives physical tag
       │
       ▼
Opens app → "Activate Tag"
       │
       ▼
Scans tag's QR code with in-app scanner
       │
       ▼
Tag UUID linked to user's account + selected vehicle
       │
       ▼
Confirmation: "Tag activated! Stick it on your vehicle"
       │
       ▼
Tag is now LIVE — any external scan will notify this user
```

---

### 6.7 Building / Society Management Portal

This is the **B2B product** and a critical revenue driver.

#### Portal Features

| Feature | Description | User |
|---|---|---|
| Resident vehicle registry | All vehicles registered to the building with tag IDs | Building manager |
| Entry/exit logging | Guard scans vehicle QR on arrival/departure → digital log | Security guard |
| Guard mobile app | Simple scan-and-log interface | Security guard |
| Vehicle search | Find which resident owns a specific vehicle | Building manager |
| Visitor management | Temporary QR codes for visitors (valid for X hours) | Building manager |
| Branded tags | Custom tags with building logo/name | Building manager |
| Notification to owner | Auto-notify resident when their vehicle enters/exits | Resident |
| Reports & analytics | Daily/weekly vehicle count, peak times, unusual activity | Building manager |
| Resident directory (vehicle) | Residents can find and contact other vehicle owners in the building | Resident |

---

## 7. User Flows

### Flow 1: Scanner → Contact Vehicle Owner

```
1. Scanner opens phone camera / LINE / any QR scanner app
2. Points at QR tag on vehicle
3. Camera recognizes QR → opens URL in browser
4. Scanner landing page loads (<1.5s)
5. Page shows: vehicle type icon + "Contact this vehicle's owner"
6. Scanner selects reason: [Wrong Parking] [Emergency] [Lights On] [Towing] [Other]
7. Contact options appear:
   a. "Call Owner" → WebRTC browser call OR PSTN fallback
   b. "Send Message" → type message → sent to owner via push + LINE + WhatsApp
   c. "Open in LINE" → deep link to LINE OA with pre-filled message
   d. "Open in WhatsApp" → deep link to WhatsApp
8. Owner receives notification (multi-channel simultaneously)
9. Owner responds
10. Issue resolved
11. Scanner sees bottom banner: "Get YOUR QR tag → Protect your vehicle"
12. → Potential new customer conversion
```

### Flow 2: New User Registration (LINE Login)

```
1. User taps "Get My QR Tag" (from scanner page, ad, or app store)
2. Registration page: "Sign up with LINE" (primary CTA) / Phone / Email
3. User taps "Sign up with LINE"
4. LINE OAuth consent screen → user approves
5. Account created with LINE profile (name, profile pic, LINE user ID)
6. "Add your vehicle" → type, plate number (optional), nickname
7. "Choose your QR tag":
   a. Free digital QR (instant)
   b. Physical tag (choose type → enter address → pay via PromptPay/LINE Pay/card)
8. Notification setup: LINE auto-connected, enable push, optional WhatsApp
9. Dashboard: "Your tag is active!"
10. If physical tag ordered: tracking shown, activate when received
```

### Flow 3: Vehicle Owner Receives Scan Alert

```
1. Someone scans owner's vehicle tag
2. Backend processes scan → creates scan record
3. Multi-channel notification (all fire in parallel):
   a. Push notification to app
   b. LINE Flex Message to LINE OA chat
   c. WhatsApp template message (if enabled)
   d. SMS (if all else fails and SMS fallback is enabled)
4. Owner sees notification → taps to open
5. Scan detail screen:
   - Reason: "Wrong Parking"
   - Message: "Please move your car, I'm blocked"
   - Location: Map pin showing where scan happened
   - Time: 14:32
   - Actions: [Call Back] [Reply Message] [View on Map] [Dismiss]
6. Owner taps "Call Back" → VoIP call initiated to scanner
7. OR Owner taps "Reply Message" → Opens anonymous chat with scanner
8. Issue resolved → scan marked as "Resolved" in history
```

---

## 8. Technical Architecture

### Stack Overview

| Layer | Technology | Rationale |
|---|---|---|
| **Mobile App** | React Native (Expo) | Cross-platform (iOS + Android), fast iteration, large Thai dev community |
| **Scanner Web Page** | Next.js 14+ (App Router) | SSR for fast load, edge caching, SEO for marketing pages |
| **Backend API** | Node.js + Fastify | High performance, TypeScript, great Twilio/LINE SDK support |
| **Database** | PostgreSQL (Supabase or AWS RDS) | Relational for user/tag/scan data, robust, scalable |
| **Cache** | Redis (Upstash or ElastiCache) | Session management, rate limiting, real-time pub/sub |
| **Real-time** | Socket.io + Redis pub/sub | Live scan alerts, chat messaging |
| **VoIP** | Twilio Voice SDK + WebRTC | Masked calls, browser calls, PSTN fallback, global infrastructure |
| **Video** | Twilio Video or Daily.co | Premium video calling |
| **Push Notifications** | Firebase Cloud Messaging (Android) + APNs (iOS) | Reliable mobile push |
| **LINE** | LINE Messaging API + LINE Login + LIFF SDK | Core Thailand integration |
| **WhatsApp** | WhatsApp Business API (via Twilio or direct Meta) | Secondary messaging channel |
| **SMS** | Twilio SMS | Fallback for non-data users |
| **Payments** | Omise (Thailand) + Stripe (international) | PromptPay, credit cards, LINE Pay via Omise |
| **File Storage** | AWS S3 (ap-southeast-1) | Document vault, QR images, profile photos |
| **CDN** | CloudFront or Cloudflare | Global edge for scanner page (<200ms TTFB in Thailand) |
| **Auth** | Firebase Auth or custom JWT + LINE Login | Multi-provider auth |
| **Monitoring** | Sentry (errors) + Datadog or Grafana (infra) | Real-time monitoring |
| **Analytics** | Mixpanel or PostHog | Product analytics, funnel tracking |
| **Hosting Region** | AWS ap-southeast-1 (Singapore) | Lowest latency to Thailand (~30ms), PDPA data residency compliant |

### System Architecture Diagram

```
                    ┌──────────────────────────────┐
                    │        CLOUDFLARE CDN         │
                    │   (Edge cache scanner page)   │
                    └──────────────┬───────────────┘
                                   │
          ┌────────────────────────┼────────────────────────┐
          │                        │                        │
    ┌─────▼─────┐          ┌──────▼──────┐          ┌─────▼─────┐
    │  SCANNER  │          │  NEXT.JS    │          │  REACT    │
    │  WEB PAGE │          │  MARKETING  │          │  NATIVE   │
    │  (SSR)    │          │  SITE       │          │  APP      │
    └─────┬─────┘          └──────┬──────┘          └─────┬─────┘
          │                       │                       │
          └───────────────────────┼───────────────────────┘
                                  │
                    ┌─────────────▼─────────────┐
                    │    API GATEWAY (Fastify)   │
                    │    + WebSocket Server      │
                    └─────────────┬─────────────┘
                                  │
          ┌───────────┬───────────┼───────────┬───────────┐
          │           │           │           │           │
    ┌─────▼────┐ ┌────▼────┐ ┌───▼───┐ ┌────▼────┐ ┌────▼────┐
    │POSTGRESQL│ │  REDIS  │ │  S3   │ │ TWILIO  │ │  LINE   │
    │ (Users,  │ │ (Cache, │ │(Files,│ │ (VoIP,  │ │ (Msg    │
    │  Tags,   │ │  Rate   │ │ QR    │ │  SMS,   │ │  API,   │
    │  Scans)  │ │  Limit) │ │ imgs) │ │  WebRTC)│ │  Login) │
    └──────────┘ └─────────┘ └───────┘ └─────────┘ └─────────┘
                                               │
                                         ┌─────▼─────┐
                                         │ WHATSAPP  │
                                         │ BUSINESS  │
                                         │ API       │
                                         └───────────┘
```

---

## 9. Data Model

### Core Entities

```sql
-- Users (vehicle owners)
users
├── id (UUID, PK)
├── phone_number (encrypted)
├── email (encrypted, optional)
├── display_name
├── profile_photo_url
├── line_user_id (indexed)
├── whatsapp_number (encrypted, optional)
├── preferred_language (th | en)
├── notification_prefs (JSONB)
│   ├── line_enabled (boolean)
│   ├── whatsapp_enabled (boolean)
│   ├── push_enabled (boolean)
│   ├── sms_fallback (boolean)
│   └── quiet_hours (start, end)
├── created_at
├── updated_at
└── deleted_at (soft delete for PDPA)

-- Vehicles
vehicles
├── id (UUID, PK)
├── user_id (FK → users)
├── vehicle_type (car | motorbike | pickup | van | other)
├── license_plate (encrypted, optional)
├── nickname
├── photo_url (optional)
├── created_at
└── updated_at

-- Tags (QR stickers)
tags
├── id (UUID, PK)
├── tag_code (12-char unique, indexed) -- the code in the QR URL
├── vehicle_id (FK → vehicles, nullable)
├── user_id (FK → users, nullable)
├── tag_type (window_cling | vinyl | nfc_combo | metal | digital)
├── status (manufactured | shipped | activated | active | deactivated | transferred)
├── activated_at
├── shipping_tracking_number
├── order_id (FK → orders)
├── created_at
└── updated_at

-- Scans
scans
├── id (UUID, PK)
├── tag_id (FK → tags)
├── reason (wrong_parking | emergency | lights_on | towing | other)
├── scanner_message (text, optional)
├── scanner_phone (encrypted, optional) -- only if scanner provided it
├── scanner_session_id (anonymous identifier)
├── latitude (float)
├── longitude (float)
├── location_name (reverse geocoded)
├── notification_sent_at
├── notification_channels (JSONB: {line: true, push: true, ...})
├── response_type (called_back | messaged | dismissed | no_response)
├── response_time_seconds (int, nullable)
├── created_at
└── resolved_at (nullable)

-- Messages (anonymous chat between scanner and owner)
messages
├── id (UUID, PK)
├── scan_id (FK → scans)
├── sender_type (scanner | owner)
├── content (text, encrypted)
├── created_at
└── read_at

-- Call Logs
call_logs
├── id (UUID, PK)
├── scan_id (FK → scans)
├── caller_type (scanner | owner)
├── call_type (webrtc | pstn_fallback | video)
├── twilio_call_sid (external reference)
├── duration_seconds
├── status (initiated | ringing | answered | missed | failed)
├── created_at
└── ended_at

-- Orders (tag purchases)
orders
├── id (UUID, PK)
├── user_id (FK → users)
├── items (JSONB: [{tag_type, quantity, price}])
├── total_amount (decimal)
├── currency (THB)
├── payment_method (promptpay | credit_card | line_pay)
├── payment_provider_ref (Omise charge ID)
├── shipping_address (JSONB, encrypted)
├── status (pending | paid | shipped | delivered | cancelled)
├── created_at
└── updated_at

-- Buildings (B2B)
buildings
├── id (UUID, PK)
├── name
├── address
├── manager_user_id (FK → users)
├── plan (basic | premium | enterprise)
├── max_vehicles (int)
├── logo_url
├── created_at
└── updated_at

-- Building Vehicles (many-to-many with guard logs)
building_vehicles
├── id (UUID, PK)
├── building_id (FK → buildings)
├── vehicle_id (FK → vehicles)
├── resident_name
├── unit_number
├── status (active | inactive)
└── registered_at

-- Vehicle Entry/Exit Logs (building feature)
vehicle_logs
├── id (UUID, PK)
├── building_id (FK → buildings)
├── tag_id (FK → tags)
├── guard_user_id (FK → users)
├── action (entry | exit)
├── logged_at
└── notes (optional)

-- Documents (vehicle owner's uploaded docs)
documents
├── id (UUID, PK)
├── vehicle_id (FK → vehicles)
├── doc_type (insurance | registration | driver_license | other)
├── file_url (S3 URL, encrypted reference)
├── expiry_date (optional)
├── created_at
└── updated_at
```

---

## 10. API Specification

### Public API (Scanner — No Auth Required)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/tag/{tag_code}` | Get tag info for scanner page (vehicle type, active status — NO personal data) |
| POST | `/api/v1/tag/{tag_code}/scan` | Register a scan event (reason, message, location, scanner session) |
| POST | `/api/v1/tag/{tag_code}/message` | Send anonymous message to vehicle owner |
| POST | `/api/v1/tag/{tag_code}/call` | Initiate masked call (returns Twilio token for WebRTC) |
| GET | `/api/v1/tag/{tag_code}/status` | Check if tag is active and owner is accepting calls |

### Authenticated API (Vehicle Owner — JWT/Session Auth)

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/auth/line` | LINE Login OAuth flow |
| POST | `/api/v1/auth/phone` | Phone + OTP authentication |
| GET | `/api/v1/me` | Get current user profile |
| PUT | `/api/v1/me` | Update profile |
| DELETE | `/api/v1/me` | Delete account (PDPA right to erasure) |
| GET | `/api/v1/me/data-export` | Export all personal data (PDPA right) |
| GET | `/api/v1/vehicles` | List user's vehicles |
| POST | `/api/v1/vehicles` | Add a vehicle |
| PUT | `/api/v1/vehicles/{id}` | Update vehicle |
| DELETE | `/api/v1/vehicles/{id}` | Remove vehicle |
| GET | `/api/v1/tags` | List user's tags |
| POST | `/api/v1/tags/{tag_code}/activate` | Activate a tag → link to vehicle |
| PUT | `/api/v1/tags/{id}/settings` | Update tag settings (notifications, call toggle) |
| POST | `/api/v1/tags/{id}/transfer` | Transfer tag to another user |
| POST | `/api/v1/tags/{id}/deactivate` | Deactivate tag |
| GET | `/api/v1/scans` | Get scan history (paginated) |
| GET | `/api/v1/scans/{id}` | Get scan detail |
| POST | `/api/v1/scans/{id}/respond` | Respond to a scan (message) |
| GET | `/api/v1/messages/{scan_id}` | Get chat messages for a scan |
| POST | `/api/v1/messages/{scan_id}` | Send message in scan chat |
| POST | `/api/v1/orders` | Create tag order |
| GET | `/api/v1/orders` | List orders |
| GET | `/api/v1/orders/{id}` | Order detail + tracking |
| POST | `/api/v1/documents` | Upload document |
| GET | `/api/v1/documents` | List documents |
| DELETE | `/api/v1/documents/{id}` | Delete document |
| POST | `/api/v1/reports/abuse` | Report abusive scanner |
| POST | `/api/v1/users/block` | Block a scanner session ID |

### Building Management API (Manager Auth)

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/buildings/{id}` | Get building info |
| GET | `/api/v1/buildings/{id}/vehicles` | List registered vehicles |
| POST | `/api/v1/buildings/{id}/vehicles` | Register vehicle to building |
| GET | `/api/v1/buildings/{id}/logs` | Get entry/exit logs (paginated, filterable) |
| POST | `/api/v1/buildings/{id}/logs` | Log entry/exit (guard action) |
| GET | `/api/v1/buildings/{id}/analytics` | Get building analytics (daily counts, peaks) |

---

## 11. Localization & Language

### Language Support

| Surface | Default Language | Secondary | Notes |
|---|---|---|---|
| Scanner web page | Thai | English (toggle) | Auto-detect from `Accept-Language` header |
| Vehicle owner app | Thai | English (in-app toggle) | Stored in user profile |
| LINE notifications | Thai | English | Based on user's language preference |
| WhatsApp notifications | Thai | English | Based on user's language preference |
| Marketing website | Thai | English | Separate pages, hreflang tags for SEO |
| Building portal | Thai | English | Based on manager preference |

### Thai Language Considerations

- **Thai script rendering**: Ensure all fonts support Thai diacritical marks (สระ, วรรณยุกต์)
- **Text length**: Thai text is typically 30-50% longer than English — UI must accommodate
- **Formal vs. informal**: Use polite particle (ค่ะ/ครับ) in notifications. Use สุภาพ (polite) register.
- **Number formatting**: Use Thai or Arabic numerals (both acceptable), Buddhist Era dates optional
- **Phone numbers**: Thai format: 0XX-XXX-XXXX (10 digits, starting with 0)

### Key Thai Translations (Reference)

| English | Thai | Transliteration |
|---|---|---|
| Scan to contact vehicle owner | สแกนเพื่อติดต่อเจ้าของรถ | Sakaen phuea tit tor jao khong rot |
| Wrong Parking | จอดรถผิดที่ | Jot rot phit thi |
| Emergency | เหตุฉุกเฉิน | Het chuk choen |
| Call Owner | โทรหาเจ้าของ | Tho ha jao khong |
| Send Message | ส่งข้อความ | Song kho khwam |
| Get Your QR Tag | รับ QR Tag ของคุณ | Rap QR Tag khong khun |
| Your vehicle was scanned | มีคนสแกน QR รถคุณ | Mi khon sakaen QR rot khun |

---

## 12. Privacy & Legal (PDPA Compliance)

### PDPA Requirements Checklist

| Requirement | Our Implementation | Status |
|---|---|---|
| **Lawful basis for processing** | Consent (explicit, at registration) + Legitimate Interest (scan processing) | Required |
| **Privacy notice** | Displayed at registration + accessible from settings, in Thai + English | Required |
| **Consent collection** | Granular checkboxes: separate for LINE, WhatsApp, marketing | Required |
| **Right to access** | "Export My Data" button in app settings → generates JSON/PDF | Required |
| **Right to erasure** | "Delete Account" → soft delete, hard purge after 30 days | Required |
| **Right to withdraw consent** | Toggle off any notification channel anytime, delete account anytime | Required |
| **Data minimization** | Scanner page collects zero personal data. Owner provides only phone + name minimum. | Required |
| **Data security** | Encryption at rest (AES-256) + in transit (TLS 1.3) + field-level encryption for PII | Required |
| **Breach notification** | 72-hour notification to PDPC + affected users | Required |
| **DPO appointment** | Required if large-scale processing — appoint when >10,000 users | When applicable |
| **Cross-border transfer** | Data hosted in AWS Singapore (adequate jurisdiction under PDPA) | Required |
| **Data retention** | Scan data: 90 days default (user-configurable). Account data: retained until deletion. Call logs: 30 days. | Required |

### Privacy Architecture Principles

1. **QR codes contain NO personal data** — only a tag UUID pointing to our server
2. **Scanners are anonymous by default** — no login, no personal info collection required
3. **All phone numbers stored encrypted** (AES-256 with per-user keys)
4. **Call routing never exposes real numbers** — both parties see only our system number
5. **Messages are encrypted at rest** and auto-purged after 90 days
6. **No call recording — ever**
7. **Location data from scans**: stored for owner's scan history only, not shared, auto-deleted after 90 days
8. **Third-party sharing**: NONE except essential service providers (Twilio, LINE, AWS) with DPA agreements

---

## 13. Revenue Model — Thailand

### Revenue Streams

| Stream | Type | Year 1 Target |
|---|---|---|
| Physical tag sales | One-time | ฿3.7M (~50K tags × avg ฿75 margin) |
| Premium subscriptions | Recurring monthly/annual | ฿1.8M (~1,500 subscribers × ฿99/mo avg) |
| Building management SaaS | Recurring monthly | ฿1.1M (~60 buildings × ฿1,499/mo avg) |
| Custom branded tag packs | One-time B2B | ฿500K |
| Twilio cost pass-through (PSTN calls) | Per-use | ฿200K (break-even on call costs) |
| **Total Year 1 Target** | **Mix** | **฿7.3M (~$205K USD)** |

### Unit Economics

| Metric | Value |
|---|---|
| Cost to manufacture 1 vinyl tag | ฿8-15 |
| Selling price (Basic Tag) | ฿149 |
| Gross margin per tag | ~90% |
| Twilio cost per VoIP call (avg 60s) | ฿0.14 (~$0.004) |
| Twilio cost per PSTN fallback call (avg 60s) | ฿0.47 (~$0.013) |
| Twilio cost per SMS (Thailand) | ฿0.72 (~$0.02) |
| LINE Messaging API (free tier) | 200 messages/month free, then ฿0.04/message |
| AWS hosting (ap-southeast-1, estimated) | ฿3,500-7,000/month |
| Customer Acquisition Cost (target) | ฿30-50 per registered user |
| Lifetime Value (target, blended) | ฿300-500 per user |
| LTV:CAC ratio | >6:1 |

---

## 14. Marketing Strategy — Thailand Launch

### Channel Strategy

| Channel | Tactic | Budget Allocation |
|---|---|---|
| **Organic/Viral (Scanner Page CTA)** | Every scan is a marketing impression. "Get YOUR QR" banner on scanner page. This is the primary growth loop — free. | $0 |
| **TikTok Thailand** | Short-form videos: "Car blocked? Scan. Done." Before/after scenarios. Thai humor, relatable parking rage content. | 25% |
| **Facebook Thailand** | Join car culture groups (มันส์สุดเท่ากับรถของฉัน, etc.), parking complaint groups. Run targeted ads to vehicle owners 25-45 in Bangkok. | 20% |
| **LINE OA + LINE Ads** | LINE Official Account for brand presence + LINE Ads Platform targeting Bangkok vehicle owners | 20% |
| **Condo/Building Partnerships** | Free tag distribution to 20+ Bangkok condos. Building managers become sales channels. | 15% (tag cost) |
| **Shopee / Lazada** | Product listings on Thailand's top e-commerce platforms. Flash sales, 11.11 promotions. | 10% |
| **PR / Media** | Pitch to Techsauce, The Standard, Brand Inside, Khaosod English, BangkokPost Tech | 5% |
| **Referral Program** | "Invite a friend, both get free premium month" | 5% |

### Growth Loops

```
LOOP 1: Scan → Convert
Scanner scans QR → sees landing page → sees "Get YOUR QR" → converts to user
(Every interaction with the product IS marketing)

LOOP 2: Frustration → Solution → Evangelism
Person gets blocked → uses our app to contact owner → problem solved → tells friends
"ลองแอปนี้สิ ดีมาก!" (Try this app, it's great!)

LOOP 3: Building → Residents → Friends
We partner with 1 condo → all 200 units get tags → residents tell friends at other buildings
Building manager tells other building managers

LOOP 4: Motorbike → Car → Family
Student gets tag for motorbike (฿99) → graduates, buys car → gets car tag too → buys for parents
```

### Content Calendar (First Month)

| Week | Content Type | Platform | Topic |
|---|---|---|---|
| 1 | Launch video | TikTok, FB, LINE | "ไม่ต้องรอ ไม่ต้องบีบแตร" (No waiting, no honking) |
| 1 | Product photos | Shopee, Lazada | Lifestyle shots of tags on Thai cars/bikes |
| 2 | UGC campaign | TikTok | #สแกนแล้วโทร (ScanAndCall) challenge |
| 2 | Before/After | FB, IG | Real scenarios: blocked car → scan → resolved |
| 3 | Building case study | LINE, FB | "How [Condo Name] eliminated parking complaints" |
| 3 | Comparison post | FB, Twitter | Paper on dashboard vs. QR tag (privacy comparison) |
| 4 | Thai humor meme | TikTok, FB | Relatable double-parking comedy sketches |
| 4 | FAQ / How-to | LINE OA, YouTube | "วิธีใช้งาน" (How to use) — step by step |

---

## 15. Success Metrics & KPIs

### North Star Metric

> **Daily Successful Contacts**: Number of times per day a scanner successfully reaches a vehicle owner (call answered + message replied).

This metric captures both sides of the marketplace: scanners are finding tags AND owners are responding.

### Primary KPIs

| KPI | Definition | Month 3 | Month 6 | Month 12 |
|---|---|---|---|---|
| Active Tags | Tags scanned ≥1x in last 30 days | 2,000 | 10,000 | 50,000 |
| Daily Scans | Total scans per day | 100 | 500 | 2,500 |
| Daily Successful Contacts | Scans resulting in call/message response | 40 | 250 | 1,500 |
| Scan-to-Contact Rate | % of scans where scanner initiates contact | >50% | >55% | >60% |
| Contact Success Rate | % of contacts where owner responds | >30% | >40% | >50% |
| Scanner → User Conversion | % of scanners who register after scanning | >3% | >5% | >7% |
| Premium Conversion | % of free users who upgrade | — | >4% | >8% |
| MRR | Monthly Recurring Revenue | ฿50K | ฿200K | ฿600K |
| NPS | Net Promoter Score | >40 | >50 | >60 |
| App Store Rating | Average rating | >4.0 | >4.3 | >4.5 |

### Secondary KPIs

| KPI | Definition | Target |
|---|---|---|
| Scanner Page Load Time | p95 load time on Thai 4G | <1.5 seconds |
| Call Connection Time | Time from "Call" tap to ringing on owner's phone | <4 seconds |
| Notification Delivery Rate | % of scan notifications successfully delivered (any channel) | >98% |
| LINE Integration Rate | % of registered users who connect LINE | >80% |
| Tag Activation Rate | % of purchased/distributed tags that get activated | >85% |
| Churn Rate (Premium) | Monthly premium subscriber churn | <5% |
| B2B Pipeline | Number of building/business leads | 20/month |
| CSAT (Post-Interaction) | Satisfaction rating after scan interaction | >4.0/5 |

---

## 16. Release Plan & Milestones

### MVP (v1.0) — Target: 8 Weeks

| Feature | Included in MVP? | Notes |
|---|---|---|
| Scanner web page (full flow) | ✅ Yes | Core product — must be flawless |
| Vehicle owner app (iOS + Android) | ✅ Yes | Core functionality, polished onboarding |
| LINE Login | ✅ Yes | Primary auth for Thailand |
| LINE scan notifications (Flex Message) | ✅ Yes | #1 notification channel |
| Push notifications | ✅ Yes | Essential backup |
| WhatsApp notifications | ✅ Yes | Secondary channel |
| SMS fallback | ✅ Yes | Last-resort delivery |
| In-app text messaging (scanner ↔ owner) | ✅ Yes | Core communication |
| WebRTC voice calling (browser + app) | ✅ Yes | Key differentiator |
| PSTN masked call fallback | ✅ Yes | Reliability |
| Tag activation via QR scan | ✅ Yes | Core tag management |
| Scan history | ✅ Yes | Core dashboard feature |
| Digital QR generation (free tier) | ✅ Yes | Growth driver |
| Tag e-commerce (order + payment) | ✅ Yes | Revenue |
| Thai + English language | ✅ Yes | Market requirement |
| "Get Your QR" marketing CTA on scanner page | ✅ Yes | Growth loop |
| Video calling | ❌ v1.1 | Premium feature, not MVP |
| Document vault | ❌ v1.1 | Nice-to-have |
| Building management portal | ❌ v1.2 | B2B feature, after product-market fit |
| LINE MINI App | ❌ v1.2 | Distribution accelerator, after core is stable |
| Scan analytics/heatmaps | ❌ v1.2 | Premium feature |
| LINE Rich Menu | ❌ v1.1 | Enhancement |
| Referral program | ❌ v1.1 | Growth feature |
| Emergency contacts | ❌ v1.1 | Safety feature |

### Release Timeline

| Milestone | Target Date | Deliverable |
|---|---|---|
| **PRD Finalized** | Week 1 | This document + UI/UX specs |
| **Design Complete** | Week 3 | Figma: all screens, design system, scanner page |
| **Backend API v1** | Week 5 | All MVP endpoints live, Twilio + LINE integrated |
| **Scanner Web Page** | Week 5 | Deployed to production, CDN cached |
| **Mobile App Alpha** | Week 6 | Internal testing build |
| **Closed Beta** | Week 7 | 50 users, 3 Bangkok condos |
| **v1.0 Launch** | Week 8 | App Store + Google Play + Shopee/Lazada listing |
| **v1.1** | Week 12 | Video calling, document vault, LINE Rich Menu, referrals |
| **v1.2** | Week 16 | Building portal, LINE MINI App, analytics |

---

## 17. Risk Register

| # | Risk | Probability | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Low initial adoption — nobody puts QR tags on their cars | Medium | High | Free distribution through condos (guaranteed placement), free digital QR tier, viral TikTok content |
| R2 | Scanner doesn't understand what to do when they see a QR tag | Medium | Medium | Clear visual design on tag: "สแกนเพื่อติดต่อเจ้าของรถ" (Scan to contact owner) + universal scan icon |
| R3 | Owner doesn't respond to notifications | Medium | High | Multi-channel blast (LINE + push + WhatsApp + SMS simultaneously), auto-respond feature with custom message |
| R4 | Harassment/abuse via QR scanning | Medium | High | Rate limiting (3 scans/tag/scanner/hour), block user feature, report system, emergency disable tag |
| R5 | PDPA violation / data breach | Low | Critical | Privacy-by-design architecture, encryption everywhere, DPO appointment, regular security audits |
| R6 | Twilio costs spike with scale | Low | Medium | WebRTC-first architecture minimizes PSTN usage, negotiate volume pricing, explore self-hosted VoIP |
| R7 | LINE API changes or pricing increases | Low | High | Maintain WhatsApp + push + SMS as fallback channels; diversify off single platform dependency |
| R8 | SamparkMe enters Thailand market | Low | Medium | First-mover advantage, LINE integration they lack, Thai localization depth, building management moat |
| R9 | Physical tags damaged / fall off in Thai heat | Medium | Medium | Source heat-resistant adhesive, test in 40°C+ conditions, offer free replacements in first 90 days |
| R10 | Users forget to keep handbrake off (Thai double-parking norm) changes | Very Low | Low | Our product actually HELPS change this behavior — now you can contact owner instead of pushing |

---

## 18. Open Questions & Decisions Needed

| # | Question | Options | Decision Needed By |
|---|---|---|---|
| Q1 | **App name** — what do we call this? | Options: ParkPing, JodDee (จอดดี = "parked well"), ScanRot (สแกนรถ = "scan car"), TagRot (แท็กรถ), or international name | Before design phase |
| Q2 | **LINE MINI App vs standalone app first?** | Option A: Standalone app (App Store) + LINE notifications. Option B: LINE MINI App only (no separate app). Option C: Both simultaneously | Before development |
| Q3 | **Should scanners be required to enter their phone number?** | Option A: Required (better callback experience). Option B: Optional (lower friction). Option C: No collection (maximum privacy) | Before development |
| Q4 | **PromptPay QR for payments — do we integrate directly or via Omise?** | Option A: Direct PromptPay integration. Option B: Via Omise (easier, handles multiple payment methods) | Before payment development |
| Q5 | **Tag manufacturing — local Thai production or import?** | Option A: Local Bangkok printer (faster, cheaper for vinyl). Option B: Alibaba bulk import (cheaper NFC). Option C: Hybrid (vinyl local, NFC import) | Before ordering tags |
| Q6 | **Do we need a Thai co-founder or local partner?** | Considerations: Thai business entity may be needed for LINE business verification, Thai bank account for PromptPay, local legal compliance | Immediately |
| Q7 | **Free tier limits — how generous?** | Current proposal: 5 scans/month, text only. Alternative: unlimited scans, text only. Or: 10 scans, text + 2 calls. | Before launch |

---

## Appendix A: Reference — SamparkMe Feature Teardown

For reference, here's what SamparkMe (India) offers that we should match or exceed:

| SamparkMe Feature | Our Equivalent | Better/Worse/Same |
|---|---|---|
| QR tag with masked calls | ✅ QR + NFC with masked VoIP calls | **Better** (NFC + WebRTC vs PSTN-only) |
| WhatsApp notifications | ✅ WhatsApp + LINE + push + SMS | **Better** (multi-channel vs WhatsApp-focused) |
| Offline QR (works without internet) | ✅ QR URL works, fallback to SMS | **Same** |
| Video calling | ✅ Premium tier WebRTC video | **Same** |
| Car document storage | ✅ v1.1 document vault | **Same** |
| Society/building management | ✅ v1.2 building portal | **Same** |
| Custom branded tags | ✅ Building pack with custom branding | **Same** |
| Scan location tracking | ✅ GPS on every scan | **Same** |
| No app needed for scanner | ✅ Scanner uses web browser only | **Same** |
| LINE integration | ❌ (India doesn't use LINE) | **MUCH better** — our killer feature for Thailand |
| LINE MINI App | ❌ Not available | **Unique advantage** |
| In-app VoIP (data calling) | ❌ PSTN only | **Better** (free data calls vs paid PSTN) |
| Thai language | ❌ English/Hindi only | **Much better** |
| PromptPay payment | ❌ Indian payment methods only | **Better for Thai market** |

---

## Appendix B: Third-Party Service Accounts Needed

| Service | Purpose | Account Type | Est. Monthly Cost |
|---|---|---|---|
| Twilio | VoIP, SMS, WebRTC | Pay-as-you-go | $50-200 |
| LINE Developers | Messaging API, Login, LIFF | Free tier (200 msg/mo), then Communication Plan | $0-50 |
| WhatsApp Business API | Notifications | Via Twilio or Meta direct | $20-100 |
| AWS | Hosting, S3, CDN (ap-southeast-1) | Startup credits available | $100-300 |
| Omise | Thai payment processing | 3.65% + ฿0 per transaction | Variable |
| Firebase | Auth, Push Notifications, Analytics | Free tier (Spark) sufficient initially | $0 |
| Sentry | Error tracking | Free tier | $0-29 |
| Mixpanel / PostHog | Product analytics | Free tier (PostHog self-hosted) | $0 |
| Apple Developer | iOS App Store | Annual | $99/year |
| Google Play | Android | One-time | $25 |
| Cloudflare | CDN, DDoS protection | Free tier | $0 |
| **Total estimated monthly** | | | **$200-750** |

---

*End of PRD v1.0*

*Next step: UI/UX Design Phase — wireframes, design system, component library, and prototype.*
