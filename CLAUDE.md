# Product Requirements Document: In-Store Recognition Kudos App

**Status:** Draft
**Last Updated:** May 13, 2026
**Stakeholders:** Store Operations, Engineering, Design, People Team

---

## 1. Executive Summary

At Dick's Sporting Goods (DSG), store teammates deliver exceptional moments every day — helping a runner find the right shoe, jumping in to solve a stocking issue, or going the extra mile for a customer. Today, that great work often goes unnoticed beyond a quick verbal "thanks," and there is no consistent, visible way for teammates to celebrate each other.

The **In-Store Recognition Kudos App** is a lightweight internal tool that lets teammates publicly recognize peers for great service, strong teamwork, or demonstrating DSG values. Recognition is surfaced on a shared in-store display (the employee-area TV), turning everyday acts of excellence into visible, contagious culture moments — and giving store managers a real signal layer for coaching and development conversations.

This PRD covers the working prototype to be designed, spec'd, and built as part of the current training cohort, with a path to graduate into a piloted production tool.

---

## 2. Problem Statement

Store teammates do great work every day, but that work largely goes unrecognized in a structured, visible way. The lack of a shared recognition mechanism creates several downstream issues:

- **Teammates feel unseen.** Verbal thanks fade quickly and rarely travel beyond the people present in the moment.
- **Managers lack visibility.** Without a system that captures peer recognition, managers miss signals about who is stepping up, mentoring others, or living the brand values — signals that should feed coaching, development, and promotion conversations.
- **Culture stays implicit.** Best-in-class behaviors aren't reinforced or celebrated in a way that other teammates can see and emulate.

This is a culture and engagement problem, not a workflow problem. The opportunity is to make appreciation easy, visible, and consistent.

---

## 3. Goals & Objectives

**Primary Goal:** Make peer recognition fast, visible, and habitual in DSG stores.

**Secondary Goals:**
1. Give store managers a lightweight signal layer for coaching and development conversations.
2. Reinforce DSG values by celebrating the behaviors that exemplify them.
3. Drive teammate engagement and retention through a stronger sense of being seen.

**Non-Goals (this release):**
- Replacing formal performance reviews or HR systems of record.
- Monetary rewards or any tie to compensation.
- Customer-facing recognition.

---

## 4. User Personas

### Primary — Store Teammate ("The Recognizer / Recognized")
- Front-line employee at a DSG store.
- May or may not have a DSG email address.
- Limited access to dedicated devices; stores under the new operating model have few PDTs.
- Wants to feel that their effort matters and to lift up peers.
- Time-constrained — needs to give a kudos in under 30 seconds between customer interactions.

### Primary — Store Manager / Lead ("The Culture Coach")
- Responsible for store culture, performance, and teammate development.
- Wants visibility into who is consistently going above and beyond.
- Wants signal for coaching, recognition rounds, and promotion conversations.
- Needs assurance that recognition is fair and not weaponized (no shaming, no inappropriate content).

### Secondary — District / Regional Leadership
- Wants aggregate signal on culture health across stores.
- Out of scope for the prototype; considered for future phases.

---

## 5. User Stories & Requirements

### Epic 1 — Giving Kudos

**US-1.1** As a store teammate, I want to quickly select a peer and send them a kudos, so that I can recognize good work in the moment without disrupting my shift.
- Submission flow is completable in under 30 seconds.
- Recipient selection uses the current store roster — no free-text typing of names.
- A kudos includes a short message (recommended 20–200 characters).
- Submitter can attach a category tag (e.g., "Great Service," "Teamwork," "Lived a DSG Value").

**US-1.2** As a store teammate, I want to give a kudos without needing to authenticate, so that the friction of logging in doesn't stop me mid-shift.
- For the prototype, formal auth is not required to submit.
- A lightweight method exists to associate the submission with a sender (e.g., roster pick) so submissions are attributable to managers but not anonymous to the system.

**US-1.3** As a store teammate, I want my message to be checked for profanity, PII, and gibberish before it's published, so that the wall stays positive and credible.
- Submissions containing profanity are blocked at submit with a clear, non-punitive message.
- Submissions are scanned for PII (phone numbers, addresses, SSN-like patterns, full names beyond the recipient) and rejected.
- Submissions with low message coherence (random characters, keyboard mashing) are rejected.

### Epic 2 — Seeing Kudos

**US-2.1** As a store teammate, I want to see kudos for myself and others on a shared display in the employee area, so that recognition feels real and contagious.
- A TV-mode view rotates through recent kudos as the main interface.
- Display refreshes at least daily; ideally near real-time as new kudos land.
- Each card shows the recipient name, the message, and the category tag.

**US-2.2** As a store teammate, I want to scan a QR code on the TV to submit a kudos from my own device, so that I don't need a dedicated PDT or kiosk to participate.
- QR code on the in-store display routes to the submission web view.
- Submission flow is mobile-optimized.
- No app install is required for the prototype.

**US-2.3** As a store teammate, I want a sports-ticker-style scoreboard view, so that the whole store can see what's happening and the experience feels on-brand for DSG.
- Recent kudos cycle on the display.
- A daily refresh resets the headline view; older kudos remain accessible but de-emphasized.
- The scoreboard is visible to all teammates in the employee area.

### Epic 3 — Manager Visibility & Coaching

**US-3.1** As a store manager, I want a performance page/dashboard that shows which teammates are giving and receiving kudos, so that I can spot positive trends and use them in coaching conversations.
- Manager view shows aggregate views of received and given kudos.
- Manager view surfaces recurring positive behaviors by category tag.
- Top performers are celebrated, but no bottom-of-list ranking is exposed — the design must not shame lower-volume teammates.

**US-3.2** As a store manager, I want to collect insights on positive behavioral trends, so that I can use them as coaching opportunities for other teammates.
- Trends are surfaced by category (e.g., a store-wide spike in "Teamwork" kudos).
- Individual high-frequency behaviors can be referenced in coaching conversations.
- The dashboard reframes recognition data as coaching input, not as a leaderboard.

**US-3.3** As a store manager, I want to set guardrails on how many kudos a single teammate can give per day, so that the signal stays meaningful and isn't gamed.
- Configurable per-teammate daily kudos cap (default TBD — see Open Questions).
- Cap enforcement returns a friendly message at submit time.

### Epic 4 — Gamification & Rewards

**US-4.1** As a store teammate, I want to earn badges as I receive recognition, so that there's a tangible, fun marker of contribution — a "sticker on your helmet."
- A starter set of badges is defined (e.g., First Kudos, Teamwork Champ, Customer Hero).
- Badges appear on the teammate's recognition card on the TV view.

**US-4.2** As a store teammate, I want a printable certificate for milestone recognition, so that I have something I can physically take away.
- A milestone threshold (e.g., 10 kudos received) generates a downloadable, DSG-branded certificate.
- Milestone events are also celebrated on the TV view.

**US-4.3** As a store manager, I want to optionally run a contest tied to kudos (e.g., a monthly theme), so that I can spike engagement around specific behaviors.
- Contests are configurable at the store level.
- Contest results respect the no-shaming principle — winners are celebrated, non-winners are not ranked.

### Epic 5 — Notifications

**US-5.1** As a store teammate, I want to be notified when I receive a kudos, so that I feel the recognition close to when it was given.
- Email notification fires when a kudos is received, for teammates who have a DSG email.
- Notification content is summarized — does not require clicking through to be meaningful.

**US-5.2** As a teammate without a DSG email, I still want to know when I've been recognized.
- The TV view is treated as the primary recognition surface, not email.
- Managers receive a digest they can use to call out recognition in store huddles.
- A future phase may explore SMS or app-based notifications.

---

## 6. Success Metrics

The prototype will be evaluated using a HEART-style framework, with a single North Star metric for the pilot.

**North Star:** Weekly Active Recognizers — number of unique teammates per store who send at least one kudos in a 7-day window.

| Category | Metric | Target (pilot store, 30 days) |
|---|---|---|
| Adoption | % of teammates who have sent ≥1 kudos | ≥ 60% |
| Engagement | Kudos given per active teammate per week | ≥ 2 |
| Retention | % of teammates who give kudos in week 1 and again in week 4 | ≥ 50% |
| Happiness | Teammate survey: "I feel recognized at work" (5-pt scale) | +0.5 vs. baseline |
| Task Success | % of submissions that complete without error or moderation block | ≥ 95% |
| Quality | % of submissions blocked for profanity / PII / gibberish | < 3% |
| Manager Value | Managers reporting they used kudos data in a coaching conversation | ≥ 3 per manager / month |

---

## 7. Scope

### In Scope (Prototype)
- Submission flow via QR code → mobile web view.
- TV-mode shared display for the employee area.
- Roster-based recipient selection sourced from Lineup (Homeplate).
- Profanity, PII, and coherence filtering on submissions.
- Per-teammate daily kudos cap.
- Manager dashboard with received/given aggregates and category-tag trends.
- Basic badge system and milestone certificates.
- Email notifications for teammates with DSG email.
- Single-store pilot configuration.

### Out of Scope (this release; candidates for future phases)
- Native mobile app.
- Authentication / SSO — deferred (auth not needed immediately).
- Monetary rewards or HRIS / compensation integration.
- Customer-facing recognition or external social sharing.
- District- or regional-level rollups.
- Multi-language support.
- Push notifications and SMS.
- Deep Bring-Your-Own-Device integration. BYOD has known legal/labor constraints — teammates must be clocked in to use DSG apps on personal devices. The QR-code-to-public-web pattern is the deliberate workaround for the prototype.

---

## 8. Technical Considerations

### Architecture (high-level)
- **Frontend:** mobile-optimized submission web view; separate TV-mode display view; manager dashboard view.
- **Backend:** lightweight API for submissions, roster lookup, moderation, and aggregation.
- **Data store:** submissions, roster snapshot, badges, daily counters.
- **Source control:** GitHub code repository, shared with the engineering org.

### Integrations
- **Lineup Service (Homeplate):** API integration to source the store roster. Open decision: live API call vs. periodically generated roster snapshot. Recommendation for the prototype is a daily snapshot to minimize coupling and reduce roster-fetch load on every submission.
- **Email:** existing DSG transactional email infrastructure for recipient notifications.

### Moderation
- Profanity filter (deny-list plus light scoring is acceptable for the prototype).
- PII detection blocks phone numbers, addresses, SSN-like patterns, and full names beyond the recipient.
- Coherence check rejects messages below a minimum character-class and length threshold to filter keyboard mashing.

### Observability
- Submission attempts, successes, and moderation rejections are logged.
- Aggregations refresh at least daily.
- Reporting hooks support the manager dashboard and surface coaching opportunities (Epic 3).

### Security & Privacy
- No customer data is involved.
- Teammate names and (optionally) job role are the only PII in the system; access is least-privilege.
- Manager dashboard is scoped to the manager's own store.
- Profanity, gibberish, and PII filters are applied to all free-text fields, with explicit protections around teammate personal information visibility.

### Device Strategy
- **Primary submission path:** QR code on the in-store TV → personal device → mobile web. This sidesteps the BYOD-must-be-clocked-in constraint by treating the submission tool as a public web form rather than a DSG app on a personal device.
- **Secondary submission path:** an iPad in the employee area, if a store has one available.
- **Display:** the employee-area TV runs the dedicated display view in a persistent browser session.
- **No PDT dependency** — stores under the new operating model have few PDTs, and the design must not assume them.

---

## 9. Design & UX Requirements

- **Tone:** energetic, sports-inspired, on-brand with DSG. Sports-ticker styling for the TV view.
- **Speed:** submission flow optimized for under 30 seconds end-to-end.
- **Mobile-first:** submission web view sized for one-handed phone use.
- **TV view:** readable across the employee area — large type, high contrast, auto-rotating cards.
- **Accessibility:** WCAG 2.1 AA color contrast across all views; submission flow keyboard-navigable.
- **Positive framing:** the manager dashboard celebrates top performers without surfacing a "bottom of the list." Trend views focus on positive behaviors, never on gaps.
- **Empty states:** the TV view should have a welcoming "be the first to give a kudos today" state.

---

## 10. Timeline & Milestones

Aligned with the training cohort cadence.

| Milestone | Target |
|---|---|
| PRD review & sign-off | End of week 1 |
| Design wireframes (submission, TV view, dashboard) | End of week 2 |
| Prototype build complete | End of week 3 |
| Internal demo to training cohort | End of training program |
| Pilot store identified | Post-training |
| 30-day pilot | Following pilot store identification |

---

## 11. Risks & Mitigation

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Low submission volume after launch novelty fades | Medium | High | Daily refresh cadence, badges, manager prompts in store huddles |
| Kudos used to shame or single people out | Low | High | Profanity/PII filters, no bottom-of-list ranking, daily caps, manager escalation path |
| BYOD legal/labor concerns block adoption | Medium | Medium | QR-to-public-web pattern avoids "DSG app on personal device" framing |
| Roster data is stale or wrong | Medium | Medium | Daily roster snapshot from Lineup; surface a "not seeing your teammate?" path to managers |
| Teammates without DSG email feel left out of notifications | High | Medium | TV display is the primary surface, not email; manager handoff for milestone recognition |
| Gaming the system (reciprocal kudos pacts) | Medium | Low | Daily caps and trend monitoring in the manager dashboard |
| TV display becomes background noise | Medium | Medium | Sports-ticker refresh cadence, category rotation, and tie-ins to store huddles |

---

## 12. Dependencies & Assumptions

### Dependencies
- Access to Lineup (Homeplate) roster data via API or scheduled export.
- GitHub repository provisioned for the team.
- Pilot store identified with a usable employee-area TV and reliable Wi-Fi.
- Email-sending infrastructure available for recipient notifications.

### Assumptions
- Auth can be deferred for the prototype without creating an unacceptable abuse vector, given the daily cap and moderation layer.
- Teammates carry personal smartphones during shifts and are willing to scan a QR code (no install required).
- A daily roster snapshot is acceptable for the prototype rather than a live lookup on every submission.
- Store managers are willing to act as the human safety net for edge cases (disputes, missed teammates, hardware issues).
- The new stores operating model includes a fixed TV location in the employee area where this can run persistently.

---

## 13. Open Questions

1. **Sender identity:** if auth is deferred, what's the lightest-weight way to attribute a submission to a sender — pick from roster, store-specific PIN, or something else?
2. **Daily cap:** what is the right default for daily kudos per teammate — 3, 5, or 10?
3. **Badges:** what is the starter badge set and what are the thresholds for each?
4. **Certificate format:** printable PDF only, or also a shareable image?
5. **Manager scope:** does a manager's dashboard cover only direct reports, the whole store, or both views?
6. **Pilot store:** which store(s), and over what period? Who owns success-criteria sign-off?
7. **Data retention:** how long are kudos kept in the system, and what is the archival policy?
8. **Multi-store future state:** what does the rollup view look like for district leaders, and does that change the data model now?

---

*This document is a working draft and will be updated as the prototype progresses.*
