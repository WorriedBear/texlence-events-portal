# TeXLence Events Portal
## Product Requirements Document (PRD)

**Prepared for:** Prometheus — The Technology Committee, XLRI Jamshedpur
**Document Owner:** Product Vertical, Prometheus
**Version:** 1.0
**Status:** Draft for Engineering Handoff

---

## 1. Executive Summary

TeXLence Events Portal is a lightweight, student-facing web application that acts as the single source of truth for every event happening on the XLRI campus. Today, a student who wants to know "what's happening this week" has to piece the answer together from five different WhatsApp groups, a handful of Instagram stories, a couple of forwarded emails, and word of mouth in the hostel corridor. None of these channels are searchable, none of them tell the student what they've already signed up for, and all of them assume the student caught the message before it scrolled out of view.

TeXLence solves this by giving every event — academic, cultural, sports, or committee-run — a single, structured, discoverable listing. Students can browse and filter events by category, club, or date; register in a couple of clicks; and see everything they've registered for in one "My Events" dashboard. The MVP deliberately avoids a login system and a backend database, using browser Local Storage to keep the engineering scope small enough to ship in a single semester, while still solving the core discovery and tracking problem for the vast majority of use cases.

The product is scoped as a **read-heavy, browse-and-track MVP**, not a full event-management suite. It is not trying to replace the organizing committee's internal coordination tools (like Google Forms for actual registration capture in v1) on day one — it is trying to fix the *discovery and recall* problem, which is the highest-frequency pain point for the largest number of students, at the lowest possible engineering cost. Success for this MVP is not "every feature a mature events platform has"; it is "a student stops missing events they would have wanted to attend."

---

## 2. Problem Statement

### 2.1 Current User Problem

XLRI runs a very high volume of events across academic committees, cultural clubs, sports leagues, and student-run competitions — often several in a single week. There is no canonical place a student can go to see all of them at once, understand what each one is about, and register without hunting down a form buried in a chat thread from three days ago.

### 2.2 Current Workflow (As-Is)

1. A committee creates an event and decides to publicize it.
2. The announcement is posted independently to a WhatsApp batch group, an Instagram story/post, and sometimes an email.
3. Students who happen to be online at the right moment see it; everyone else has to be told by a friend or scroll back through the chat history.
4. Registration is usually a Google Form link buried inside the announcement text.
5. Once a student registers, there is no confirmation dashboard — they rely on memory, a screenshot, or a calendar reminder they set up manually.
6. As the week goes on, the original announcement is buried under unrelated chat messages and is effectively lost.

### 2.3 Pain Points

- **Fragmentation:** Event information lives in at least three disconnected channels with no cross-linking.
- **No searchability:** WhatsApp and Instagram are not built for "show me all events about finance this month."
- **No persistence:** Chat-based announcements decay in visibility within hours.
- **No personal record:** Students have no way to see, at a glance, which events they are already committed to — leading to double-booking or missed events.
- **No filtering by relevance:** A student interested only in sports events still has to wade through unrelated cultural and academic announcements.
- **Deadline blindness:** Registration deadlines are easy to miss because they are mentioned once, in passing, in a wall of text.

### 2.4 Business Impact (Impact on Prometheus / Organizing Committees)

- Lower registration numbers than an event's actual level of student interest would justify, purely due to poor visibility.
- Organizing committees spend disproportionate effort on repeated reminders and re-posts instead of on running the event.
- No shared, reusable infrastructure — every committee reinvents the announcement wheel each time.
- No visibility into aggregate student interest across events (which categories draw attention, which don't), so committees can't make data-informed decisions about what to run next.

### 2.5 Student Impact

- Missed events that a student would genuinely have wanted to attend.
- Anxiety and cognitive load from having to "remember to check" multiple channels.
- Wasted time re-searching for a form link a student knows they saw somewhere.
- A generally poorer sense of campus community, since students structurally can't see the full breadth of what's on offer.

---

## 3. Product Vision

**Vision statement:** *Every student at XLRI should be able to answer "what's happening on campus, and what have I signed up for" in under ten seconds, from one place.*

TeXLence is trying to become the default first stop for campus event discovery — not by replacing WhatsApp and Instagram as promotional channels (they remain useful for reach), but by giving those promotional pushes a durable, structured, searchable landing point to point back to.

### 3.1 Success Criteria (Product-Level, Directional for MVP)

- A visiting student can find a relevant event in under three interactions (land → filter/search → view details).
- A student can register for an event in two clicks or fewer from the event detail page.
- A student can answer "what am I registered for" without leaving the portal or relying on memory.
- Committees adopt the portal as their canonical listing link inside WhatsApp/Instagram posts, rather than only a Google Form link.

---

## 4. Target Users

### Persona 1 — "The Over-Committed Explorer"
- **Name:** Ananya Rao
- **Age:** 21
- **Programme:** BM (1st Year)
- **Goals:** Wants to attend as many events as possible in her first year to figure out which clubs and committees to commit to long-term.
- **Frustrations:** Constantly finds out about events *after* they've happened, from a friend's Instagram story. Has missed registration deadlines because the form link was buried in a group she muted.
- **Motivations:** FOMO-driven; values being "in the loop" and building a wide campus network early.
- **Technical proficiency:** High — comfortable with apps and web tools, but has zero patience for anything that takes more than a few taps.

### Persona 2 — "The Focused Specialist"
- **Name:** Rohit Mehra
- **Age:** 23
- **Programme:** PGDM (2nd Year)
- **Goals:** Only wants to know about finance and consulting-track events; treats his time as scarce and protects it aggressively for placement prep.
- **Frustrations:** Has to scroll past dozens of irrelevant cultural/sports posts to find the two events per month he actually cares about.
- **Motivations:** Efficiency and signal-to-noise ratio; wants filtering, not more content.
- **Technical proficiency:** Medium-high — will use a tool if it saves him time, will abandon it instantly if it doesn't.

### Persona 3 — "The Committee Coordinator" (internal/secondary user)
- **Name:** Priya Nair
- **Age:** 22
- **Programme:** PGDM (2nd Year), Core Member — Cultural Committee
- **Goals:** Wants her committee's events to get maximum visibility with minimum extra manual effort beyond what she already does for WhatsApp/Instagram.
- **Frustrations:** Has no way to see how many students have actually engaged with an announcement versus just seen it scroll by. Repeats the same reminder message five times because she has no confidence it landed.
- **Motivations:** Event turnout as a measure of her committee's success; wants credit for effort put into promotion.
- **Technical proficiency:** Medium — can use a simple event-submission flow but doesn't want to learn a full CMS.

### Persona 4 — "The Newcomer, Low-Context User"
- **Name:** Devansh Kulkarni
- **Age:** 20
- **Programme:** BM (1st Year), joined mid-semester via lateral transfer
- **Goals:** Trying to catch up on campus culture and find his footing socially.
- **Frustrations:** Isn't part of most of the WhatsApp groups yet, so is structurally excluded from most announcements.
- **Motivations:** Belonging; wants a low-friction way to see "what's normal here" without having to be socially embedded first.
- **Technical proficiency:** High, but has zero existing context on campus — the portal is his *first* touchpoint, not a supplement.

---

## 5. User Journey

### 5.1 Primary Journey — Discover and Register

```
[Land on Homepage]
        |
        v
[See Upcoming Events Grid / Countdown to Nearest Event]
        |
        v
[Search or Filter by Category / Date / Club]  <---+
        |                                          |
        v                                          |
[Browse Filtered Results] ----(no match, refine)---+
        |
        v
[Click Event Card] --> [Event Detail Page]
        |
        v
[Review: Description, Date, Venue, Deadline, Organizer]
        |
        v
[Click "Register"]
        |
        v
[Confirmation State Shown on Card + Detail Page]
        |
        v
[Event Added to "My Events" Dashboard]
        |
        v
[Student Returns Later --> Sees Reminder / Countdown in My Events]
```

### 5.2 Secondary Journey — Passive Recall

```
[Student opens portal days later, not actively looking for anything]
        |
        v
[Lands on "My Events" tab directly (persisted via Local Storage)]
        |
        v
[Sees countdown timers for registered events]
        |
        v
[Sees "Deadline approaching" indicator for a bookmarked-but-not-registered event]
        |
        v
[Clicks through to complete registration before deadline]
```

### 5.3 Tertiary Journey — Bookmark Without Committing

```
[Student finds an interesting event but is unsure of availability]
        |
        v
[Clicks "Bookmark" instead of "Register"]
        |
        v
[Event appears under "Saved" in My Events, distinct from "Registered"]
        |
        v
[Student revisits closer to the deadline to decide]
```

---

## 6. User Stories

Each story includes **Priority** (Must / Should / Could), **Acceptance Criteria**, and **Business Value**.

**1.** As an XLRI student, I want to search events by keyword, so that I can quickly find an event I already heard about by name.
- *Priority:* Must
- *Acceptance Criteria:* Search bar filters the event grid in real time as the user types; matches event title and description.
- *Business Value:* Removes the single biggest source of drop-off — not being able to relocate an event.

**2.** As an XLRI student, I want to filter events by category, so that I only see events relevant to my interests.
- *Priority:* Must
- *Acceptance Criteria:* Category filter chips (e.g., Academic, Cultural, Sports, Competitions) toggle visible results; multiple categories can be selected at once.
- *Business Value:* Directly serves the "Focused Specialist" persona and reduces perceived clutter.

**3.** As an XLRI student, I want to filter events by date range, so that I can plan around exams or travel.
- *Priority:* Should
- *Acceptance Criteria:* Date range picker or quick chips ("This Week," "This Month") update the visible grid.
- *Business Value:* Supports planning behavior, increasing likelihood of attendance.

**4.** As an XLRI student, I want to see a countdown timer on upcoming events, so that I feel urgency around registration deadlines.
- *Priority:* Must
- *Acceptance Criteria:* Each event card and detail page shows a live countdown to the registration deadline (or event start if no deadline is set).
- *Business Value:* Directly reduces missed deadlines, the #2 stated pain point.

**5.** As an XLRI student, I want to register for an event in one click from the event card, so that I don't have to navigate away to commit.
- *Priority:* Must
- *Acceptance Criteria:* A "Register" button on the card updates state immediately without a full page reload.
- *Business Value:* Minimizes friction, directly increasing registration completion rate.

**6.** As an XLRI student, I want to view full event details before registering, so that I can make an informed decision.
- *Priority:* Must
- *Acceptance Criteria:* Clicking a card opens a detail page/modal with description, venue, organizer, date, time, deadline, and category.
- *Business Value:* Reduces no-shows caused by incomplete information.

**7.** As an XLRI student, I want to see all events I've registered for in one dashboard, so that I never lose track of my commitments.
- *Priority:* Must
- *Acceptance Criteria:* "My Events" page lists all registered events, sorted by date, persisted across sessions via Local Storage.
- *Business Value:* Directly solves the "students forget which events they registered for" problem stated in the brief.

**8.** As an XLRI student, I want to bookmark an event without registering, so that I can decide later without losing track of it.
- *Priority:* Should
- *Acceptance Criteria:* A separate "Save" action distinct from "Register"; saved events appear in a separate tab within My Events.
- *Business Value:* Captures interest even when a student is not ready to commit, increasing eventual conversion.

**9.** As an XLRI student, I want to un-register from an event, so that I can correct a mistake or change my plans.
- *Priority:* Must
- *Acceptance Criteria:* A visible "Cancel Registration" action on the event card/detail and My Events page; state updates immediately.
- *Business Value:* Builds trust in the tool — users won't commit to it if they can't undo actions.

**10.** As an XLRI student, I want my registrations to persist after I close and reopen my browser, so that I don't lose my data.
- *Priority:* Must
- *Acceptance Criteria:* All registration/bookmark state is written to Local Storage and correctly rehydrated on page load.
- *Business Value:* Core reliability requirement — without this, the entire value proposition collapses.

**11.** As an XLRI student, I want to see which events are about to close registration, so that I can act before it's too late.
- *Priority:* Should
- *Acceptance Criteria:* Events within 24 hours of deadline are visually flagged (e.g., badge or color change).
- *Business Value:* Converts passive browsers into last-minute registrants who would otherwise miss out.

**12.** As an XLRI student, I want to see events sorted by "soonest first," so that time-sensitive events surface naturally.
- *Priority:* Should
- *Acceptance Criteria:* Default sort order on homepage is ascending by event date; user can change sort.
- *Business Value:* Reduces cognitive load of manually assessing urgency.

**13.** As a first-time visitor, I want a clear empty state if no events match my filters, so that I understand why I'm seeing nothing.
- *Priority:* Should
- *Acceptance Criteria:* Empty state shows a message and a "Clear Filters" call to action rather than a blank page.
- *Business Value:* Prevents users from assuming the product is broken and abandoning it.

**14.** As an XLRI student, I want the site to work well on my phone, so that I can browse events between classes.
- *Priority:* Must
- *Acceptance Criteria:* Fully responsive layout validated on common mobile breakpoints (360px–768px).
- *Business Value:* The majority of casual browsing happens on mobile; this is a baseline adoption requirement, not a nice-to-have.

**15.** As an XLRI student, I want to see an event's organizing committee, so that I know who to contact with questions.
- *Priority:* Should
- *Acceptance Criteria:* Organizer name/committee displayed on the detail page, optionally with a contact link.
- *Business Value:* Reduces support burden on committees fielding "who do I ask" DMs.

**16.** As an XLRI student, I want to browse events without creating an account, so that I can use the tool instantly.
- *Priority:* Must
- *Acceptance Criteria:* No login/signup gate exists anywhere in the MVP; all core flows are accessible immediately.
- *Business Value:* Removes the single largest adoption barrier for a campus tool with a short usage lifecycle.

**17.** As an XLRI student, I want to see a visual distinction between events I've registered for and events I haven't, so that I can scan quickly.
- *Priority:* Should
- *Acceptance Criteria:* Registered event cards show a distinct badge/checkmark state across all views.
- *Business Value:* Speeds up repeat visits and reduces duplicate registration attempts.

**18.** As an XLRI student, I want a 404 page that helps me get back on track, so that a broken link doesn't dead-end my visit.
- *Priority:* Could
- *Acceptance Criteria:* Custom 404 page with a link back to the homepage.
- *Business Value:* Small polish item that avoids a jarring dead end when shared links break.

**19.** As an XLRI student, I want to understand what TeXLence is and who built it, so that I trust the information on it.
- *Priority:* Could
- *Acceptance Criteria:* An "About" page explaining the portal's purpose and its origin under Prometheus.
- *Business Value:* Builds legitimacy and institutional trust, encouraging committees to adopt it as canonical.

**20.** As an XLRI student, I want clear error handling if something goes wrong (e.g., Local Storage is full or blocked), so that I'm not confused by a silent failure.
- *Priority:* Should
- *Acceptance Criteria:* User-facing message appears if a write to Local Storage fails, with guidance (e.g., "enable storage / try another browser").
- *Business Value:* Prevents silent data loss from eroding trust in the platform.

**21.** As an XLRI student, I want to see events grouped or tagged by the club/committee running them, so that I can follow specific groups I care about.
- *Priority:* Could
- *Acceptance Criteria:* Each event tagged with an organizing committee; filter by committee available alongside category filter.
- *Business Value:* Enables loyalty-based browsing in addition to interest-based browsing.

**22.** As a committee coordinator, I want my event's key details to display cleanly without extra formatting effort, so that I don't need design skills to look professional.
- *Priority:* Should
- *Acceptance Criteria:* Event cards/detail pages use a consistent template regardless of input content length.
- *Business Value:* Increases willingness of committees to submit high-quality listings.

**23.** As an XLRI student, I want the homepage to highlight the single nearest upcoming event prominently, so that I don't have to search for what's happening immediately.
- *Priority:* Should
- *Acceptance Criteria:* A hero/banner section on the homepage always reflects the chronologically nearest event with a live countdown.
- *Business Value:* Creates a habitual "check TeXLence first" behavior loop.

**24.** As an XLRI student, I want to clear all my saved/registered data if I want a fresh start, so that I have control over my own data.
- *Priority:* Could
- *Acceptance Criteria:* A "Reset My Data" action in My Events with a confirmation prompt before clearing Local Storage.
- *Business Value:* Builds user trust and supports basic data-hygiene expectations.

**25.** As an XLRI student, I want fast page loads even on hostel Wi-Fi, so that browsing doesn't feel like a chore.
- *Priority:* Must
- *Acceptance Criteria:* Initial load renders the event grid without waiting on unnecessary network calls; assets are optimized.
- *Business Value:* Directly affects retention — a slow tool gets abandoned within one session on campus networks.

**26.** As an XLRI student, I want to navigate the site with a simple, consistent header, so that I always know where I am and how to get back.
- *Priority:* Must
- *Acceptance Criteria:* Persistent navigation bar with Home, Events, My Events, and About links across all pages.
- *Business Value:* Basic usability baseline that prevents disorientation.

**27.** As an XLRI student, I want to see how many people have registered for an event, so that I can gauge its popularity before deciding.
- *Priority:* Could
- *Acceptance Criteria:* A registrant count displayed on the event card/detail page (locally simulated in MVP, since there's no shared backend).
- *Business Value:* Social proof increases registration conversion.

---

## 7. Functional Requirements

### 7.1 Must Have (MVP Launch Blockers)
- Event listing grid with search and category filtering
- Event detail view
- Register / Un-register flow with Local Storage persistence
- My Events dashboard (Registered + Saved tabs)
- Countdown timers on cards and detail pages
- Fully responsive layout
- No login/signup requirement

*Why:* These directly address the five problems named in the brief — fragmentation, discoverability, forgettability, and lack of a centralized dashboard. Removing any one of them leaves a stated problem unsolved.

### 7.2 Should Have
- Date range filtering
- Deadline-approaching visual flags
- Bookmark/Save distinct from Register
- Empty states for zero-result filters
- Error handling for Local Storage failures
- Organizer/committee display and filter
- Homepage "nearest event" hero banner

*Why:* These meaningfully improve usability and trust but the product is still functional and problem-solving without them on day one; they are prime candidates for a fast-follow release.

### 7.3 Could Have
- Registrant/social-proof counts
- 404 page
- About page
- Reset-my-data control
- Committee-based tagging and filtering

*Why:* Polish and trust-building features. Valuable but not blocking the core discovery-and-tracking loop.

### 7.4 Won't Have (Explicitly Out of Scope for MVP)
- User accounts / authentication
- Backend database or server-side persistence
- Admin dashboard for committees to submit events directly (events are seeded as structured data in this MVP)
- Push notifications / email reminders
- Payment integration for paid events
- QR-code check-in

*Why:* Each of these requires backend infrastructure, ongoing maintenance, or organizational buy-in beyond what a single-semester committee project can realistically own. They are captured instead in the Future Roadmap (Section 15) as the logical next phase once the core product proves demand.

---

## 8. Feature Specifications

### 8.1 Search
- **Purpose:** Let a student relocate a specific event by name or keyword instantly.
- **User Benefit:** Removes reliance on memory or scrolling.
- **Business Benefit:** Increases the chance an already-interested student converts, rather than giving up.
- **Acceptance Criteria:** Real-time filtering on title/description as the user types; case-insensitive; clears easily.
- **Future Improvements:** Fuzzy matching, search-by-organizer, recent searches.

### 8.2 Filters (Category, Date, Committee)
- **Purpose:** Narrow a large event list to what's relevant to a specific student.
- **User Benefit:** Reduces noise for focused users like the "Focused Specialist" persona.
- **Business Benefit:** Higher-quality traffic reaching each event's detail page, improving conversion metrics per category.
- **Acceptance Criteria:** Multi-select filters combine with AND logic within a category and OR logic across selected values in the same filter group; filters are URL-shareable in a future iteration.
- **Future Improvements:** Saved filter presets, "notify me" for a category.

### 8.3 Countdown Timer
- **Purpose:** Create urgency and reduce missed deadlines.
- **User Benefit:** Removes the mental math of "how many days do I have left."
- **Business Benefit:** Measurably reduces late/missed registrations, improving turnout.
- **Acceptance Criteria:** Live-updating (at minimum daily granularity, ideally hourly under 24 hours remaining); gracefully shows "Registration Closed" state after deadline passes.
- **Future Improvements:** Push/email reminder tied to the countdown once backend notifications exist.

### 8.4 Registration
- **Purpose:** Let a student commit to attending with minimal friction.
- **User Benefit:** One-click commitment, immediately reflected everywhere in the UI.
- **Business Benefit:** Directly increases registration completion rate, the product's primary success metric.
- **Acceptance Criteria:** Register button toggles to a "Registered" state; writes to Local Storage; reflected instantly on card, detail page, and My Events.
- **Future Improvements:** Real backend registration record shared with the organizing committee.

### 8.5 My Events
- **Purpose:** Give students a single dashboard of everything they've committed to or saved.
- **User Benefit:** Solves "I forgot what I registered for" directly.
- **Business Benefit:** Increases return visits, since it becomes a reason to come back to the portal.
- **Acceptance Criteria:** Two tabs — Registered and Saved — each sorted by date, each item deep-linking back to the full event detail.
- **Future Improvements:** Calendar export/sync.

### 8.6 Bookmarks
- **Purpose:** Capture soft interest without requiring a firm commitment.
- **User Benefit:** Reduces the pressure of an all-or-nothing decision.
- **Business Benefit:** Surfaces "warm" interest that committees can nudge into full registrations.
- **Acceptance Criteria:** Distinct icon/action from Register; independently toggleable; persisted in Local Storage under a separate key.
- **Future Improvements:** Reminder nudges as a bookmarked event's deadline nears.

### 8.7 Responsive Layout
- **Purpose:** Ensure the portal works well regardless of device.
- **User Benefit:** Usable during the actual moments students check it — between classes, on a phone.
- **Business Benefit:** Maximizes reachable audience without platform-specific development cost.
- **Acceptance Criteria:** Verified breakpoints for mobile (≤480px), tablet (481–1024px), and desktop (>1024px); no horizontal scrolling or overlapping elements at any breakpoint.
- **Future Improvements:** Installable PWA shell for an app-like mobile experience.

### 8.8 Navigation
- **Purpose:** Keep orientation simple across a small number of pages.
- **User Benefit:** Students never feel lost.
- **Business Benefit:** Lower support/confusion overhead.
- **Acceptance Criteria:** Persistent top navigation with active-state indication for the current page.
- **Future Improvements:** Breadcrumbs if the information architecture grows.

### 8.9 Empty States
- **Purpose:** Explain a zero-result state rather than leaving a blank screen.
- **User Benefit:** Removes confusion about whether the product is broken.
- **Business Benefit:** Reduces bounce from filter dead-ends.
- **Acceptance Criteria:** Friendly message plus a one-click "Clear Filters" action.
- **Future Improvements:** Suggest nearest matching events instead of a flat empty state.

### 8.10 Error Handling
- **Purpose:** Fail gracefully when Local Storage is unavailable, full, or blocked (e.g., private browsing).
- **User Benefit:** Clear understanding of why an action didn't persist, instead of silent data loss.
- **Business Benefit:** Protects trust in the product during edge-case failures.
- **Acceptance Criteria:** Try/catch around all storage writes; user-facing toast/banner on failure with guidance.
- **Future Improvements:** Graceful in-memory fallback mode with a persistent warning banner.

### 8.11 Local Storage
- **Purpose:** Provide persistence without requiring backend infrastructure for the MVP.
- **User Benefit:** Registrations and bookmarks survive across sessions on the same device/browser.
- **Business Benefit:** Enables the core "don't forget your events" value proposition at zero infrastructure cost.
- **Acceptance Criteria:** Structured JSON under versioned keys (see Section 12–13); safe read/write with schema validation on load.
- **Future Improvements:** Migration path to a real backend/account system without losing existing local data (export/import).

### 8.12 404 Page
- **Purpose:** Handle broken or mistyped links gracefully.
- **User Benefit:** A clear path back into the product instead of a dead end.
- **Business Benefit:** Protects the credibility of shared links (e.g., in WhatsApp posts).
- **Acceptance Criteria:** Custom-styled 404 with a "Back to Home" call to action.
- **Future Improvements:** Suggest events based on the attempted URL slug.

### 8.13 About Page
- **Purpose:** Explain what TeXLence is, why it exists, and who runs it.
- **User Benefit:** Builds trust that this is an official, maintained resource.
- **Business Benefit:** Supports adoption by giving committees a legitimacy anchor to point to when promoting the portal.
- **Acceptance Criteria:** Static page with product description, Prometheus attribution, and contact/feedback link.
- **Future Improvements:** Rotating showcase of committee highlights or past event recaps.

---

## 9. Information Architecture

### 9.1 Sitemap

```
/
├── / (Home)
├── /events                 (Full browsable/filterable event list)
├── /events/:eventId        (Event detail page)
├── /my-events              (Registered + Saved dashboard)
├── /about                  (About page)
└── /404                    (Not Found)
```

### 9.2 Why Each Page Exists

- **Home (`/`)** — First impression and "nearest event" hero; answers "what's happening right now" instantly without requiring any interaction.
- **Events (`/events`)** — The core discovery workspace; where search and filters live for deliberate browsing.
- **Event Detail (`/events/:eventId`)** — The decision-making page; holds every detail needed to register confidently, and is the natural target for shared links.
- **My Events (`/my-events`)** — The recall workspace; solves the "what did I sign up for" problem directly and is the main reason a student returns.
- **About (`/about`)** — Trust and legitimacy anchor; supports committee adoption of the portal as a canonical link.
- **404** — Safety net so that any broken or outdated shared link doesn't strand a visitor.

---

## 10. Navigation Flow

```
Home ──> Events ──> Event Detail ──> Register/Save ──> My Events
  │                      │                                  │
  │                      └────────────< Back to Events <────┘
  │
  └──> About
  └──> My Events (direct, for returning users)

Any Page ──(broken link)──> 404 ──> Home
```

Key principle: **every page is reachable from every other page within two clicks**, via the persistent navigation bar (Home / Events / My Events / About). No page is a dead end — Event Detail always offers a path back to the filtered list the user came from, and My Events always deep-links back into full Event Detail pages.

---

## 11. Wireframe Descriptions

### 11.1 Home Page
- **Top:** Persistent navigation bar — logo/wordmark on the left, links (Home, Events, My Events, About) on the right; active page underlined.
- **Hero section:** Large heading ("What's happening at XLRI"), subtext, and a prominent card for the single nearest upcoming event with a live countdown and a "View Details" button.
- **Quick filters row:** A horizontal row of category chips (Academic, Cultural, Sports, Competitions, etc.) that link into `/events` pre-filtered.
- **Upcoming Events grid:** A responsive grid (3 columns desktop, 2 tablet, 1 mobile) of the next 6–9 chronologically nearest events, each card showing title, category tag, date, countdown, and Register/Save buttons.
- **Footer:** About/Prometheus attribution, contact link.

### 11.2 Events Page
- **Top:** Navigation bar (same as above).
- **Search bar:** Full-width search input directly below the nav.
- **Filter panel:** Category chips, date range control, and (optionally) committee filter, all horizontally arranged on desktop, collapsible into a "Filters" button/drawer on mobile.
- **Results count:** A small line ("14 events found") above the grid.
- **Event grid:** Full list of matching events as cards, same structure as the homepage grid, sorted soonest-first by default with a sort control.
- **Empty state:** If zero results, the grid area is replaced by a centered message and a "Clear Filters" button.

### 11.3 Event Detail Page
- **Top:** Navigation bar, plus a "Back to Events" link.
- **Header block:** Event title, category tag, organizing committee name.
- **Key info row:** Date, time, venue, and a live countdown to the deadline, displayed as distinct labeled fields.
- **Description:** Full event description in prose.
- **Action row:** Prominent "Register" button and a secondary "Save" (bookmark) button; state (registered/saved) visually reflected if already actioned.
- **Deadline warning banner:** Appears if the registration deadline is within 24 hours, or a "Registration Closed" state if the deadline has passed.

### 11.4 My Events Page
- **Top:** Navigation bar.
- **Tabs:** "Registered" and "Saved," each showing a count badge.
- **List:** Under each tab, event cards similar to the browse grid but ordered strictly by date, with an inline "Cancel Registration" / "Remove Bookmark" action.
- **Empty state (per tab):** If a student has nothing registered/saved yet, a message with a "Browse Events" call-to-action linking to `/events`.
- **Footer utility:** A subtle "Reset My Data" link with a confirmation prompt before clearing.

### 11.5 About Page
- **Top:** Navigation bar.
- **Content:** Short narrative of what TeXLence is, the problem it solves, and its origin under Prometheus, the Technology Committee of XLRI Jamshedpur; a feedback/contact link at the bottom.

### 11.6 404 Page
- **Center-aligned:** Large "404" heading, a short friendly message ("This event may have wandered off"), and a single "Back to Home" button.

---

## 12. Event Data Model

Events are stored as structured JSON objects, either seeded as static application data (MVP) or later served from a backend (post-MVP).

```json
{
  "id": "evt_2026_finfest_001",
  "title": "FinFest: Valuation Case Challenge",
  "description": "A two-round case competition on company valuation, open to all programmes. Teams of up to 3.",
  "category": "Academic",
  "subCategory": "Finance",
  "organizer": {
    "committee": "Finance Association",
    "contactEmail": "finassoc@xlri.ac.in"
  },
  "venue": "Learning Centre 1",
  "startDateTime": "2026-08-14T17:00:00+05:30",
  "registrationDeadline": "2026-08-12T23:59:00+05:30",
  "isTeamEvent": true,
  "maxTeamSize": 3,
  "registrationLink": null,
  "tags": ["finance", "case-competition", "valuation"],
  "bannerImageUrl": "/assets/events/finfest.jpg",
  "status": "upcoming",
  "createdAt": "2026-07-01T10:00:00+05:30"
}
```

### 12.1 Field Explanations

| Field | Type | Explanation |
|---|---|---|
| `id` | string | Unique, human-readable identifier; used in the `/events/:eventId` route. |
| `title` | string | Event name shown on cards and detail page. |
| `description` | string | Full description shown only on the detail page. |
| `category` | string (enum) | Top-level classification used for filter chips (e.g., Academic, Cultural, Sports, Competitions). |
| `subCategory` | string | Optional finer-grained tag for future filtering/search relevance. |
| `organizer.committee` | string | Name of the organizing club/committee, shown on the detail page and usable as a filter. |
| `organizer.contactEmail` | string | Optional contact for student questions. |
| `venue` | string | Physical or virtual location. |
| `startDateTime` | ISO 8601 string | Drives sorting, "This Week" filters, and the post-deadline event-start countdown. |
| `registrationDeadline` | ISO 8601 string | Drives the primary countdown timer and the deadline-approaching flag. |
| `isTeamEvent` | boolean | Determines whether team-size messaging is shown. |
| `maxTeamSize` | number \| null | Only relevant if `isTeamEvent` is true. |
| `registrationLink` | string \| null | Optional external form link if a committee still needs an external capture mechanism during MVP. |
| `tags` | string[] | Free-form tags to support search relevance beyond title/description. |
| `bannerImageUrl` | string | Optional card/detail visual. |
| `status` | string (enum) | `upcoming`, `closed`, or `completed` — drives UI state such as "Registration Closed." |
| `createdAt` | ISO 8601 string | Used only for internal sorting/debugging, not shown to users. |

### 12.2 Local Storage Schema (User State)

```json
{
  "texlence_user_state_v1": {
    "registeredEventIds": ["evt_2026_finfest_001"],
    "savedEventIds": ["evt_2026_sportsweek_004"]
  }
}
```

A version suffix (`_v1`) is included in the storage key deliberately, so that future schema changes can migrate or safely discard stale data instead of crashing on read.

---

## 13. Registration Flow

### 13.1 What Happens After Clicking "Register"

1. The click handler reads the current `texlence_user_state_v1` object from Local Storage (or initializes an empty one if none exists).
2. The event's `id` is added to `registeredEventIds` (if not already present — idempotent add).
3. The updated object is written back to Local Storage inside a try/catch block.
4. On successful write, the UI immediately re-renders the button to a "Registered ✓" state and updates any visible counts.
5. On write failure (e.g., storage disabled or full), an inline error message is shown and the UI state is *not* optimistically changed, so the visible state never lies about what was actually saved.

### 13.2 How Local Storage Is Used

- A single namespaced key (`texlence_user_state_v1`) holds all user-specific state as one JSON object, read once on app load and kept in memory (e.g., in React state) for the session, then written back on every mutation.
- This avoids scattering dozens of individual keys and keeps reads/writes atomic and predictable.

### 13.3 What Happens After Refresh

- On app load, the client attempts to read and `JSON.parse` the stored state.
- If parsing succeeds and the shape is valid, it hydrates the in-memory state, and every previously registered/saved event immediately reflects its correct state across all pages.
- If parsing fails (corrupted data) or the key doesn't exist, the app falls back to a clean empty state rather than crashing.

### 13.4 Edge Cases

- **Event no longer exists** (e.g., removed from the seed data after being registered for): My Events gracefully skips rendering it, or shows a "This event is no longer available" placeholder rather than erroring.
- **Duplicate registration attempts:** Adding an already-present `id` is a no-op (Set-like uniqueness), preventing duplicate entries.
- **Registering after the deadline has passed:** The Register button is disabled and replaced with a "Registration Closed" label once `registrationDeadline` is in the past.
- **Local Storage disabled (private browsing / browser settings):** All actions still work within the session (in-memory), but a persistent banner warns the user that their choices won't be saved after closing the tab.
- **Clock skew on the client device:** Countdown and deadline logic use the client's local clock; this is an accepted MVP limitation, documented in Non-Functional Requirements.

---

## 14. Non-Functional Requirements

### 14.1 Performance
- Initial page load should render the above-the-fold event grid without waiting on any non-critical network request.
- All state mutations (register/save/filter) should reflect in the UI in under 100ms, since there is no network round-trip involved in the MVP.

### 14.2 Responsiveness
- Fully usable across mobile (≤480px), tablet, and desktop breakpoints with no horizontal scroll or overlapping elements.

### 14.3 Accessibility
- Sufficient color contrast for all text and interactive elements.
- All interactive elements (filters, buttons, tabs) reachable and operable via keyboard.
- Semantic HTML and appropriate ARIA labeling on custom components (e.g., filter chips, tabs).

### 14.4 Maintainability
- Event data is centralized in a single structured source (JSON) so that adding a new event does not require touching UI code.
- Components are built to be data-driven and reusable (e.g., a single `EventCard` component used across Home, Events, and My Events).

### 14.5 Scalability
- The data model and component structure are designed so that swapping the static JSON seed for a real API response (post-MVP) requires no changes to the UI layer — only the data-fetching layer changes.
- Filtering/search logic is written generically enough to handle a growing event catalog without a rewrite.

---

## 15. Future Roadmap

Once TeXLence proves demand as a lightweight MVP, the following phases represent a realistic path to becoming an official, institution-backed platform:

1. **Admin Dashboard** — Let committees submit and manage their own events directly, removing the manual seed-data bottleneck.
2. **Accounts & Login** — Enable cross-device sync of registrations and personalization (e.g., recommended events based on programme/interests).
3. **Email/Push Notifications** — Deadline reminders and event-day alerts, replacing the current manual Local Storage-only recall.
4. **Calendar Sync** — One-click export of registered events to Google/Outlook calendars.
5. **QR Check-in** — On-site attendance verification tied to registration records.
6. **Attendance Tracking & Analytics** — Give committees real turnout data instead of only registration counts, and give Prometheus aggregate insight into what event types drive the most engagement.
7. **Volunteer Dashboard** — A companion view for committee volunteers to manage day-of logistics.
8. **Certificates** — Auto-generated participation/winner certificates tied to attendance records.
9. **Live Registration Counts** — Real (not simulated) social-proof counts once a backend exists.
10. **Recommendation Engine** — Suggest events based on a student's registration and browsing history.

---

## 16. Success Metrics

- **Registration completion rate:** % of students who view an event detail page and go on to register.
- **Events discovered per session:** Average number of distinct events a student views per visit — a proxy for discovery effectiveness.
- **Returning users (7-day):** % of users who return to the portal within a week of their first visit — a proxy for habit formation.
- **Registration conversion by channel:** Comparing traffic and conversion for students arriving via a shared WhatsApp/Instagram link into the portal, versus organic browsing.
- **Deadline-driven conversions:** % of registrations that happen within 24 hours of a deadline (validating the countdown feature's impact).
- **My Events return visits:** % of sessions that land directly on `/my-events`, indicating the dashboard is being used for recall as intended.

---

## 17. Product Decisions

- **Why no login?** Login is the single largest adoption tax a student-facing tool can impose, especially for a tool meant to be used casually, in passing, between classes. The MVP's entire value proposition — discovery and recall — does not require identity, only device-level persistence. Login is deferred to the roadmap once cross-device sync becomes a real, demonstrated need.
- **Why Local Storage instead of a backend?** A backend requires hosting, a database, and ongoing maintenance ownership beyond a single committee's semester-long bandwidth. Local Storage delivers the core "don't forget your events" promise at zero infrastructure cost and zero operational risk, while keeping a clear, documented migration path (Section 12.2, 15) to a real backend later.
- **Why Search *and* Filters, not just one?** They serve two different intents — search serves a student who already knows what they're looking for; filters serve a student who is browsing without a specific target. Both intents are explicitly represented in the personas (Ananya vs. Rohit).
- **Why a separate Bookmark/Save action from Register?** Forcing a binary "register or ignore" decision loses the large middle group of students who are interested but undecided. Save captures that interest for later conversion instead of losing it entirely.
- **Why countdown timers everywhere?** Deadline blindness was explicitly named as a top pain point; a countdown converts an abstract date into an always-visible, low-effort urgency signal.
- **Why is Category the primary filter, not Committee?** Most students think in terms of "what kind of event is this" before "who is running it" — category matches the mental model students already use when deciding what to attend, which is why it's promoted to a homepage quick-filter row while committee filtering is a secondary, "Should Have" feature.

---

## 18. Trade-offs

- **No backend / no shared registrant data across devices** — Accepted because it keeps the MVP shippable in one semester; the cost is that registration state is device-bound, not truly personal-across-devices. Documented as the first post-MVP investment.
- **No committee self-service event submission** — Accepted because building a safe, moderated submission flow is a meaningfully larger scope than the discovery problem the MVP is solving; events are seeded centrally for now, at the cost of requiring manual coordination with committees during MVP rollout.
- **No notifications** — Accepted because push/email requires backend infrastructure and delivery reliability guarantees that are out of scope; the countdown timer is the MVP's substitute urgency mechanism, at the cost of requiring the student to actively revisit the portal.
- **Simulated rather than real registrant counts** — If included at all in MVP, counts would need to be either omitted or clearly caveated, since there's no shared backend to source a real number from; this is why social-proof counts are scoped as "Could Have" rather than "Must Have."
- **No payment support** — Most XLRI events are free to attend; scoping out payment avoids a large compliance and security surface for a feature that would serve a minority of events.

---

## 19. README.md

*(See separate `README.md` file for the GitHub-facing version of this section.)*

---

## 20. Interview Preparation

**1. Why did you add Search?**
Because two very different personas exist: students who already know what they're looking for (need Search) and students who are browsing openly (need Filters). Search directly serves the "I remember hearing about this, where is it" use case, which was one of the top stated pain points.

**2. Why Local Storage instead of a real database?**
Because the MVP's core promise — don't miss events, don't forget what you registered for — only requires persistence *on the student's own device*, not a shared backend. Local Storage delivers that promise with zero infrastructure cost and zero operational risk, which matters enormously for a project built and maintained by a student committee within a single semester. I documented a clear schema and versioning strategy so migrating to a real backend later doesn't require a rewrite.

**3. Why no login?**
Login is an adoption tax. For a casual, in-passing tool like this, every extra step before value is delivered loses users. The MVP doesn't need identity to solve its core problem — it needs persistence, which Local Storage already provides.

**4. Why this user flow (browse → detail → register → My Events)?**
Because it mirrors how students actually make attendance decisions: they need enough context before committing (hence a dedicated detail page rather than instant-register from the card alone as the *only* path), but the actual act of registering should still be low-friction once they've decided.

**5. What would you improve first, post-MVP?**
An admin/submission dashboard for committees, because right now event data is centrally seeded, which doesn't scale past the MVP validation phase. That single feature unlocks organic content growth without engineering involvement in every event.

**6. How would you measure success?**
Primarily registration completion rate and 7-day return rate. The first tells me the core discovery-to-commitment flow works; the second tells me the "My Events" recall loop is actually creating a habit, not just a one-time visit.

**7. Why this MVP scope, and not more?**
Because the brief names five very specific problems — fragmentation, discoverability, discovery-by-relevance, forgettability, and lack of a central dashboard. Every Must Have feature maps directly to one of those five. Anything not mapped to a named problem (accounts, notifications, admin tools) was deliberately deferred, because scope creep on a semester project is the most common way MVPs never ship.

**8. How would you scale it?**
The data model is intentionally structured so that a static JSON seed can be replaced by a real API response without touching the UI layer — components already consume a well-defined `Event` shape, not raw seed data directly. Scaling is then a matter of adding a backend, accounts, and notification infrastructure per the Future Roadmap, not re-architecting the frontend.

**9. Why is the countdown timer so central to the design?**
Because "students forget deadlines" was named explicitly as a pain point, and a countdown converts a static, easy-to-miss date into a constantly visible urgency cue that requires zero effort from the student to notice.

**10. Why separate Save/Bookmark from Register?**
Because treating every event as a binary register-or-ignore decision loses a large segment of genuinely interested-but-undecided students. Save lets the product capture soft interest and gives the student (and eventually the committee) a chance to convert it later.

**11. Why didn't you include notifications in the MVP?**
Because reliable notification delivery requires backend infrastructure (a server to trigger them, and either email or push integration) that's out of scope for a Local-Storage-only MVP. The countdown timer is the interim substitute — it doesn't require the student to opt in to anything, and it's visible every time they open the app.

**12. How do you handle a student who registers and then the event is later removed?**
The data model treats events by stable `id`; if an `id` referenced in a student's Local Storage state no longer exists in the current event list, My Events renders a graceful "no longer available" placeholder rather than crashing or silently disappearing without explanation.

**13. Why did you prioritize mobile responsiveness as a Must Have?**
Because the realistic usage moment for this product is a student checking it quickly between classes, almost certainly on a phone. A tool that only works well on desktop would fail its primary use case on day one.

**14. What's the single riskiest assumption in this PRD?**
That committees will be willing to have their events seeded centrally rather than self-service, at least initially. If that coordination overhead turns out to be too high, the Admin Dashboard would need to move from the roadmap into the MVP itself.

**15. Why categorize events the way you did (Academic, Cultural, Sports, Competitions)?**
Because it matches the mental model students already use when deciding what to attend — "what kind of thing is this" is a faster filter than "who's running it," which is why category is a primary filter and committee is a secondary one.

**16. How would you validate this MVP once shipped?**
By watching registration completion rate and returning-user rate in the first two to three weeks, and directly asking a sample of students from each persona (over-committed explorer, focused specialist, newcomer) whether they missed anything they would have wanted to know about, both before and after using the portal.

**17. What's the biggest trade-off you made, and why?**
Choosing device-bound Local Storage persistence over a shared backend. It means a student's registrations don't follow them across devices, but it was the only way to ship a fully functional MVP without needing hosting, a database, or ongoing backend maintenance from a student committee.

**18. Why did you write 25+ user stories instead of just building from the feature list directly?**
Because user stories force every feature to be justified by a specific user and a specific benefit, not just "it seemed useful." It's also how the Must/Should/Could prioritization in Section 7 was actually derived — from story-level business value, not gut feel.

**19. How does this product make money or add value to Prometheus specifically?**
It's not a revenue product — its value to Prometheus is reputational and functional: it becomes the flagship visible output of the Product Vertical, demonstrates real product thinking on a real campus problem, and creates reusable infrastructure other committees can point to instead of maintaining their own scattered promotion workflows.

**20. If you had two more weeks, what would you build next?**
The Admin Dashboard for committee self-service event submission — it's the highest-leverage next feature because it removes the single manual bottleneck (central event seeding) standing between this MVP and genuine, sustained, organic adoption.

