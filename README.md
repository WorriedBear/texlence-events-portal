# TeXLence Events Portal

A single, searchable home for every event happening at XLRI Jamshedpur — built by the Product Vertical, Prometheus (Technology Committee, XLRI Jamshedpur).

**Live:** [texlence-events-portal.vercel.app](https://texlence-events-portal.vercel.app) — auto-deployed from `master` on every push.

## Project Overview

TeXLence Events Portal is a lightweight, student-facing web app that centralizes campus event discovery and personal event tracking. Instead of hunting through WhatsApp groups, Instagram stories, and forwarded emails, students can browse, search, filter, and register for events in one place — and see everything they've committed to in a personal "My Events" dashboard.

## Problem Statement

- Students miss event registrations because announcements are scattered across WhatsApp, Instagram, and email.
- There's no searchable, centralized way to discover relevant events.
- Students forget which events they've already registered for.
- There is no single dashboard tying discovery and personal commitment together.

## Solution

TeXLence solves this with a browse-and-track MVP:

- A structured, filterable, searchable event catalog.
- One-click registration and bookmarking, with live countdown timers to deadlines.
- A persistent "My Events" dashboard (Registered + Saved), powered by browser Local Storage — no login required.

## Features

- 🔍 **Search** — find any event by name or keyword instantly.
- 🏷️ **Filters** — narrow by category, date range, and committee.
- ⏳ **Countdown Timers** — live urgency indicators on every event card and detail page.
- ✅ **One-Click Registration** — register or cancel instantly, no page reload.
- 🔖 **Bookmarks** — save an event you're undecided about, separate from full registration.
- 📋 **My Events Dashboard** — everything you've registered for or saved, in one place, persisted across sessions.
- 📱 **Fully Responsive** — built mobile-first for real between-class browsing.
- 🚫 **No Login Required** — zero friction from landing to registering.

## Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Frontend Framework | React | Component-driven UI, ideal for reusable Event Card/List components |
| Styling | Tailwind CSS | Fast, consistent, responsive-first styling |
| State/Persistence | Browser Local Storage | Zero-infrastructure persistence for the MVP |
| Data Source | Static structured JSON | No backend needed for MVP; swappable for a real API later |
| Hosting | Static hosting (e.g., Vercel/Netlify/GitHub Pages) | Simple, free-tier friendly deployment for a student project |

## Folder Structure

```
texlence-events-portal/
├── public/
│   └── assets/
│       └── events/                # Event banner images
├── src/
│   ├── components/
│   │   ├── EventCard.jsx
│   │   ├── FilterBar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CountdownTimer.jsx
│   │   ├── Navbar.jsx
│   │   └── EmptyState.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Events.jsx
│   │   ├── EventDetail.jsx
│   │   ├── MyEvents.jsx
│   │   ├── About.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   └── events.json            # Seed event data (see PRD Section 12)
│   ├── utils/
│   │   ├── storage.js             # Local Storage read/write helpers
│   │   └── dateUtils.js           # Countdown/date formatting helpers
│   ├── App.jsx
│   └── main.jsx
├── README.md
├── TeXLence_Events_Portal_PRD.md
└── package.json
```

## Installation

```bash
git clone https://github.com/prometheus-xlri/texlence-events-portal.git
cd texlence-events-portal
npm install
```

## Running Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal).

## Deployment

The app is a fully static build with no backend dependency, making it deployable to any static host:

```bash
npm run build
```

Deploy the resulting `dist/` folder to Vercel, Netlify, or GitHub Pages.

## Future Scope

- Admin dashboard for committee self-service event submission
- Accounts and cross-device sync
- Email/push notifications for deadlines
- Calendar sync (Google/Outlook)
- QR-code check-in and attendance tracking
- Certificates and volunteer dashboards
- Recommendation engine based on registration history

See the full [Product Requirements Document](./TeXLence_Events_Portal_PRD.md) for detailed rationale behind every feature and roadmap item.

## License

This project is submitted as part of the Prometheus Product Vertical application process, XLRI Jamshedpur. All rights reserved to the author unless otherwise licensed by Prometheus.

## Acknowledgements

Built for the Product Vertical of **Prometheus — The Technology Committee, XLRI Jamshedpur**. Thanks to everyone who shared the day-to-day frustration of missing events across scattered channels — that frustration is the entire reason this product exists.
