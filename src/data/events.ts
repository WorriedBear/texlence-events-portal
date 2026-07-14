import type { TeXLenceEvent } from '../types/event'

/**
 * Seed data for the MVP. In a post-MVP world this array is replaced by an API
 * response — nothing in the UI layer reads this file directly except
 * src/services/eventService.ts, so swapping the data source later is a
 * one-file change.
 */
export const events: TeXLenceEvent[] = [
  {
    id: 'evt-neuralnova-hackathon',
    title: 'NeuralNova: Build-a-Bot Hackathon',
    description:
      'A 24-hour hackathon challenging teams to build a functional AI agent that solves a real campus problem — from timetable clashes to mess-menu recommendations. Mentorship slots with ML practitioners are available throughout the night. Open to all programmes; no prior ML experience required, just curiosity and a laptop.',
    category: 'AI',
    date: '2026-07-20T09:00:00+05:30',
    registrationDeadline: '2026-07-18T23:59:00+05:30',
    venue: 'Learning Centre 1, Auditorium',
    organizer: 'Prometheus — Technology Committee',
    teamSize: '2-4 members',
    prize: '₹50,000',
    banner: 'from-indigo-500 to-purple-600',
    rules: [
      'Teams must consist of 2 to 4 members from any programme.',
      'All code must be written during the 24-hour window; pre-built boilerplate is allowed but must be disclosed.',
      'Use of any AI/ML framework (PyTorch, TensorFlow, scikit-learn, or API-based LLMs) is permitted.',
      'Each team must submit a working demo and a 3-minute pitch video before the deadline.',
      'Plagiarism or use of a pre-existing solution without disclosure results in disqualification.',
    ],
    faqs: [
      { question: 'Do I need ML experience to join?', answer: 'No — teams typically mix ML-familiar members with generalist developers and designers.' },
      { question: 'Will laptops/hardware be provided?', answer: 'No, please bring your own laptop. Power strips and Wi-Fi will be available throughout the venue.' },
      { question: 'Can I join without a team?', answer: 'Yes — a team-formation session runs 30 minutes before kickoff for solo registrants.' },
    ],
    trending: true,
  },
  {
    id: 'evt-codestorm-hackathon',
    title: 'CodeStorm: 24-Hour Full-Stack Hackathon',
    description:
      'CodeStorm is Prometheus’ flagship coding hackathon — teams design, build, and ship a complete full-stack product in a single day. Judging weighs technical execution, product thinking, and presentation equally, so both backend-heavy and design-forward teams have a real shot at the podium.',
    category: 'Coding',
    date: '2026-07-25T10:00:00+05:30',
    registrationDeadline: '2026-07-23T18:00:00+05:30',
    venue: 'Computer Centre, Lab 3',
    organizer: 'Prometheus — Technology Committee',
    teamSize: '2-5 members',
    prize: '₹75,000',
    banner: 'from-sky-500 to-blue-700',
    rules: [
      'Teams of 2 to 5; cross-programme teams are encouraged.',
      'Any tech stack is allowed; projects must be deployed and demoable at judging time.',
      'A mid-way checkpoint at the 12-hour mark is mandatory for all teams.',
      'External libraries and open-source packages are allowed; wholesale forked projects are not.',
    ],
    faqs: [
      { question: 'Is there a theme?', answer: 'The theme is revealed at kickoff to keep the playing field even.' },
      { question: 'What happens at the checkpoint?', answer: 'A 5-minute informal check-in with a mentor to unblock teams that are stuck — it is not judged.' },
    ],
    trending: true,
  },
  {
    id: 'evt-pixelcraft-design-sprint',
    title: 'PixelCraft: UI/UX Design Sprint',
    description:
      'A single-day design sprint for students who want to sharpen product-design instincts. Participants redesign a real (anonymized) campus tool end-to-end — research, wireframes, high-fidelity mockups — and present to a panel that includes a practicing product designer.',
    category: 'Design',
    date: '2026-08-02T10:00:00+05:30',
    registrationDeadline: '2026-07-30T23:59:00+05:30',
    venue: 'Design Studio, Academic Block 2',
    organizer: 'Prometheus — Technology Committee',
    teamSize: '1-3 members',
    prize: '₹30,000',
    banner: 'from-rose-500 to-pink-600',
    rules: [
      'Individuals or teams of up to 3 may register.',
      'Figma (free tier) is the required deliverable format.',
      'Final submission must include a problem statement, at least two low-fidelity iterations, and one high-fidelity prototype.',
      'Design assets must be original work created during the sprint.',
    ],
    faqs: [
      { question: 'Do I need a paid Figma account?', answer: 'No, the free tier covers everything required for submission.' },
      { question: 'Is design experience required?', answer: 'No — a short primer on design-sprint methodology is run at the start of the day.' },
    ],
  },
  {
    id: 'evt-productloop-challenge',
    title: 'ProductLoop: Zero-to-One Challenge',
    description:
      'A product-thinking competition where teams take a rough idea from problem statement to a clickable prototype and a go-to-market pitch in 48 hours. Built for students who want product-management experience without needing to code.',
    category: 'Product',
    date: '2026-08-10T09:30:00+05:30',
    registrationDeadline: '2026-08-08T23:59:00+05:30',
    venue: 'Learning Centre 2, Seminar Hall',
    organizer: 'Prometheus — Technology Committee',
    teamSize: '3-4 members',
    prize: '₹60,000',
    banner: 'from-amber-500 to-orange-600',
    rules: [
      'Teams of 3 to 4; at least one member should be comfortable presenting.',
      'Final deliverable: a one-pager PRD, a clickable prototype, and a 5-minute pitch.',
      'Judging criteria: problem clarity, prototype quality, market sizing, and pitch delivery.',
      'No coding is required, but teams may use no-code tools freely.',
    ],
    faqs: [
      { question: 'Is this only for PGDM students?', answer: 'No, it is open to all programmes — several past winners were first-year BM students.' },
      { question: 'What tools can we use for the prototype?', answer: 'Figma, Framer, or any no-code prototyping tool of your choice.' },
    ],
    trending: true,
  },
  {
    id: 'evt-prompt-engineering-workshop',
    title: 'Prompt Engineering Bootcamp',
    description:
      'A hands-on, half-day workshop covering practical prompt-engineering techniques for working with modern LLMs — few-shot prompting, chain-of-thought, structured outputs, and basic agent design. Every participant leaves with a working project.',
    category: 'Workshop',
    date: '2026-07-15T14:00:00+05:30',
    registrationDeadline: '2026-07-14T23:59:00+05:30',
    venue: 'Learning Centre 1, Room 104',
    organizer: 'Prometheus — Technology Committee',
    teamSize: 'Individual',
    prize: 'Certificate of Completion',
    banner: 'from-emerald-500 to-teal-600',
    rules: [
      'Individual registration only, no teams.',
      'Bring a laptop with a modern browser installed.',
      'No prior AI/ML background required; basic comfort with any programming language is helpful but not mandatory.',
    ],
    faqs: [
      { question: 'Will there be a hands-on exercise?', answer: 'Yes, the second half is a guided build session with mentor support.' },
      { question: 'Is there a certificate?', answer: 'Yes, all participants who complete the session receive a digital certificate.' },
    ],
  },
  {
    id: 'evt-finedge-case-championship',
    title: 'FinEdge: Tech Strategy Case Championship',
    description:
      'A two-round case competition centered on technology strategy decisions inside a fictional but realistic company — from build-vs-buy calls to platform-migration trade-offs. Round one is a written submission; the top eight teams advance to a live final round in front of industry judges.',
    category: 'Case Competition',
    date: '2026-09-05T09:00:00+05:30',
    registrationDeadline: '2026-09-01T23:59:00+05:30',
    venue: 'Learning Centre 1, Auditorium',
    organizer: 'Prometheus — Technology Committee',
    teamSize: '2-3 members',
    prize: '₹1,00,000',
    banner: 'from-violet-500 to-fuchsia-600',
    rules: [
      'Teams of 2 to 3, open to all programmes and years.',
      'Round 1 submissions are due strictly by the stated deadline; late submissions are not accepted.',
      'Finalist teams present live; slides must be submitted 2 hours before the final round.',
      'Use of external consultants or non-team members in preparing the case is not permitted.',
    ],
    faqs: [
      { question: 'Is prior case-competition experience required?', answer: 'No, a case-cracking primer session is offered a week before Round 1.' },
      { question: 'How are finalists notified?', answer: 'Via the email and phone number provided at registration, and posted on this event page.' },
    ],
  },
  {
    id: 'evt-visionquest-cv-challenge',
    title: 'VisionQuest: Computer Vision Challenge',
    description:
      'A applied computer-vision competition where teams train and evaluate models against a held-out image dataset released at kickoff. Leaderboard-based scoring keeps the competition transparent and live throughout the event.',
    category: 'AI',
    date: '2026-08-18T10:00:00+05:30',
    registrationDeadline: '2026-08-15T23:59:00+05:30',
    venue: 'Computer Centre, Lab 1',
    organizer: 'Prometheus — Technology Committee',
    teamSize: '1-3 members',
    prize: '₹40,000',
    banner: 'from-cyan-500 to-sky-600',
    rules: [
      'Individuals or teams of up to 3.',
      'Only the provided dataset and permitted open pre-trained backbones may be used.',
      'Final ranking is based on held-out test accuracy plus a short methodology write-up.',
      'Submissions are capped at 5 per team per day to prevent leaderboard overfitting.',
    ],
    faqs: [
      { question: 'What framework should I use?', answer: 'Any — PyTorch and TensorFlow are both fully supported by the evaluation harness.' },
      { question: 'Is GPU access provided?', answer: 'Limited shared GPU credits are provided to each registered team; details are emailed after registration.' },
    ],
  },
  {
    id: 'evt-bugbash-debugging',
    title: 'Bug Bash: Competitive Debugging Championship',
    description:
      'A fast-paced, individual competitive-debugging contest — participants are handed intentionally broken codebases across multiple languages and race against the clock to fix them. Scoring rewards both speed and correctness.',
    category: 'Coding',
    date: '2026-07-16T15:00:00+05:30',
    registrationDeadline: '2026-07-15T18:00:00+05:30',
    venue: 'Computer Centre, Lab 2',
    organizer: 'Prometheus — Technology Committee',
    teamSize: 'Individual',
    prize: '₹20,000',
    banner: 'from-slate-600 to-slate-800',
    rules: [
      'Individual participation only.',
      'Languages covered: JavaScript, Python, and Java. Participants may skip languages they are unfamiliar with.',
      'No internet access is permitted during the contest except for the provided documentation mirror.',
      'Scoring = bugs fixed correctly × difficulty weight − time penalty.',
    ],
    faqs: [
      { question: 'Do I need to know all three languages?', answer: 'No, you can focus entirely on the language(s) you are strongest in.' },
      { question: 'Is there negative marking?', answer: 'No negative marking, but incorrect fixes do not earn partial credit.' },
    ],
  },
  {
    id: 'evt-growthhack-strategy-sprint',
    title: 'GrowthHack: Product Strategy Sprint',
    description:
      'A scenario-based product-strategy sprint focused on growth: teams are given a stalled product’s metrics dashboard and must diagnose the problem and pitch a prioritized growth roadmap. Built for students aiming at product or growth roles.',
    category: 'Product',
    date: '2026-08-25T09:00:00+05:30',
    registrationDeadline: '2026-08-22T23:59:00+05:30',
    venue: 'Learning Centre 2, Room 210',
    organizer: 'Prometheus — Technology Committee',
    teamSize: '2-4 members',
    prize: '₹35,000',
    banner: 'from-lime-500 to-green-600',
    rules: [
      'Teams of 2 to 4 members.',
      'All analysis must be based solely on the dataset provided at kickoff.',
      'Final deliverable is a 10-slide deck and a 6-minute pitch.',
      'Judging weighs diagnostic rigor and prioritization logic over slide design.',
    ],
    faqs: [
      { question: 'Do we need SQL or analytics tool experience?', answer: 'Basic spreadsheet skills are enough; the dataset is provided as a clean spreadsheet.' },
      { question: 'Can first-year students participate?', answer: 'Yes, this event is open to all years and programmes.' },
    ],
  },
  {
    id: 'evt-figma-frontend-workshop',
    title: 'Figma to Frontend: Design Systems Workshop',
    description:
      'A practical workshop on bridging design and engineering — participants take a Figma design system and implement it as a small responsive React component library, learning how professional design-to-code handoffs actually work.',
    category: 'Workshop',
    date: '2026-09-15T11:00:00+05:30',
    registrationDeadline: '2026-09-10T23:59:00+05:30',
    venue: 'Computer Centre, Lab 3',
    organizer: 'Prometheus — Technology Committee',
    teamSize: 'Individual',
    prize: 'Certificate of Completion',
    banner: 'from-fuchsia-500 to-purple-700',
    rules: [
      'Individual registration only.',
      'Basic familiarity with HTML/CSS is recommended; React experience is helpful but not required.',
      'Bring a laptop with Node.js installed (setup instructions emailed before the workshop).',
    ],
    faqs: [
      { question: 'Do I need to know React beforehand?', answer: 'No, the first hour covers the essentials needed for the exercise.' },
      { question: 'Will the design files be shared afterward?', answer: 'Yes, all participants get access to the Figma file and starter repo after the session.' },
    ],
  },
]
