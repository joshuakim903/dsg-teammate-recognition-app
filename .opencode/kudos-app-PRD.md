# Product Requirements Document
## DSG Teammate Recognition — Kudos App
**Version:** 1.0 (Hackathon Prototype)
**Date:** May 13, 2026
**Status:** Draft

---

## 1. Executive Summary

Dick's Sporting Goods store teammates do exceptional work every day — helping customers find the right gear, solving stocking problems, covering for one another on the floor. That work often goes unrecognized beyond a quick verbal thank-you.

The **DSG Kudos App** is a lightweight, in-store recognition platform that lets teammates shout out a peer in under 60 seconds. Recognition is visible to the whole store on an ambient display, tied to a points and badge system, and gives managers signal on who is stepping up. The experience is grounded in DSG's sporty, team-first culture — think locker room energy, not corporate HR portal.

---

## 2. Problem Statement

| Problem | Impact |
|---|---|
| Great work by teammates goes unnoticed beyond verbal thanks | Teammates feel unseen; lower morale and retention |
| No structured peer-to-peer recognition channel exists | Culture of appreciation isn't systematically reinforced |
| Managers lack visibility into who is stepping up day-to-day | Coaching and development conversations lack ground-level data |
| Recognition tools (if any) are manager-initiated only | Peer validation — often more meaningful — is missing entirely |

---

## 3. Goals & Success Metrics

### Goals
1. Make it effortless for any teammate to recognize a peer in under 60 seconds
2. Make recognition **visible** — to the team, not just the recipient
3. Give managers a passive signal on teammate performance and culture health
4. Tie recognition to meaningful (if lightweight) rewards to drive participation

### Success Metrics (Prototype / Pilot)
| Metric | Target |
|---|---|
| Avg time to submit a kudos | < 60 seconds |
| % of store teammates who give at least 1 kudos in first week | > 40% |
| Kudos given per day per store | ≥ 10 |
| Teammate satisfaction with recognition (survey) | ≥ 4/5 |
| Manager reported usefulness of recognition data | ≥ 4/5 |

---

## 4. Users & Personas

### Persona 1 — The Teammate (Primary)
> **"I want to feel seen for going above and beyond, and I want to celebrate my coworkers when they do too."**

- Works on the sales floor, freight, or specialty dept (golf, footwear, etc.)
- Limited access to personal devices while working (no BYOD policy on floor)
- Motivated by peer acknowledgment, team culture, and tangible rewards
- Will use a shared kiosk or iPad during a shift break or between tasks
- **Key needs:** Fast flow, no login friction, public celebration moment

---

### Persona 2 — The Store Manager (Secondary)
> **"I want to build a culture where teammates feel valued, and I want to know who's stepping up so I can develop them."**

- Responsible for team morale, scheduling, performance conversations
- Wants aggregate visibility — not micromanagement
- Uses a workstation or back-office PC
- **Key needs:** Dashboard summary by teammate/dept, trend over time, ability to amplify recognition

---

### Persona 3 — The Department Captain (Secondary)
> **"I'm a team leader but not a manager — I notice great work and want to celebrate it within my department."**

- Newer role at DSG; acts as a peer leader within a department
- Gives kudos more frequently than average teammates
- May want a way to see department-level recognition
- **Key needs:** Same core flow as teammates; no special permissions needed for prototype

---

## 5. User Stories & Acceptance Criteria

### Epic 1: Give Kudos (Kiosk Flow)

---

**US-01 — Identify Myself**
> As a teammate, I want to quickly identify myself at the kiosk so the kudos is attributed to me.

**Acceptance Criteria:**
- [ ] User can search for their name by typing first name or employee number
- [ ] Results are filtered to teammates at this store only
- [ ] Selection is confirmed with name + avatar displayed
- [ ] No password required — identity is lightweight (this is peer recognition, not a secure transaction)
- [ ] If user is not found, they can continue as "Anonymous" or see a help prompt

---

**US-02 — Choose Who to Recognize**
> As a teammate, I want to search for and select the coworker I want to recognize.

**Acceptance Criteria:**
- [ ] Search by first name or last initial
- [ ] Results display: first name + last initial + department + avatar (PII-safe)
- [ ] Cannot select yourself
- [ ] Selecting a teammate shows their current kudos count and top badge as light social proof

---

**US-03 — Choose a Kudos Category**
> As a teammate, I want to pick a category that best describes why I'm recognizing this person.

**Acceptance Criteria:**
- [ ] Exactly 5 categories are presented as large icon tiles (touch-friendly)
- [ ] Categories are:
  - 🏆 **Above & Beyond** — Went the extra mile
  - 🤝 **Team Player** — Always has the team's back
  - 💡 **Problem Solver** — Found a creative fix
  - ❤️ **DSG Values** — Embodied our mission
  - 🚀 **Customer First** — Delivered an exceptional customer experience
- [ ] One category must be selected to proceed
- [ ] Selected category is visually highlighted

---

**US-04 — Add a Personal Message**
> As a teammate, I want to optionally add a short personal message to make the kudos more meaningful.

**Acceptance Criteria:**
- [ ] Message field is optional (not required to submit)
- [ ] Character limit: 140 characters
- [ ] Profanity filter is applied before submission
- [ ] Placeholder text is encouraging: e.g., "Tell them why they're awesome..."

---

**US-05 — Submit & Celebrate**
> As a teammate, I want a satisfying confirmation when I submit my kudos so I know it went through and feel good about sending it.

**Acceptance Criteria:**
- [ ] Tapping "Send Kudos" triggers a full-screen celebration animation (confetti, DSG brand colors)
- [ ] Confirmation shows: recipient name, category icon, and message preview
- [ ] Kudos appears on the Live Wall display within 5 seconds
- [ ] Kiosk returns to idle/screensaver state after 5 seconds
- [ ] Recipient's points total updates immediately

---

**US-06 — Daily Send Limit**
> As the system, I want to prevent a teammate from sending unlimited kudos in a day to keep recognition meaningful.

**Acceptance Criteria:**
- [ ] Each teammate is limited to **3 kudos given per day** (resets at midnight local time)
- [ ] When limit is reached, a friendly message explains: "You've given your 3 kudos for today — come back tomorrow!"
- [ ] Limit counter is visible during the flow: "2 of 3 kudos remaining today"
- [ ] Cannot give the same person kudos more than once per day

---

### Epic 2: Live Recognition Wall (Display View)

---

**US-07 — Ambient Kudos Feed**
> As a store, I want an always-on display showing recent kudos so the whole team sees recognition happening in real time.

**Acceptance Criteria:**
- [ ] Display auto-cycles through the 10 most recent kudos (newest first)
- [ ] Each card shows: recipient name (first + last initial), giver name (first + last initial), category icon + label, message (if provided), time since posted
- [ ] New kudos trigger a brief highlight / "flash" animation when they appear
- [ ] Display works without any interaction — pure read-only view
- [ ] Refreshes automatically (no manual reload needed)

---

**US-08 — Leaderboard Snapshot**
> As a teammate, I want to see a weekly leaderboard on the display so I know who's being recognized most.

**Acceptance Criteria:**
- [ ] Sidebar or footer panel shows top 5 kudos recipients for the current week
- [ ] Displayed as: rank, name (first + last initial), kudos count, top badge icon
- [ ] Resets every Monday at midnight
- [ ] Ties broken alphabetically

---

### Epic 3: Teammate Profile & Rewards

---

**US-10 — Teammate Profile Page**
> As a teammate, I want to see my own profile with my kudos history, points total, and badges earned.

**Acceptance Criteria:**
- [ ] Profile shows: name, avatar, department, total kudos received, total kudos given, current points balance, badges earned
- [ ] Kudos history list shows last 20 kudos received (category + message + giver + date)
- [ ] Points balance shows progress toward next reward tier
- [ ] Accessible from kiosk after identifying yourself

---

**US-11 — Points System**
> As a teammate, I want to earn points when I receive kudos so I can work toward a reward.

**Acceptance Criteria:**
- [ ] Each kudos received = **1 point**
- [ ] Points are cumulative and do not reset (unlike the weekly leaderboard)
- [ ] Points balance is always visible on the profile page

---

**US-12 — Badges & Avatar Identity**
> As a teammate, I want to earn badges that show on my profile so others can see what kind of teammate I am.

**Acceptance Criteria:**
- [ ] Badge types:
  - **Rising Star** — Received first kudos
  - **Team Player** — Received 5+ kudos in "Team Player" category
  - **Customer Champion** — Received 5+ kudos in "Customer First" category
  - **Problem Solver** — Received 3+ kudos in "Problem Solver" category
  - **Values Leader** — Received kudos in all 5 categories
  - **Recognition Champion** — Gave 10+ kudos (rewards giving, not just receiving)
- [ ] Badges display as icon stickers on the teammate's avatar (football helmet sticker visual metaphor)
- [ ] Most recently earned badge is highlighted
- [ ] Badges are visible to others on the teammate search/selection screen

---

### Epic 4: Manager Dashboard

---

**US-14 — Manager Recognition Overview**
> As a manager, I want a dashboard showing who is giving and receiving kudos so I can coach and develop my team.

**Acceptance Criteria:**
- [ ] Accessible via manager login (separate credential from teammate kiosk)
- [ ] Shows: total kudos given this week/month, top 10 recipients, top 5 givers
- [ ] Breakdown by department
- [ ] Filter by date range (this week, this month, all time)
- [ ] Individual teammate drill-down: full kudos history for any teammate

---

**US-15 — Manager Spotlight / Amplify**
> As a manager, I want to amplify a standout kudos to feature it on the Live Wall so the whole store sees it.

**Acceptance Criteria:**
- [ ] Manager can mark any kudos as "Spotlighted"
- [ ] Spotlighted kudos appear with a special visual treatment on the Live Wall (gold border, featured placement)
- [ ] Max 1 active spotlight at a time
- [ ] Spotlight expires after 24 hours automatically

---

## 6. UX Flow Diagrams

### 6.1 Kiosk Give Kudos Flow

```
┌─────────────────────────────────┐
│    IDLE / LIVE WALL DISPLAY     │
│  (screensaver — auto-cycling)   │
│           [QR Code]             │
└──────────────┬──────────────────┘
               │ tap anywhere
               ▼
┌─────────────────────────────────┐
│        WHO ARE YOU?             │
│  [Search name or employee #]    │
│                                 │
│  ┌──────────────────────────┐   │
│  │ 🔍  Type your name...    │   │
│  └──────────────────────────┘   │
│                                 │
│  [ Skip / Go Anonymous ]        │
└──────────────┬──────────────────┘
               │ select self
               ▼
┌─────────────────────────────────┐
│     WHO ARE YOU RECOGNIZING?    │
│  [Search teammate name]         │
│                                 │
│  ┌─────────────────────────┐    │
│  │ Jordan T.  · Footwear   │    │
│  │ ⭐ Team Player  · 24 pts│    │
│  └─────────────────────────┘    │
│  ┌─────────────────────────┐    │
│  │ Alex M.   · Golf        │    │
│  └─────────────────────────┘    │
└──────────────┬──────────────────┘
               │ select teammate
               ▼
┌─────────────────────────────────┐
│        WHY ARE THEY AWESOME?    │
│                                 │
│  ┌──────┐ ┌──────┐ ┌──────┐    │
│  │  🏆  │ │  🤝  │ │  💡  │    │
│  │Above │ │Team  │ │Prob. │    │
│  │& Bey.│ │Player│ │Solver│    │
│  └──────┘ └──────┘ └──────┘    │
│         ┌──────┐ ┌──────┐      │
│         │  ❤️  │ │  🚀  │      │
│         │ DSG  │ │Cust. │      │
│         │Value │ │First │      │
│         └──────┘ └──────┘      │
│                                 │
│  [ + Add a message (optional) ] │
│                                 │
│       [ SEND KUDOS 🎉 ]         │
└──────────────┬──────────────────┘
               │ submit
               ▼
┌─────────────────────────────────┐
│   🎉  KUDOS SENT!  🎉           │
│                                 │
│   You recognized Jordan T.      │
│   for being a Team Player!      │
│                                 │
│   They just earned 10 points.   │
│                                 │
│  [ returning to home in 5s... ] │
└─────────────────────────────────┘
```

### 6.2 Live Wall Display Layout

```
┌──────────────────────────────────────────────────────────────────┐
│  🏅 DSG KUDOS WALL                           Week of May 13      │
├───────────────────────────────────────┬──────────────────────────┤
│                                       │  🏆 THIS WEEK'S TOP 5   │
│  ┌─────────────────────────────────┐  │                          │
│  │ 🤝  TEAM PLAYER                 │  │  1. Jordan T.    ████ 8  │
│  │                                 │  │  2. Alex M.      ███  6  │
│  │  Sam K. recognized Jordan T.   │  │  3. Sam K.       ██   4  │
│  │                                 │  │  4. Riley P.     ██   3  │
│  │  "Covered my department during  │  │  5. Casey W.     █    2  │
│  │   the rush — saved the day!"   │  │                          │
│  │                        2m ago  │  ├──────────────────────────┤
│  └─────────────────────────────────┘  │                          │
│                                       │  📱 GIVE KUDOS           │
│  ┌─────────────────────────────────┐  │                          │
│  │ 🚀  CUSTOMER FIRST              │  │   [  QR CODE IMAGE  ]    │
│  │                                 │  │                          │
│  │  Riley P. recognized Alex M.   │  │  Scan to recognize a     │
│  │                                 │  │  teammate right now      │
│  │  "Best shoe fitting I've ever   │  │                          │
│  │   seen. Customer was thrilled" │  │                          │
│  │                       15m ago  │  │                          │
│  └─────────────────────────────────┘  │                          │
└───────────────────────────────────────┴──────────────────────────┘
```

---

## 7. Data Model

### Entities

```
Teammate
├── id (UUID)
├── firstName
├── lastInitial
├── employeeNumber
├── department
├── storeId
├── avatarUrl
├── pointsBalance
├── pointsLifetime
├── createdAt

Kudos
├── id (UUID)
├── giverId → Teammate.id (nullable for anonymous)
├── recipientId → Teammate.id
├── storeId
├── category (enum: ABOVE_BEYOND | TEAM_PLAYER | PROBLEM_SOLVER | DSG_VALUES | CUSTOMER_FIRST)
├── message (string, optional, max 140 chars)
├── isSpotlighted (boolean)
├── createdAt

Badge
├── id (UUID)
├── teammateId → Teammate.id
├── badgeType (enum)
├── earnedAt

RewardClaim
├── id (UUID)
├── teammateId → Teammate.id
├── rewardType
├── claimCode (unique)
├── pointsRedeemed
├── claimedAt
├── redeemedAt (nullable — set when manager marks as redeemed)

DailyKudosLimit
├── giverId → Teammate.id
├── date (date)
├── countGiven (max 3)
```

---

## 8. Screen Inventory

| Screen | Surface | Auth Required | Priority |
|---|---|---|---|
| Live Wall / Idle Display | Kiosk / TV | None | P0 |
| Identify Yourself | Kiosk | None (name search) | P0 |
| Choose Recipient | Kiosk | Soft (identified) | P0 |
| Choose Category + Message | Kiosk | Soft (identified) | P0 |
| Kudos Confirmation / Celebration | Kiosk | Soft (identified) | P0 |
| Daily Limit Reached | Kiosk | Soft (identified) | P0 |
| Teammate Profile | Kiosk / Mobile | Soft (identified) | P1 |
| Reward Redemption | Kiosk / Mobile | Soft (identified) | P1 |
| Manager Dashboard | Web / Back-office | Manager login | P1 |
| Manager Spotlight Controls | Web / Back-office | Manager login | P2 |

---

## 9. Tech Stack

### Core Stack

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | Full-stack, AKS-ready, Server + Client Components, API Routes |
| **Language** | TypeScript | Type safety, better team DX |
| **Styling** | Tailwind CSS | Utility-first, configured with DSG brand tokens from Figma style guide |
| **Components** | shadcn/ui | Accessible, composable, fully owned in codebase — no black-box library |
| **Database** | Supabase (Postgres) | Free tier, great Next.js integration, real-time built in |
| **Real-time** | Supabase Realtime | Live Wall subscribes to `kudos` table via WebSocket — zero extra infra |
| **Auth** | None (soft ID via name search) | Minimize friction for teammates on kiosk |
| **Manager Auth** | Hardcoded PIN (prototype) → Azure AD / Entra ID (production) | Simple now, upgradeable later |
| **Containerization** | Docker — multi-stage build, Next.js `standalone` output | AKS-ready, lean image |
| **Package Manager** | pnpm | Fast installs, good monorepo support |
| **Linting / Format** | ESLint + Prettier | Standard Next.js defaults |
| **QR Code** | `qrcode` npm package | Static QR pointing to `/give` route |

### Deployment & Hosting

- **Local / Demo:** `next dev` or `docker run` on-machine for hackathon presentation
- **AKS-Ready architecture:**
  - `output: 'standalone'` in `next.config.js` for lean Docker image
  - Environment variables via Kubernetes `ConfigMap` + `Secret` (Supabase URL, anon key)
  - `/api/health` endpoint for AKS liveness/readiness probes
  - Stateless app server — all state in Supabase, horizontal scaling works without sticky sessions

### Rendering Strategy

| Surface | Next.js Pattern | Reason |
|---|---|---|
| Live Wall display | Server Component + Supabase Realtime client subscription | Fast initial load, real-time updates |
| Kiosk give-kudos flow | Client Components | Interactive, touch-driven, step-by-step state |
| Teammate profile | Server Component (initial data) + Client (points animation) | Fast paint, then hydrate |
| Manager dashboard | Server Component | Data-heavy, no interactivity needed |
| API (kudos submit, points, leaderboard) | Next.js API Routes (`/app/api/...`) | Lightweight backend, same deployment unit |

### Post-Hackathon Upgrade Path

| Concern | Solution |
|---|---|
| Manager auth | NextAuth.js + Azure AD / Entra ID (DSG SSO) |
| Supabase hosting | Self-hosted Supabase on AKS or Azure Postgres + custom Realtime |
| Secrets management | Azure Key Vault → Kubernetes External Secrets Operator |
| CI/CD | GitHub Actions → Docker build → push to ACR → deploy to AKS |
| Ingress | NGINX Ingress Controller + Azure DNS |

---

## 10. Non-Functional Requirements

| Requirement | Detail |
|---|---|
| **PII / Privacy** | Only first name + last initial displayed publicly. No personal contact info exposed. |
| **Profanity Filtering** | All message text filtered before storage and display. |
| **Accessibility** | Touch targets ≥ 44px. High contrast text. Large font sizes for kiosk use. |
| **Performance** | Live Wall must refresh within 5 seconds of new kudos submission. |
| **Browser Support** | Latest Chrome (kiosk), Safari Mobile (QR scan flow). |
| **Offline Graceful** | If network drops, show a friendly error rather than a broken state. |

---

## 11. Out of Scope (v1 Prototype)

- Integration with DSG POS, PDT, or HRIS systems
- Push / SMS notifications to personal devices
- CSAT / sales metric-triggered kudos suggestions
- Multi-store leaderboards
- Wearable / IoT integrations
- Admin user management UI (seed data manually for prototype)

---

## 12. Open Questions

| # | Question | Owner | Status |
|---|---|---|---|
| 1 | What is the exact daily kudos limit? (Proposed: 3/day) | Product | Open |
| 2 | Does giving kudos also earn the giver points? (Proposed: No for v1) | Product | Open |
| 3 | What prizes are available for Gold tier redemption? | Business | Open |
| 4 | Will the Live Wall display run on existing store TVs, or dedicated iPads? | IT/Store Ops | Open |
| 5 | Is "Anonymous" sending allowed, or must all kudos be attributed? | Product | Open |
| 6 | Does the manager dashboard require SSO / existing DSG auth? | Engineering | Open |

---

## 13. Appendix — DSG Kudos Categories Reference

| Category | Icon | Tagline | Example Recognition |
|---|---|---|---|
| Above & Beyond | 🏆 | "You went the extra mile" | Stayed late to help a customer, covered another dept |
| Team Player | 🤝 | "You've always got our back" | Covered a break, helped with a difficult return |
| Problem Solver | 💡 | "You found a way" | Fixed a stocking issue, resolved a customer complaint creatively |
| DSG Values | ❤️ | "You live our mission" | Demonstrated that sports change lives in a visible way |
| Customer First | 🚀 | "You delivered excellence" | Exceptional fitting, went above and beyond for a customer |

---

*PRD prepared for DSG Hackathon — May 13, 2026*
*Team: [Add team name]*
