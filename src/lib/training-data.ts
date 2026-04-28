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
  { number: 1, theme: "Mindset Shift: Executive → Manager", focus: "Stop being a doer. Start being responsible for others' output." },
  { number: 2, theme: "Manager Hygiene & Daily Operating Rhythm", focus: "Build the non-negotiable habits of a Team Leader" },
  { number: 3, theme: "Managing the Team", focus: "Schedules, huddles, discipline, and presence on the floor" },
  { number: 4, theme: "Getting the Job Done Through Others", focus: "Delegation, coaching, and holding the line on standards" },
  { number: 5, theme: "Owning Sales Performance", focus: "Lead allocation, conversion coaching, daily target ownership" },
  { number: 6, theme: "Client Experience & Retention", focus: "Premium service delivery, renewals, at-risk recovery" },
  { number: 7, theme: "CRM, Numbers & Reporting", focus: "Run the studio off data, not gut feel" },
  { number: 8, theme: "Full Ownership: Ops, Marketing & Simulation", focus: "Run the studio end-to-end as a Team Leader" },
];

const uid = () => Math.random().toString(36).slice(2, 10);

export const INITIAL_SESSIONS: Session[] = [
  // Week 1 — Mindset Shift
  { id: uid(), weekNumber: 1, day: "Day 1", title: "From Doer to Leader: The Identity Shift", duration: "2 hrs", date: "2026-05-04", facilitator: "Studio Head + HR",
    topics: ["What changes when you become a Team Leader", "Letting go of being the top performer"],
    subtopics: [
      "Executive mindset vs manager mindset",
      "Your success is now your team's output, not yours",
      "Why your old strengths can become new weaknesses",
      "Common traps: doing it yourself, being everyone's friend, avoiding hard conversations",
      "What a Team Leader at Physique 57 is accountable for",
    ] },
  { id: uid(), weekNumber: 1, day: "Day 2", title: "Authority, Responsibility & Premium Brand Standards", duration: "2 hrs", date: "2026-05-06", facilitator: "Studio Head",
    topics: ["Stepping into authority without arrogance", "Carrying the Physique 57 standard"],
    subtopics: [
      "Earning respect vs demanding it",
      "Managing former peers — boundaries and tone",
      "Representing a luxury brand in every interaction",
      "Owning outcomes, not excuses",
      "The Team Leader's daily non-negotiables",
    ] },

  // Week 2 — Manager Hygiene
  { id: uid(), weekNumber: 2, day: "Day 1", title: "The Team Leader's Daily Operating Rhythm", duration: "2 hrs", date: "2026-05-11", facilitator: "Operations Manager",
    topics: ["Structuring your day as a manager", "What to check, when, and why"],
    subtopics: [
      "Opening checklist: studio, team, system, leads",
      "Mid-day pulse check: numbers vs target",
      "End-of-day review and handover",
      "Weekly planning rhythm",
      "Time-blocking: floor time vs desk time",
    ] },
  { id: uid(), weekNumber: 2, day: "Day 2", title: "Communication Hygiene: Up, Down & Across", duration: "2 hrs", date: "2026-05-13", facilitator: "HR + Studio Head",
    topics: ["Clear, professional communication as a manager"],
    subtopics: [
      "Communicating with your team (clarity > niceness)",
      "Reporting up to the Manager — what, how often, what format",
      "Cross-functional coordination (instructors, marketing, ops)",
      "Written communication standards (WhatsApp, email, reports)",
      "When to escalate vs when to solve",
    ] },

  // Week 3 — Managing the Team
  { id: uid(), weekNumber: 3, day: "Day 1", title: "Scheduling, Shift Coverage & Punctuality", duration: "2 hrs", date: "2026-05-18", facilitator: "Operations Manager",
    topics: ["Building staff schedules", "Ensuring optimal coverage"],
    subtopics: [
      "Reading footfall and peak-hour patterns",
      "Building fair, balanced rosters",
      "Handling leave, swaps and absences",
      "Enforcing punctuality and grooming standards",
      "Backup planning for no-shows",
    ] },
  { id: uid(), weekNumber: 3, day: "Day 2", title: "Daily Huddles & Floor Presence", duration: "2 hrs", date: "2026-05-20", facilitator: "Studio Head",
    topics: ["Running effective huddles", "Being visible on the floor"],
    subtopics: [
      "The 15-minute morning huddle structure",
      "Setting daily targets, priorities and focus areas",
      "Energy, urgency and tone-setting",
      "Walking the floor with intent",
      "Real-time correction without demotivating",
    ] },

  // Week 4 — Getting the Job Done Through Others
  { id: uid(), weekNumber: 4, day: "Day 1", title: "Delegation: Stop Doing, Start Assigning", duration: "2 hrs", date: "2026-05-25", facilitator: "Studio Head",
    topics: ["What to delegate, to whom, and how"],
    subtopics: [
      "Tasks only the TL should do vs everything else",
      "Clear briefs: outcome, deadline, standard",
      "Following up without micromanaging",
      "Building ownership in associates",
      "Recovering when delegation fails",
    ] },
  { id: uid(), weekNumber: 4, day: "Day 2", title: "Coaching, Feedback & Accountability", duration: "2 hrs", date: "2026-05-27", facilitator: "HR + Studio Head",
    topics: ["Real-time coaching", "Holding people accountable"],
    subtopics: [
      "On-the-spot coaching after a sales interaction",
      "The feedback formula: observation → impact → ask",
      "Difficult conversations: late, sloppy, underperforming",
      "Setting clear expectations and consequences",
      "Recognising and reinforcing good behaviour",
    ] },

  // Week 5 — Owning Sales Performance
  { id: uid(), weekNumber: 5, day: "Day 1", title: "Owning Daily & Weekly Sales Targets", duration: "2 hrs", date: "2026-06-01", facilitator: "Sales Lead",
    topics: ["From individual target to studio target"],
    subtopics: [
      "Breaking the weekly target into daily/per-person numbers",
      "Tracking leads, trials, walk-ins, conversions live",
      "Acting on shortfalls before end-of-day",
      "Maintaining urgency without panic",
      "Daily target review with the team",
    ] },
  { id: uid(), weekNumber: 5, day: "Day 2", title: "Lead Allocation, Follow-Up & Conversion Coaching", duration: "2 hrs", date: "2026-06-03", facilitator: "Sales Lead",
    topics: ["Managing the lead pool", "Improving team conversion"],
    subtopics: [
      "Allocating leads by strength, capacity and fairness",
      "Eliminating lead leakage — the follow-up audit",
      "Listening in on calls and trial conversions",
      "Micro-coaching: opening, discovery, objections, close",
      "Holding non-negotiable follow-up SLAs",
    ] },

  // Week 6 — Client Experience & Retention
  { id: uid(), weekNumber: 6, day: "Day 1", title: "Delivering the Premium Client Experience", duration: "2 hrs", date: "2026-06-08", facilitator: "Client Experience Lead",
    topics: ["Luxury service standards from entry to exit"],
    subtopics: [
      "The Physique 57 client journey, moment by moment",
      "Front-desk warmth, recall and personalisation",
      "Handling queries and complaints professionally",
      "When to escalate to the Manager",
      "Recovering a bad experience",
    ] },
  { id: uid(), weekNumber: 6, day: "Day 2", title: "Renewals, Upsell & At-Risk Recovery", duration: "2 hrs", date: "2026-06-10", facilitator: "Retention Lead",
    topics: ["Driving renewals, upgrades and lifetime value"],
    subtopics: [
      "Spotting at-risk clients (attendance, mood, feedback)",
      "Re-engagement playbook for inactive clients",
      "Renewal conversations without discounting",
      "Upsell and upgrade triggers",
      "Working with instructors to protect retention",
    ] },

  // Week 7 — CRM, Numbers & Reporting
  { id: uid(), weekNumber: 7, day: "Day 1", title: "CRM Discipline & Data You Must Trust", duration: "2 hrs", date: "2026-06-15", facilitator: "Analytics Lead",
    topics: ["Running the studio off the CRM"],
    subtopics: [
      "Non-negotiable CRM entry standards",
      "Daily CRM audit by the Team Leader",
      "Catching missing follow-ups and stale leads",
      "Lead status hygiene",
      "Holding the team to CRM discipline",
    ] },
  { id: uid(), weekNumber: 7, day: "Day 2", title: "Reading Numbers & Reporting Up", duration: "2 hrs", date: "2026-06-17", facilitator: "Analytics Lead + Manager",
    topics: ["Interpreting data and reporting clearly"],
    subtopics: [
      "Daily scorecard: leads, trials, conversion, revenue, retention",
      "Spotting patterns and early warning signals",
      "Writing a clean daily/weekly report to the Manager",
      "From insight to action: Problem → Why → Action",
      "Defending your numbers with evidence",
    ] },

  // Week 8 — Full Ownership
  { id: uid(), weekNumber: 8, day: "Day 1", title: "Studio Operations & Marketing Execution", duration: "2 hrs", date: "2026-06-22", facilitator: "Operations + Marketing Lead",
    topics: ["Running the floor", "Supporting campaigns on-ground"],
    subtopics: [
      "Front-desk, check-ins, payments, membership flow",
      "Studio presentation, cleanliness, readiness",
      "Executing promotions and studio events",
      "Capturing feedback on lead quality",
      "Closing the loop with marketing",
    ] },
  { id: uid(), weekNumber: 8, day: "Day 2", title: "Live Simulation: Run the Studio for a Day", duration: "2 hrs", date: "2026-06-24", facilitator: "Studio Head + HR",
    topics: ["End-to-end Team Leader simulation"],
    subtopics: [
      "Opening huddle, target-setting and allocation",
      "Live problem-solving (no-shows, complaints, shortfall)",
      "Real-time coaching on the floor",
      "End-of-day review and reporting up",
      "Readiness assessment and promotion decision criteria",
    ] },
];

export const newId = uid;
