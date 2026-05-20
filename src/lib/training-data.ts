export type TrainingMode =
  | "In-Studio"
  | "Classroom"
  | "Virtual (Zoom)"
  | "Hybrid"
  | "On-Floor Shadow"
  | "Roleplay Lab"
  | "1:1 Coaching";

export const SESSION_STATUSES = ["pending", "rescheduled", "completed"] as const;

export type SessionStatus = (typeof SESSION_STATUSES)[number];

export const SESSION_STATUS_LABELS: Record<SessionStatus, string> = {
  pending: "Pending",
  rescheduled: "Rescheduled",
  completed: "Completed",
};

export type Session = {
  id: string;
  weekNumber: number;
  day: "Day 1" | "Day 2";
  title: string;
  status: SessionStatus;
  topics: string[];
  subtopics: string[];
  duration: string;
  facilitator: string;
  date?: string;
  mode: TrainingMode;
  location?: string;
  startTime?: string; // "10:00"
  goals: string[];
  outcomes: string[];
  preWork?: string;
  materials: string[];
  assessment?: string;
  notes?: string;
};

export type Week = {
  number: number;
  theme: string;
  focus: string;
  goal: string;
  successMetric: string;
};

export const WEEKS: Week[] = [
  {
    number: 1,
    theme: "Mindset Shift: Executive → Manager",
    focus: "Stop being the top performer. Start being the person who makes 3–4 others perform.",
    goal: "TL internalises that their job is no longer to sell — it is to make their pod sell.",
    successMetric: "TL can articulate the shift in their own words and lists 5 things they will stop doing.",
  },
  {
    number: 2,
    theme: "Manager Hygiene & Daily Operating Rhythm",
    focus: "Build the non-negotiable daily habits of a Physique 57 Team Leader.",
    goal: "TL runs a structured day with opening, mid-day, peak and closing routines.",
    successMetric: "TL produces a daily checklist and a clean EOD report 5 days in a row.",
  },
  {
    number: 3,
    theme: "Leading a Team of 3–4 Associates",
    focus: "Schedules, huddles, presence and discipline on the studio floor.",
    goal: "TL owns the roster, runs daily huddles, and is visibly in charge on the floor.",
    successMetric: "Roster published weekly; huddle held daily; punctuality at 100%.",
  },
  {
    number: 4,
    theme: "Getting the Job Done Through Others",
    focus: "Delegate, coach and hold the line — without doing it all yourself.",
    goal: "TL delegates clearly, coaches in real time, and runs hard conversations.",
    successMetric: "Each Associate has a weekly 1:1; at least 2 documented coaching moments per week.",
  },
  {
    number: 5,
    theme: "Owning Studio Sales Performance",
    focus: "Lead allocation, conversion coaching and daily target ownership for your pod.",
    goal: "TL owns the studio number daily and acts on shortfalls before EOD.",
    successMetric: "Daily target tracked by 1 PM, 5 PM, EOD; shortfall actions logged.",
  },
  {
    number: 6,
    theme: "Premium Client Experience & Retention",
    focus: "Deliver the Physique 57 standard from entry to exit, and protect LTV.",
    goal: "TL upholds luxury service standards and drives retention/renewals.",
    successMetric: "Renewals tracked weekly; at-risk list reviewed every Monday.",
  },
  {
    number: 7,
    theme: "CRM, Numbers & Reporting Up",
    focus: "Run the studio off data — and report it cleanly to Jimmeey & leadership.",
    goal: "TL runs the studio off the CRM and reports in the Problem → Why → Action format.",
    successMetric: "Daily CRM audit completed; clean daily + weekly report submitted on time.",
  },
  {
    number: 8,
    theme: "Full Ownership: Ops, Marketing & Live Simulation",
    focus: "Run your studio end-to-end as a Team Leader for a full day.",
    goal: "TL passes a live, observed simulation and is signed off as promotion-ready.",
    successMetric: "Simulation scorecard ≥ 80%; Jimmeey signs off readiness.",
  },
];

const FACILITATOR = "Jimmeey — Head of Sales & Client Servicing";

const uid = () => Math.random().toString(36).slice(2, 10);

// Helper to keep session declarations clean
const S = (
  weekNumber: number,
  day: "Day 1" | "Day 2",
  date: string,
  mode: TrainingMode,
  title: string,
  topics: string[],
  subtopics: string[],
  goals: string[],
  outcomes: string[],
  materials: string[],
  preWork: string,
  assessment: string,
): Session => ({
  id: uid(),
  weekNumber,
  day,
  date,
  mode,
  status: "pending",
  title,
  topics,
  subtopics,
  goals,
  outcomes,
  materials,
  preWork,
  assessment,
  duration: "2 hrs",
  startTime: "11:00",
  location: "Physique 57 Studio — Mumbai",
  facilitator: FACILITATOR,
  notes: "",
});

export const INITIAL_SESSIONS: Session[] = [
  // ───────── WEEK 1 ─────────
  S(1, "Day 1", "2026-05-06", "Virtual (Zoom)",
    "From Top Performer to Team Leader: The Identity Shift",
    [
      "What actually changes the day you become a Team Leader",
      "Letting go of being the studio's top closer",
    ],
    [
      "Who you were as an Associate vs who you need to become as a TL",
      "Your scorecard is no longer your personal sales — it's your pod's number",
      "Why the strengths that got you promoted (hustle, ego, doing it yourself) will now hurt you",
      "The 4 traps every new manager falls into: doing it yourself, being everyone's friend, dodging hard conversations, hiding behind activity",
      "What Physique 57 India expects from a Team Leader (per the JD)",
      "Leading 3–4 Associates: small team ≠ small responsibility",
      "Honest self-assessment: 'What do I need to stop doing?'",
    ],
    [
      "Internalise the Executive → Manager identity shift",
      "Accept that team output is now the personal scorecard",
      "Identify personal traps to avoid in the first 90 days",
    ],
    [
      "Written list of 5 behaviours to stop, 5 to start",
      "Personal TL identity statement (one paragraph)",
    ],
    ["JD copy", "Identity-shift worksheet", "Whiteboard"],
    "Read the Studio Supervisor JD twice. Write down the 3 hardest parts of the role for you personally.",
    "Submit identity statement + stop/start list to Jimmeey by EOD.",
  ),
  S(1, "Day 2", "2026-05-08", "Virtual (Zoom)",
    "Authority, Respect & Carrying the Physique 57 Standard",
    [
      "Stepping into authority without ego",
      "Representing a premium, luxury fitness brand",
    ],
    [
      "Difference between being liked and being respected",
      "Managing former peers: tone, boundaries, first conversations",
      "Handling 'we used to be friends' moments without drama",
      "What 'premium' looks like at Physique 57: grooming, language, posture, energy",
      "You set the temperature — if you're sloppy, the studio is sloppy",
      "Owning outcomes: 'the team didn't deliver' = you didn't deliver",
      "Your daily non-negotiables, written and committed to",
    ],
    [
      "Step into authority comfortably and respectfully",
      "Define personal non-negotiables aligned with the brand",
    ],
    [
      "Signed Team Leader non-negotiables document",
      "Roleplay: 3 'former peer' conversations completed",
    ],
    ["Brand standards deck", "Roleplay scripts", "Mirror / video for grooming check"],
    "Pick 2 difficult peer-to-leader conversations you anticipate. Bring them to the session.",
    "Pass roleplay assessment by Jimmeey on tone, boundaries and brand presentation.",
  ),

  // ───────── WEEK 2 ─────────
  S(2, "Day 1", "2026-05-13", "In-Studio",
    "The Team Leader's Daily Operating Rhythm at Physique 57",
    [
      "Structuring your day so nothing falls through",
      "What to check, when to check it, why it matters",
    ],
    [
      "Pre-opening: walk the studio like a client would",
      "Opening checklist: studio readiness, team grooming, schedule, leads, CRM",
      "9 AM huddle: what you say, ask and set",
      "Mid-day pulse check (1–2 PM)",
      "Peak hour control (5–8 PM): floor presence, not desk hiding",
      "End-of-day shutdown: numbers, follow-ups, handover, reset",
      "Time-blocking: floor vs desk vs coaching",
      "Weekly rhythm: Mon plan, Wed reset, Sun review for Jimmeey",
    ],
    [
      "Build a personal daily operating rhythm",
      "Practise opening, mid-day, peak and closing routines on the actual floor",
    ],
    [
      "Personal Daily TL Checklist (laminated, used live)",
      "First clean EOD report submitted",
    ],
    ["Daily checklist template", "EOD report template", "Studio access"],
    "Observe your current Studio Supervisor for one full day and note their routine.",
    "Run the studio's opening + huddle live, observed by Jimmeey.",
  ),
  S(2, "Day 2", "2026-05-15", "Virtual (Zoom)",
    "Communication Hygiene: With Your Team, With Jimmeey, With Everyone Else",
    [
      "Talking to your team clearly and respectfully",
      "Reporting up to leadership without noise",
    ],
    [
      "Clarity beats niceness — how to give an instruction so it's actually done",
      "Reporting up to Jimmeey: daily, immediate, weekly cadence",
      "The 3-line update format: position vs target / what's working / what I need",
      "Talking to instructors without turf wars",
      "Coordinating with marketing on campaigns and events",
      "WhatsApp discipline: response time, tone, group vs DM",
      "When to escalate vs when to solve",
      "Never bring a problem without a proposed solution",
    ],
    [
      "Communicate clearly down, up and across",
      "Adopt the 3-line reporting format with Jimmeey",
    ],
    [
      "First clean daily WhatsApp report sent to Jimmeey",
      "Drafted communication SOP for the pod",
    ],
    ["Reporting templates", "Sample WhatsApp updates", "Communication SOP draft"],
    "Save the last 7 days of your team WhatsApp messages — we'll critique them.",
    "Send 5 clean daily reports in the format over the next week.",
  ),

  // ───────── WEEK 3 ─────────
  S(3, "Day 1", "2026-05-20", "Virtual (Zoom)",
    "Scheduling, Shift Coverage & Studio Discipline",
    [
      "Building rosters for a 3–4 person team",
      "Holding the line on punctuality and presentation",
    ],
    [
      "Reading footfall: peak class times, walk-in windows, call hours",
      "Building a fair weekly roster — no one over-loaded, no one coasting",
      "Cover peak slots first, admin slots last",
      "Handling leave, swaps, sick days, last-minute no-shows",
      "Punctuality: what 'on time' means at Physique 57",
      "Grooming and uniform standards — correcting without humiliating",
      "Backup planning",
      "Documenting the schedule so the team and Jimmeey always know",
    ],
    [
      "Build and publish next week's roster",
      "Define and enforce punctuality + grooming standards",
    ],
    [
      "Published 4-week rolling roster",
      "Backup-cover plan documented",
    ],
    ["Roster template", "Footfall report (last 4 weeks)", "Grooming standards sheet"],
    "Pull the studio's last 4 weeks of footfall and class data.",
    "Roster reviewed and signed off by Jimmeey before publishing.",
  ),
  S(3, "Day 2", "2026-05-22", "On-Floor Shadow",
    "Daily Huddles & Owning the Floor",
    [
      "Running a huddle that actually changes the day",
      "Being visibly in charge on the floor",
    ],
    [
      "15-minute morning huddle template: yesterday → today → focus → win → risk",
      "Per-Associate target call-out",
      "Energy and tone — your team mirrors you",
      "Walking the floor with intent",
      "Catching a bad sales conversation in real time without embarrassing the Associate",
      "5-minute coaching nudges between classes",
      "End-of-day huddle",
      "Celebrating small wins publicly and specifically",
    ],
    [
      "Run a real morning huddle live",
      "Hold visible floor presence through peak hours",
    ],
    [
      "First huddle delivered, observed and scored",
      "Floor-presence log for one full day",
    ],
    ["Huddle template", "Floor-presence checklist", "Stopwatch (15-min discipline)"],
    "Write your first huddle script and rehearse it once before the session.",
    "Jimmeey observes live huddle + 2 hours on the floor and scores against rubric.",
  ),

  // ───────── WEEK 4 ─────────
  S(4, "Day 1", "2026-05-27", "Roleplay Lab",
    "Delegation: Stop Doing, Start Assigning",
    [
      "What only the TL should do",
      "What must be pushed to the team",
    ],
    [
      "TL's 'only-me' list: scheduling, target ownership, escalations, reporting, coaching",
      "Everything else — calls, follow-ups, walk-ins, check-ins — belongs to the Associates",
      "Clear brief: outcome + deadline + standard + what 'done' looks like",
      "Following up without micromanaging",
      "Checking work without re-doing it",
      "When an Associate misses the brief: coach, don't rescue",
      "Building ownership: 'this lead is yours from first call to close'",
      "Why doing it yourself feels good but kills your team",
    ],
    [
      "Master a clean delegation brief",
      "Practise follow-up without micromanagement",
    ],
    [
      "Personal delegation matrix completed",
      "3 delegation roleplays passed",
    ],
    ["Delegation matrix template", "Roleplay scenarios", "Brief template"],
    "List every task you currently do in a week. Tag each as Only-Me / Delegate / Eliminate.",
    "Submit delegation matrix; pass 3 live roleplays scored by Jimmeey.",
  ),
  S(4, "Day 2", "2026-05-29", "Roleplay Lab",
    "Coaching, Feedback & Hard Conversations",
    [
      "Real-time coaching after every interaction",
      "Holding a 3–4 person team accountable, week after week",
    ],
    [
      "On-the-spot coaching after a trial conversion or call",
      "Feedback formula: observation → impact → ask",
      "Praise loudly, correct privately",
      "Hard conversation scripts: late, sloppy CRM, missed follow-ups, low energy",
      "Setting clear expectations and clear consequences",
      "Weekly 15-min 1:1 with each Associate",
      "Attitude vs skill — and treating them differently",
      "When to involve Jimmeey vs handle yourself",
    ],
    [
      "Deliver clean feedback using the formula",
      "Run a structured weekly 1:1",
    ],
    [
      "1:1 template designed and tested with one Associate",
      "Hard-conversation roleplay passed",
    ],
    ["1:1 template", "Feedback formula card", "Roleplay scenarios x 5"],
    "Identify one Associate behaviour you've been avoiding addressing. Bring it.",
    "Roleplay assessment by Jimmeey on a real avoided conversation.",
  ),

  // ───────── WEEK 5 ─────────
  S(5, "Day 1", "2026-06-03", "Virtual (Zoom)",
    "Owning the Studio's Daily & Weekly Sales Number",
    [
      "From 'my target' to 'our target'",
      "Driving the number every single day",
    ],
    [
      "Breaking weekly target → daily → per-Associate",
      "Knowing your math: leads × conversion × ticket × retention",
      "Tracking live: leads in, trials booked, trials converted, revenue closed — by 1 PM, 5 PM, EOD",
      "Acting on shortfalls before EOD, not after",
      "Urgency without panic",
      "Slow day vs flooded day playbooks",
      "TL's revenue moves: re-allocating leads, jumping on hot trials, calling lapsed clients yourself",
      "End-of-day number check-in with Jimmeey",
    ],
    [
      "Own the studio number daily",
      "Act on shortfalls before close of day",
    ],
    [
      "Personal target-tracking sheet built",
      "Shortfall playbook documented",
    ],
    ["Target template", "Studio P&L snapshot", "Conversion math sheet"],
    "Pull last 4 weeks of studio sales and break down where the number actually came from.",
    "Run one full sales week with live tracking, reviewed by Jimmeey.",
  ),
  S(5, "Day 2", "2026-06-05", "On-Floor Shadow",
    "Lead Allocation, Follow-Up Discipline & Conversion Coaching",
    [
      "Managing the lead pool across 3–4 Associates",
      "Coaching better sales conversations",
    ],
    [
      "Allocating leads by strength, capacity and fairness — not favouritism",
      "Hot leads to your strongest closer; nurture leads to your most patient Associate",
      "Daily follow-up audit",
      "Killing leakage: no lead untouched > 24 hours",
      "Sitting in on trials and calls — listen, don't interrupt",
      "Micro-coaching the funnel: opening, discovery, value, objections, close",
      "Premium positioning — never lead with discount",
      "'Thinking about it' clients — the Physique 57 way",
      "Re-engaging cold leads from the last 90 days",
    ],
    [
      "Run a live follow-up audit",
      "Coach one trial conversion in real time",
    ],
    [
      "Lead allocation framework documented",
      "One observed coaching moment scored",
    ],
    ["CRM access", "Allocation framework", "Coaching rubric"],
    "Pull all open leads in the studio. Sort by status and age before the session.",
    "Live coaching observed by Jimmeey on a real trial conversion.",
  ),

  // ───────── WEEK 6 ─────────
  S(6, "Day 1", "2026-06-10", "In-Studio",
    "Delivering the Physique 57 Premium Client Experience",
    [
      "Luxury service from the moment they walk in",
      "Owning every touchpoint",
    ],
    [
      "Mapping the full client journey: booking → arrival → check-in → class → exit → follow-up",
      "Front-desk warmth: greeting by name, eye contact, energy, recall",
      "Personalisation that feels effortless",
      "Handling complaints without defensiveness",
      "When to comp, apologise, escalate to Jimmeey",
      "Recovering a bad experience",
      "Coaching language: never 'sorry boss', always confident and warm",
      "Studio environment: music, lighting, smell, cleanliness — the silent service",
    ],
    [
      "Deliver the full client journey at premium standard",
      "Coach the team on language and presence",
    ],
    [
      "Documented client journey map for your studio",
      "Service-recovery script library",
    ],
    ["Client journey template", "Service-recovery scripts", "Live studio walk-through"],
    "Walk into 2 luxury hospitality venues this week. Note 5 things they do at touchpoints.",
    "Mystery-client check on your studio scored against Physique 57 standards.",
  ),
  S(6, "Day 2", "2026-06-12", "Virtual (Zoom)",
    "Renewals, Upsell & Spotting At-Risk Clients",
    [
      "Driving renewals and upgrades",
      "Catching drop-offs before they leave",
    ],
    [
      "Why retention is cheaper, faster and more profitable",
      "At-risk signals: attendance drop, mood shift, instructor feedback, missed payments",
      "Re-engagement playbook for inactive clients",
      "Renewal conversations that don't feel transactional",
      "Holding the line on price",
      "Upsell triggers: results milestones, schedule changes, lifestyle moments",
      "Working with instructors as retention partners",
      "Tracking retention weekly and reporting to Jimmeey",
    ],
    [
      "Build the studio's at-risk list and re-engagement plan",
      "Run a renewal conversation without discounting",
    ],
    [
      "At-risk client list (top 20)",
      "Re-engagement plan with owner + due date",
    ],
    ["Renewal scripts", "At-risk dashboard", "LTV calculator"],
    "Pull the list of clients whose attendance dropped >40% in the last 30 days.",
    "Roleplay 3 renewal conversations + present at-risk plan to Jimmeey.",
  ),

  // ───────── WEEK 7 ─────────
  S(7, "Day 1", "2026-06-17", "Hybrid",
    "CRM Discipline: The Single Source of Truth",
    [
      "Running the studio off the CRM, not memory",
      "Holding the team to non-negotiable data hygiene",
    ],
    [
      "'I'll update it later' is the most expensive sentence in the studio",
      "Non-negotiable CRM standards: every lead, every interaction, every status, same day",
      "Daily 15-minute CRM audit: open leads, missed follow-ups, stale statuses, blank fields",
      "Lead status hygiene",
      "Catching ghost leads",
      "'If it's not in the CRM, it didn't happen'",
      "Using CRM to coach — pulling up an Associate's pipeline in 1:1",
      "Clean CRM = clean reporting up",
    ],
    [
      "Run a daily CRM audit independently",
      "Hold the team to CRM standards",
    ],
    [
      "Personal CRM audit checklist",
      "First weekly CRM hygiene report submitted",
    ],
    ["CRM access", "Audit checklist", "Sample reports"],
    "Audit your own pipeline today. Count entries that fail the standards.",
    "Submit 5 daily CRM audits + 1 weekly hygiene report to Jimmeey.",
  ),
  S(7, "Day 2", "2026-06-19", "Virtual (Zoom)",
    "Reading the Numbers & Reporting Up to Jimmeey",
    [
      "Interpreting your studio's data",
      "Communicating performance like a leader",
    ],
    [
      "Daily scorecard: leads, trials, conversion %, revenue, renewals, retention",
      "Spotting patterns early",
      "Diagnosing the gap: lead quality vs follow-up vs conversation vs pricing",
      "Problem → Why → Action format",
      "Clean daily report (5 lines) and weekly report (1 page)",
      "Defending your numbers with evidence, not excuses",
      "What to do when you've missed target two days in a row",
      "Asking for help the right way — early, specific, with context",
    ],
    [
      "Master the Problem → Why → Action format",
      "Produce a clean weekly report",
    ],
    [
      "Submitted weekly report in the format",
      "Live Q&A with Jimmeey on the report",
    ],
    ["Report templates", "Last 4 weeks of studio data", "Sample reports from other studios"],
    "Bring your own studio's last 4 weeks of numbers — not a template.",
    "Present weekly report live to Jimmeey; pass Q&A.",
  ),

  // ───────── WEEK 8 ─────────
  S(8, "Day 1", "2026-06-24", "In-Studio",
    "Studio Operations & On-Ground Marketing Execution",
    [
      "Running the floor end-to-end",
      "Making campaigns convert on the ground",
    ],
    [
      "Front-desk flow: check-ins, payments, renewals, walk-ins — without a queue",
      "Studio presentation: the 'is this Physique 57?' test, every morning",
      "Coordinating with marketing on upcoming campaigns and events",
      "Briefing the team on a new offer",
      "Executing studio events: pre-promotion, day-of, post-event follow-up",
      "Capturing lead-quality feedback for marketing",
      "Closing the loop: campaign → leads → trials → conversion → revenue",
      "On-brand execution at Physique 57 India",
    ],
    [
      "Run end-to-end studio operations for one full shift",
      "Execute one live marketing/campaign moment",
    ],
    [
      "Ops checklist completed and signed off",
      "One campaign or event run on the floor",
    ],
    ["Ops checklist", "Current campaign brief", "Event SOP"],
    "Pull the next live campaign brief and prepare your team briefing.",
    "Live shift ownership observed; campaign execution scored.",
  ),
  S(8, "Day 2", "2026-06-26", "On-Floor Shadow",
    "Live Simulation: Run the Studio for a Full Day",
    [
      "End-to-end Team Leader simulation, observed by Jimmeey",
      "Promotion-readiness assessment",
    ],
    [
      "Open the studio: walk-through, team check, system check, lead pull",
      "Run the morning huddle in front of Jimmeey",
      "Allocate leads, set per-person targets, set the day's focus",
      "Live curveballs: no-show Associate, angry client, missed target by 1 PM, campaign launching today",
      "Real-time coaching of an Associate",
      "End-of-day review",
      "Write the daily report to Jimmeey on the spot",
      "1:1 debrief: strengths, gaps, ready / not yet / needs more time",
      "Final commitment: 'Here's the kind of Team Leader I will be'",
    ],
    [
      "Pass live simulation observed by Jimmeey",
      "Receive promotion-readiness verdict",
    ],
    [
      "Simulation scorecard ≥ 80%",
      "Signed promotion-readiness verdict from Jimmeey",
    ],
    ["Simulation scorecard", "Curveball pack", "Final report template"],
    "Re-read every previous session's outcomes. Be ready to defend each one.",
    "Final scored simulation. Outcome: Ready / Conditional / Needs More Time.",
  ),
];

export const newId = uid;
