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
  { number: 1, theme: "Ownership & Business Thinking", focus: "Shift from salesperson to studio owner mindset" },
  { number: 2, theme: "Advanced Sales Control", focus: "Manage the funnel, not just personal leads" },
  { number: 3, theme: "Follow-Up Systems at Scale", focus: "Eliminate leakage, enforce discipline" },
  { number: 4, theme: "Team Leadership (Real)", focus: "Lead former peers and drive accountability" },
  { number: 5, theme: "Numbers, CRM & Control", focus: "Read data and turn insights into action" },
  { number: 6, theme: "Retention & Lifetime Value", focus: "Protect revenue with retention strategy" },
  { number: 7, theme: "Operations Under Pressure", focus: "Run the floor with composure and clarity" },
  { number: 8, theme: "Marketing + Full Ownership", focus: "End-to-end studio ownership simulation" },
];

const uid = () => Math.random().toString(36).slice(2, 10);

export const INITIAL_SESSIONS: Session[] = [
  // Week 1
  { id: uid(), weekNumber: 1, day: "Day 1", title: "Revenue Ownership Mindset", duration: "2 hrs", facilitator: "Head Coach",
    topics: ["Owner vs salesperson thinking", "Owning outcomes, not activities"],
    subtopics: ["My number vs team vs studio", "Responsibility vs blame", "Daily revenue habits", "Proactive vs reactive"] },
  { id: uid(), weekNumber: 1, day: "Day 2", title: "Studio Economics + Daily Decisions", duration: "2 hrs", facilitator: "Head Coach",
    topics: ["Drivers of studio revenue", "What to prioritize daily"],
    subtopics: ["Leads × Conv × Ticket × Retention", "Cost of empty slots", "Low leads vs low conversion playbook", "Fast vs correct decisions"] },
  // Week 2
  { id: uid(), weekNumber: 2, day: "Day 1", title: "Funnel Control (Supervisor View)", duration: "2 hrs", facilitator: "Sales Lead",
    topics: ["Managing the team funnel"],
    subtopics: ["Lead allocation strategy", "Spotting weak converters", "Rebalancing pipeline", "Daily funnel review"] },
  { id: uid(), weekNumber: 2, day: "Day 2", title: "Conversion + High-Value Selling", duration: "2 hrs", facilitator: "Sales Lead",
    topics: ["Improving team conversion", "Increasing ticket size"],
    subtopics: ["Spotting bad conversations", "Micro-coaching opening/discovery/close", "Premium positioning", "Avoiding discount dependency"] },
  // Week 3
  { id: uid(), weekNumber: 3, day: "Day 1", title: "Follow-Up Discipline at Scale", duration: "2 hrs", facilitator: "Ops Manager",
    topics: ["No lead left behind"],
    subtopics: ["Tracking frameworks", "Daily follow-up audits", "Non-negotiables", "Enforcing discipline"] },
  { id: uid(), weekNumber: 3, day: "Day 2", title: "Lead Leakage + Re-Engagement", duration: "2 hrs", facilitator: "Ops Manager",
    topics: ["Plug leakage, recover lost ops"],
    subtopics: ["No-contact / no-show / no-conversion", "Root cause analysis", "Old lead revival", "Reactivation timing & messaging"] },
  // Week 4
  { id: uid(), weekNumber: 4, day: "Day 1", title: "Managing Former Peers", duration: "2 hrs", facilitator: "HR + Studio Head",
    topics: ["Colleague to leader transition"],
    subtopics: ["Authority without friction", "Handling resistance", "Boundaries", "Avoiding favoritism"] },
  { id: uid(), weekNumber: 4, day: "Day 2", title: "Accountability + Coaching", duration: "2 hrs", facilitator: "Studio Head",
    topics: ["Driving consistent performance"],
    subtopics: ["Clear expectations", "Daily tracking", "Calling out underperformance", "Sharp feedback loops"] },
  // Week 5
  { id: uid(), weekNumber: 5, day: "Day 1", title: "Reading Numbers Like a Leader", duration: "2 hrs", facilitator: "Analytics Lead",
    topics: ["Interpreting performance data"],
    subtopics: ["Daily metrics", "Pattern recognition", "Early warning signals", "Daily scorecard review"] },
  { id: uid(), weekNumber: 5, day: "Day 2", title: "CRM Discipline + Action from Data", duration: "2 hrs", facilitator: "Analytics Lead",
    topics: ["System usage", "Insight to action"],
    subtopics: ["Non-negotiable CRM rules", "Auditing entries", "Problem → Why → Action", "Tracking impact"] },
  // Week 6
  { id: uid(), weekNumber: 6, day: "Day 1", title: "Retention as a Revenue Lever", duration: "2 hrs", facilitator: "Retention Lead",
    topics: ["Why retention > acquisition"],
    subtopics: ["Cost of losing a client", "Lifetime value math", "Retention KPIs", "Engagement signals"] },
  { id: uid(), weekNumber: 6, day: "Day 2", title: "At-Risk Detection + Renewals", duration: "2 hrs", facilitator: "Retention Lead",
    topics: ["Spot risk, drive renewals"],
    subtopics: ["Attendance drops", "Instructor feedback loop", "Renewal scripts (non-pushy)", "Urgency without discounts"] },
  // Week 7
  { id: uid(), weekNumber: 7, day: "Day 1", title: "Running the Floor", duration: "2 hrs", facilitator: "Studio Head",
    topics: ["Real-time studio control"],
    subtopics: ["Peak hour management", "Walk-in vs calls", "Staff allocation", "On-the-go problem solving"] },
  { id: uid(), weekNumber: 7, day: "Day 2", title: "Process Discipline + Prioritization", duration: "2 hrs", facilitator: "Ops Manager",
    topics: ["Consistency under pressure"],
    subtopics: ["SOP adherence", "Handling breakdowns", "Delegation vs doing", "Staying composed"] },
  // Week 8
  { id: uid(), weekNumber: 8, day: "Day 1", title: "Marketing–Sales Alignment", duration: "2 hrs", facilitator: "Marketing Lead",
    topics: ["Make campaigns convert"],
    subtopics: ["Lead quality feedback", "On-ground execution", "Event conversion", "Closing the loop"] },
  { id: uid(), weekNumber: 8, day: "Day 2", title: "Ownership Simulation + Leadership Maturity", duration: "2 hrs", facilitator: "Studio Head + HR",
    topics: ["Run the studio independently"],
    subtopics: ["Full day simulation", "Live problem solving", "Consistency vs intensity", "Solution-oriented mindset"] },
];

export const newId = uid;
