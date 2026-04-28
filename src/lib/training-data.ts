export type Session = {
  id: string;
  weekNumber: number;
  day: "Day 1" | "Day 2";
  title: string;
  topics: string[];
  subtopics: string[];
  duration: string;
  facilitator: string;
  date?: string;
};

export type Week = {
  number: number;
  theme: string;
  focus: string;
};

export const WEEKS: Week[] = [
  { number: 1, theme: "Mindset Shift: Executive → Manager", focus: "Stop being the top performer. Start being the person who makes 3–4 others perform." },
  { number: 2, theme: "Manager Hygiene & Daily Operating Rhythm", focus: "Build the non-negotiable daily habits of a Physique 57 Team Leader." },
  { number: 3, theme: "Leading a Team of 3–4 Associates", focus: "Schedules, huddles, presence and discipline on the studio floor." },
  { number: 4, theme: "Getting the Job Done Through Others", focus: "Delegate, coach and hold the line — without doing it all yourself." },
  { number: 5, theme: "Owning Studio Sales Performance", focus: "Lead allocation, conversion coaching and daily target ownership for your pod." },
  { number: 6, theme: "Premium Client Experience & Retention", focus: "Deliver the Physique 57 standard from entry to exit, and protect LTV." },
  { number: 7, theme: "CRM, Numbers & Reporting Up", focus: "Run the studio off data — and report it cleanly to Jimmeey & the leadership." },
  { number: 8, theme: "Full Ownership: Ops, Marketing & Live Simulation", focus: "Run your studio end-to-end as a Team Leader for a full day." },
];

const FACILITATOR = "Jimmeey — Head of Sales & Client Servicing";

const uid = () => Math.random().toString(36).slice(2, 10);

export const INITIAL_SESSIONS: Session[] = [
  // ───────── WEEK 1 — Mindset Shift ─────────
  {
    id: uid(), weekNumber: 1, day: "Day 1",
    title: "From Top Performer to Team Leader: The Identity Shift",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-04",
    topics: [
      "What actually changes the day you become a Team Leader",
      "Letting go of being the studio's top closer",
    ],
    subtopics: [
      "Who you were as an Associate vs who you need to become as a TL",
      "Your scorecard is no longer your personal sales — it's your pod's number",
      "Why the strengths that got you promoted (hustle, ego, doing it yourself) will now hurt you",
      "The 4 traps every new manager falls into: doing it yourself, being everyone's friend, dodging hard conversations, hiding behind activity",
      "What Physique 57 India expects from a Team Leader (per the JD): revenue, team, client experience, CRM discipline, ops, retention",
      "Leading 3–4 Associates: small team ≠ small responsibility",
      "Honest self-assessment: 'What do I need to stop doing?'",
    ],
  },
  {
    id: uid(), weekNumber: 1, day: "Day 2",
    title: "Authority, Respect & Carrying the Physique 57 Standard",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-06",
    topics: [
      "Stepping into authority without ego",
      "Representing a premium, luxury fitness brand",
    ],
    subtopics: [
      "The difference between being liked and being respected — and why you need the second one",
      "Managing people who were your peers last week: tone, boundaries, first conversations",
      "How to handle 'we used to be friends' moments without drama",
      "What 'premium' actually looks like in a Physique 57 studio: grooming, language, posture, energy",
      "You set the temperature: if you're sloppy, the studio is sloppy",
      "Owning outcomes: 'the team didn't deliver' = you didn't deliver",
      "Your daily non-negotiables as a TL — written down and committed to",
    ],
  },

  // ───────── WEEK 2 — Manager Hygiene ─────────
  {
    id: uid(), weekNumber: 2, day: "Day 1",
    title: "The Team Leader's Daily Operating Rhythm at Physique 57",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-11",
    topics: [
      "Structuring your day so nothing falls through",
      "What to check, when to check it, why it matters",
    ],
    subtopics: [
      "Pre-opening: walk the studio like a client would — what do you see, smell, hear?",
      "Opening checklist: studio readiness, team grooming, schedule on screen, lead list pulled, CRM open",
      "The 9 AM huddle: what you say, what you ask, what you set",
      "Mid-day pulse check (1–2 PM): leads called, trials confirmed, conversions logged, gaps vs target",
      "Peak hour control (5–8 PM): floor presence, not desk hiding",
      "End-of-day shutdown: numbers logged, follow-ups carried over, handover note, studio reset",
      "Time-blocking: floor time vs desk time vs coaching time",
      "Weekly rhythm: Monday plan, Wednesday mid-week reset, Sunday review for Jimmeey",
    ],
  },
  {
    id: uid(), weekNumber: 2, day: "Day 2",
    title: "Communication Hygiene: With Your Team, With Jimmeey, With Everyone Else",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-13",
    topics: [
      "Talking to your team clearly and respectfully",
      "Reporting up to leadership without noise",
    ],
    subtopics: [
      "Clarity beats niceness: how to give an instruction so it's actually done",
      "Reporting up to Jimmeey: what to share daily, what to flag immediately, what to save for the weekly review",
      "The 3-line update format: 'Where we are vs target / What's working / What I need help with'",
      "Talking to instructors without it becoming a turf war",
      "Coordinating with marketing on campaigns and events",
      "WhatsApp discipline: response times, tone, what belongs on group vs DM",
      "When to escalate to Jimmeey vs when to just solve it yourself",
      "Never bring a problem without a proposed solution",
    ],
  },

  // ───────── WEEK 3 — Leading the Team ─────────
  {
    id: uid(), weekNumber: 3, day: "Day 1",
    title: "Scheduling, Shift Coverage & Studio Discipline",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-18",
    topics: [
      "Building rosters for a 3–4 person team",
      "Holding the line on punctuality and presentation",
    ],
    subtopics: [
      "Reading the studio's footfall pattern: peak class times, walk-in windows, call hours",
      "Building a fair weekly roster across 3–4 Associates — no one over-loaded, no one coasting",
      "Covering peak slots first, admin slots last",
      "Handling leave, swaps, sick days and last-minute no-shows without panic",
      "Punctuality rules: what 'on time' means at Physique 57 (early, groomed, ready)",
      "Grooming and uniform standards — and how to correct them without humiliating",
      "Backup plans: who covers what when someone calls in",
      "Documenting the schedule so the team and Jimmeey always know who's on",
    ],
  },
  {
    id: uid(), weekNumber: 3, day: "Day 2",
    title: "Daily Huddles & Owning the Floor",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-20",
    topics: [
      "Running a huddle that actually changes the day",
      "Being visibly in charge on the floor",
    ],
    subtopics: [
      "The 15-minute morning huddle template: yesterday's number, today's target, lead focus, one client win to chase, one risk to solve",
      "Per-Associate target call-out: each person knows their number for the day",
      "Energy and tone — your team mirrors you",
      "Walking the floor with intent: who's calling, who's converting, who's stuck",
      "Catching a bad sales conversation in real time without embarrassing the Associate",
      "Quick wins between classes — 5-minute coaching nudges",
      "End-of-day huddle: what we did, what we missed, what we fix tomorrow",
      "Celebrating small wins — publicly and specifically",
    ],
  },

  // ───────── WEEK 4 — Getting Work Done Through Others ─────────
  {
    id: uid(), weekNumber: 4, day: "Day 1",
    title: "Delegation: Stop Doing, Start Assigning",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-25",
    topics: [
      "What only the TL should do",
      "What must be pushed to the team",
    ],
    subtopics: [
      "The TL's 'only-me' list: scheduling, target ownership, escalations, reporting to Jimmeey, coaching",
      "Everything else — calls, follow-ups, walk-ins, check-ins — belongs to the Associates",
      "How to give a clear brief: outcome + deadline + standard + what 'done' looks like",
      "Following up without breathing down their neck",
      "Checking work without re-doing it",
      "What to do when an Associate misses the brief — coach, don't rescue",
      "Building ownership: 'this lead is yours from first call to close'",
      "Why doing it yourself feels good in the moment but kills your team long-term",
    ],
  },
  {
    id: uid(), weekNumber: 4, day: "Day 2",
    title: "Coaching, Feedback & Hard Conversations",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-05-27",
    topics: [
      "Real-time coaching after every interaction",
      "Holding a 3–4 person team accountable, week after week",
    ],
    subtopics: [
      "On-the-spot coaching after a trial conversion or call: what worked, what to try next time",
      "The feedback formula: 'Here's what I saw → here's the impact → here's what I'd like you to try'",
      "Praise loudly, correct privately",
      "The hard conversation script: late again, sloppy CRM, missed follow-ups, low energy",
      "Setting clear expectations and clear consequences — and following through",
      "Weekly 1:1 with each Associate (15 mins): numbers, blockers, one thing to improve",
      "Spotting attitude issues vs skill issues — and treating them differently",
      "When to involve Jimmeey vs when to handle it yourself",
    ],
  },

  // ───────── WEEK 5 — Owning Sales Performance ─────────
  {
    id: uid(), weekNumber: 5, day: "Day 1",
    title: "Owning the Studio's Daily & Weekly Sales Number",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-01",
    topics: [
      "From 'my target' to 'our target'",
      "Driving the number every single day",
    ],
    subtopics: [
      "Breaking the studio's weekly target into daily numbers, and daily numbers into per-Associate numbers",
      "Knowing your math: leads × conversion × ticket size × retention",
      "Tracking live: leads in, trials booked, trials converted, revenue closed — by 1 PM, 5 PM, EOD",
      "Acting on shortfalls before end of day, not after",
      "Urgency without panic: how to push the team without breaking them",
      "What to do on a slow day vs a flooded day",
      "The TL's revenue moves: re-allocating leads, jumping on hot trials, calling lapsed clients yourself",
      "End-of-day number check-in with Jimmeey",
    ],
  },
  {
    id: uid(), weekNumber: 5, day: "Day 2",
    title: "Lead Allocation, Follow-Up Discipline & Conversion Coaching",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-03",
    topics: [
      "Managing the lead pool across 3–4 Associates",
      "Coaching better sales conversations",
    ],
    subtopics: [
      "Allocating leads by strength, capacity, and fairness — not favouritism",
      "Hot leads to your strongest closer, nurture leads to your most patient Associate",
      "The follow-up audit: every morning, every Associate, every open lead",
      "Killing lead leakage: no lead untouched for more than 24 hours",
      "Sitting in on trial conversions and calls — listening, not interrupting",
      "Micro-coaching the funnel: opening, discovery, value pitch, objection handling, close",
      "Premium positioning: never lead with discounts, always lead with results and experience",
      "What to do with a 'thinking about it' client — the Physique 57 way",
      "Re-engagement of cold leads from the last 90 days",
    ],
  },

  // ───────── WEEK 6 — Client Experience & Retention ─────────
  {
    id: uid(), weekNumber: 6, day: "Day 1",
    title: "Delivering the Physique 57 Premium Client Experience",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-08",
    topics: [
      "Luxury service from the moment they walk in",
      "Owning every touchpoint",
    ],
    subtopics: [
      "Mapping the full client journey: booking → arrival → check-in → class → exit → follow-up",
      "Front-desk warmth: greeting by name, eye contact, energy, recall of their last class",
      "Personalisation that feels effortless: instructor preferences, schedule patterns, milestones",
      "Handling complaints without defensiveness: listen, acknowledge, fix, follow up",
      "When to comp, when to apologise, when to escalate to Jimmeey",
      "Recovering a bad experience so the client tells the story differently",
      "Coaching your team on language: never 'sorry boss', always confident and warm",
      "Studio environment: music, lighting, smell, cleanliness — the silent service",
    ],
  },
  {
    id: uid(), weekNumber: 6, day: "Day 2",
    title: "Renewals, Upsell & Spotting At-Risk Clients",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-10",
    topics: [
      "Driving renewals and upgrades",
      "Catching drop-offs before they leave",
    ],
    subtopics: [
      "Why retention is cheaper, faster and more profitable than new acquisition",
      "Reading the at-risk signals: attendance drop, mood shift, instructor feedback, missed payments",
      "The re-engagement playbook for inactive clients: who calls, what you say, when to follow up",
      "Renewal conversations that don't feel transactional",
      "Holding the line on price: how to handle 'can you give me a discount?'",
      "Upsell triggers: results milestones, schedule changes, lifestyle moments",
      "Working with instructors as your retention partners — not separate teams",
      "Tracking your retention number weekly and reporting it to Jimmeey",
    ],
  },

  // ───────── WEEK 7 — CRM, Numbers & Reporting ─────────
  {
    id: uid(), weekNumber: 7, day: "Day 1",
    title: "CRM Discipline: The Single Source of Truth",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-15",
    topics: [
      "Running the studio off the CRM, not memory",
      "Holding the team to non-negotiable data hygiene",
    ],
    subtopics: [
      "Why 'I'll update it later' is the most expensive sentence in the studio",
      "Non-negotiable CRM entry standards: every lead, every interaction, every status, same day",
      "The TL's daily 15-minute CRM audit: open leads, missed follow-ups, stale statuses, blank fields",
      "Lead status hygiene: what each stage means and when it moves",
      "Catching 'ghost leads' — entered but never worked",
      "Holding the team accountable: 'if it's not in the CRM, it didn't happen'",
      "Using the CRM to coach: pulling up an Associate's pipeline in a 1:1",
      "Clean CRM = clean reporting up to Jimmeey",
    ],
  },
  {
    id: uid(), weekNumber: 7, day: "Day 2",
    title: "Reading the Numbers & Reporting Up to Jimmeey",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-17",
    topics: [
      "Interpreting your studio's data",
      "Communicating performance like a leader",
    ],
    subtopics: [
      "Your daily scorecard: leads in, trials booked, conversion %, revenue, renewals, retention",
      "Spotting patterns early: 3 days of low conversion is a problem, not a coincidence",
      "Diagnosing the gap: is it lead quality, follow-up speed, conversation quality, or pricing pushback?",
      "The Problem → Why → Action format every report should follow",
      "Writing a clean daily report (5 lines) and a tight weekly report (1 page) for Jimmeey",
      "Defending your numbers with evidence, not excuses",
      "What to do when you've missed target two days in a row",
      "Asking for help the right way — early, specific, with context",
    ],
  },

  // ───────── WEEK 8 — Full Ownership ─────────
  {
    id: uid(), weekNumber: 8, day: "Day 1",
    title: "Studio Operations & On-Ground Marketing Execution",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-22",
    topics: [
      "Running the floor end-to-end",
      "Making campaigns convert on the ground",
    ],
    subtopics: [
      "Front-desk flow: check-ins, payments, membership renewals, walk-ins — all without a queue",
      "Studio presentation: the 'is this Physique 57?' test, every single morning",
      "Coordinating with the marketing team on upcoming campaigns and events",
      "Briefing the team on a new offer: what to say, what not to say, what to upsell to",
      "Executing studio events: pre-promotion, day-of, post-event follow-up",
      "Capturing lead-quality feedback and sending it back to marketing",
      "Closing the loop: campaign → leads → trials → conversion → revenue — and reporting it",
      "What 'on-brand execution' looks like at Physique 57 India",
    ],
  },
  {
    id: uid(), weekNumber: 8, day: "Day 2",
    title: "Live Simulation: Run the Studio for a Full Day",
    duration: "2 hrs", facilitator: FACILITATOR, date: "2026-06-24",
    topics: [
      "End-to-end Team Leader simulation, observed by Jimmeey",
      "Promotion-readiness assessment",
    ],
    subtopics: [
      "Open the studio: walk-through, team check, system check, lead pull",
      "Run the morning huddle in front of Jimmeey",
      "Allocate leads, set per-person targets, set the day's focus",
      "Live curveballs: a no-show Associate, an angry client, a missed target by 1 PM, a marketing campaign launching today",
      "Real-time coaching of an Associate after a trial conversion",
      "End-of-day review: numbers, wins, misses, tomorrow's plan",
      "Write the daily report to Jimmeey on the spot",
      "1:1 debrief with Jimmeey: strengths, gaps, ready / not yet / needs more time",
      "Final commitment: 'Here's the kind of Team Leader I'm going to be at Physique 57'",
    ],
  },
];

export const newId = uid;
