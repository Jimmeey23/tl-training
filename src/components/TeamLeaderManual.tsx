import { useMemo, useState } from "react";
import { ChevronDown, Download, Printer, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ManualModule = {
  id: string;
  number: string;
  title: string;
  tag: string;
  intro: string;
  points: string[];
};

type ManualSection = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  modules: ManualModule[];
};

const MANUAL_SECTIONS: ManualSection[] = [
  {
    id: "rhythm",
    label: "Part I - Daily Rhythm",
    eyebrow: "Part One",
    title: "The Daily Operating Rhythm",
    modules: [
      {
        id: "m1",
        number: "01",
        title: "Pre-Opening - Walk the Studio Like a Client Would",
        tag: "Before First Class - Physical Readiness",
        intro:
          "A client's first impression is formed before a word is spoken. Enter through the client path and remove every friction point before arrival.",
        points: [
          "Check door, signage, scent, temperature, reception desk, locker room, studio floor, bathrooms, sound and tech.",
          "Apply the three-second rule: if a visible issue takes under three seconds to fix, fix it immediately.",
          "Stand at the entrance and ask what a paying client would notice right now.",
        ],
      },
      {
        id: "m2",
        number: "02",
        title: "Opening Checklist - Studio Readiness, Team Grooming, Schedule, Leads, Momence",
        tag: "7:00-7:30 AM - Operational Launch",
        intro:
          "Opening is a ritual, not a loose routine. Every checklist item protects the first Studio Session and the day's revenue rhythm.",
        points: [
          "Confirm studio, locker room, bathrooms, systems, cash, phones, daily offers and unresolved maintenance flags.",
          "Review schedule, capacity, first-timers, renewals, lapsed members, VIPs, instructor arrival and substitutions.",
          "Assign floor, desk, WhatsApp and lead follow-up ownership by name before the day begins.",
        ],
      },
      {
        id: "m3",
        number: "03",
        title: "Shift Huddles - What You Say, Ask, and Set",
        tag: "11:30-11:45 AM + 4:00-4:10 PM - Team Alignment",
        intro:
          "The main alignment point is the 11:30 AM shift handover. A short 4 PM huddle protects the evening peak.",
        points: [
          "Cover energy, day overview, one focus, role ownership and questions in 15 minutes or less.",
          "Use the 4 PM huddle for numbers, open tasks, evening risks and closing ownership.",
          "Avoid complaint sessions, desk-side lectures and vague shared responsibilities.",
        ],
      },
      {
        id: "m4",
        number: "04",
        title: "Mid-Day Pulse Check",
        tag: "1:00-2:00 PM - Course Correction Window",
        intro:
          "Mid-day reveals the gap between morning intention and reality. Pull numbers and course-correct before the day gets away.",
        points: [
          "Check actual check-ins, trials, conversions, lead follow-ups, team energy and open service issues.",
          "If slightly behind, choose one afternoon action. If significantly behind, send a 3-line update before 2 PM.",
          "Treat this as a private 10-minute data check, not a meeting.",
        ],
      },
      {
        id: "m5",
        number: "05",
        title: "Peak Hour Control - Floor Presence, Not Desk Hiding",
        tag: "5:00-8:00 PM - Revenue Critical Window",
        intro:
          "Peak hours hold the strongest revenue and conversion opportunities. A Team Leader belongs on the floor.",
        points: [
          "Stand near the entrance before class, know first-timers, roam reception to studio door to locker room with intent.",
          "Use post-class endorphin moments for natural membership conversations.",
          "Keep admin to zero during peak unless it is client-facing or revenue-driving.",
        ],
      },
      {
        id: "m6",
        number: "06",
        title: "End-of-Day Shutdown - Numbers, Follow-Ups, Handover, Reset",
        tag: "8:00-8:30 PM - Daily Close",
        intro:
          "A clean close makes tomorrow's open easy. Anything left undone becomes friction for the next leader.",
        points: [
          "Pull actual check-ins, revenue, trials, conversions and new leads against target.",
          "Add tomorrow's follow-ups to Momence with owner, channel, date and next action.",
          "Send written handover and EOD update, then reset the studio floor, equipment, lights, AC and lost-and-found.",
        ],
      },
      {
        id: "m7",
        number: "07",
        title: "Time-Blocking - Floor vs Desk vs Coaching",
        tag: "All Day - How You Spend Your Time",
        intro:
          "Without time-blocking, urgency eats the high-value work. Protect floor, desk and coaching modes deliberately.",
        points: [
          "Floor mode is client-facing and protected during arrivals, huddles and 5-8 PM.",
          "Desk mode belongs in lower-traffic admin windows for Momence, reports and lead calls.",
          "Coaching mode is scheduled privately 2-3 times per week, not improvised in public.",
        ],
      },
      {
        id: "m8",
        number: "08",
        title: "Weekly Rhythm - Mon Plan, Wed Reset, Sun Review for Jimmeey",
        tag: "Weekly - Strategic Cadence",
        intro:
          "The three-anchor system keeps the studio proactive across the full week instead of reactive day by day.",
        points: [
          "Monday: review last week, set targets, assign ownership, confirm instructor schedule and brief the team.",
          "Wednesday: reset against data, check complaints, team strain, weekend staffing and course corrections.",
          "Sunday: send structured weekly review covering scorecard, drivers, blockers, Member Voice, operations, team notes and next-week support needed.",
        ],
      },
    ],
  },
  {
    id: "comms",
    label: "Part II - Communication",
    eyebrow: "Part Two",
    title: "Communication Protocols",
    modules: [
      {
        id: "m9",
        number: "09",
        title: "Clarity Beats Niceness - How to Give an Instruction So It's Actually Done",
        tag: "Leadership - Directing Your Team",
        intro: "A kind leader gives clear instructions. Vague instructions set people up to fail.",
        points: [
          "Every instruction needs who, exactly what, by when and confirmation back.",
          "Follow up at the deadline to close the loop, not to punish.",
          "Critical feedback is private, specific, future-focused and one issue at a time.",
        ],
      },
      {
        id: "m10",
        number: "10",
        title: "Reporting Up to Jimmeey - Daily, Immediate, Weekly Cadence",
        tag: "Upward Communication - Non-Negotiable",
        intro:
          "Leadership depends on clean information. Under-reporting creates blind spots; over-reporting creates noise.",
        points: [
          "Daily update by 9 PM: numbers, one observation and one need.",
          "Immediate update for escalated complaints, team issues, serious revenue gaps, media/legal/safety matters and instructor no-shows.",
          "Weekly review every Sunday by 8 PM in the structured operating format.",
        ],
      },
      {
        id: "m11",
        number: "11",
        title: "The 3-Line Update Format",
        tag: "Reporting - Position / Working / Needs",
        intro:
          "The 3-line update is short enough to read fast and specific enough to make decisions from.",
        points: [
          "Line 1: position versus target using numbers only.",
          "Line 2: one specific thing working, with evidence.",
          "Line 3: one specific ask or 'nothing needed right now'.",
        ],
      },
      {
        id: "m12",
        number: "12",
        title: "Talking to Instructors Without Turf Wars",
        tag: "Lateral Communication - Studio Dynamics",
        intro:
          "Instructors own the class experience. Team Leaders own the studio experience outside class.",
        points: [
          "Never interrupt, override or second-guess an Instructor in front of clients.",
          "Give operational feedback privately, factually and without relaying complaints as gossip.",
          "If disagreement escalates, stay calm, propose a specific solution and involve Jimmeey outside the moment.",
        ],
      },
      {
        id: "m13",
        number: "13",
        title: "Coordinating with Marketing on Campaigns and Events",
        tag: "Cross-Functional - Marketing Alignment",
        intro:
          "Marketing creates demand. The studio converts it. Alignment prevents leads from being wasted.",
        points: [
          "Before launch, get offer, audience, lead volume, response script, end date and capacity impact in writing.",
          "During campaign, update marketing on lead conversion and promise-versus-delivery mismatches.",
          "After campaign, report leads, contacted leads, trials, conversions and funnel friction points.",
        ],
      },
      {
        id: "m14",
        number: "14",
        title: "WhatsApp Discipline - Response Time, Tone, Group vs DM",
        tag: "Digital Communication - Always On Culture",
        intro:
          "WhatsApp is the operating system of the studio. Used poorly, it turns every message into noise.",
        points: [
          "Client DMs within 1 hour during operating hours; Jimmeey within 30 minutes during waking hours.",
          "Keep tone warm, clear, professional and free of emotional reactions.",
          "Use groups for shared announcements; use DMs for feedback, sensitive information and one-person actions.",
        ],
      },
      {
        id: "m15",
        number: "15",
        title: "When to Escalate vs When to Solve",
        tag: "Judgment - Decision-Making Framework",
        intro:
          "Escalating everything makes you a relay. Solving everything alone makes you a single point of failure.",
        points: [
          "Solve standard client complaints, small revenue gaps, coverable absences and ordinary equipment issues.",
          "Escalate legal/social/media complaints, major revenue gaps, formal discipline and all safety incidents.",
          "If you have authority to solve and Jimmeey would still need to know, solve it and inform.",
        ],
      },
      {
        id: "m16",
        number: "16",
        title: "Never Bring a Problem Without a Proposed Solution",
        tag: "Problem-Solving Standard - Leadership Maturity",
        intro:
          "You do not need the right answer. You need to have thought about the answer before escalating.",
        points: [
          "State the situation in one sentence, including impact.",
          "Offer one proposed solution, not a menu of options for Jimmeey to choose from.",
          "State exactly what you need: approval, budget, input or authority.",
        ],
      },
    ],
  },
  {
    id: "roster",
    label: "Part III - Roster & Standards",
    eyebrow: "Part Three",
    title: "Roster, Standards & Backup Planning",
    modules: [
      {
        id: "m17",
        number: "17",
        title: "Reading Footfall - Peak Classes, Walk-In Windows, and Call Hours",
        tag: "Scheduling Intelligence - Studio Rhythm",
        intro:
          "The roster serves the studio. Scheduling decisions start with when the studio needs its strongest people.",
        points: [
          "Rank the last 4 weeks of Momence attendance to identify peak class anchors.",
          "Protect the 15 minutes before and 10 minutes after peak classes for strong front-desk conversion cover.",
          "Use 10:30 AM-12:30 PM and 3:00-4:30 PM for lead calls; avoid peak windows.",
        ],
      },
      {
        id: "m18",
        number: "18",
        title: "Building a Fair Weekly Roster - No One Overloaded, No One Coasting",
        tag: "Team Management - Equitable Scheduling",
        intro:
          "Fair scheduling means every Associate carries comparable weight across demanding and quiet shifts.",
        points: [
          "Rotate peak slots, openings, closings and weekends with visible logic.",
          "Review the previous 4 weeks before finalising the roster.",
          "Publish by Thursday for the following week with responsibilities attached to each shift.",
        ],
      },
      {
        id: "m19",
        number: "19",
        title: "Handling Leave, Swaps, Sick Days, and Last-Minute No-Shows",
        tag: "Leave Management - Operational Resilience",
        intro: "Unplanned absence should be a protocol, not a crisis.",
        points: [
          "Planned leave needs written notice, TL approval and cover confirmed before approval.",
          "Shift swaps require written confirmation from both parties and TL logging.",
          "For same-day absence: acknowledge, activate cover, redistribute, inform Jimmeey and log the pattern.",
        ],
      },
      {
        id: "m20",
        number: "20",
        title: "Punctuality, Grooming Standards, and Correcting Without Humiliating",
        tag: "Standards Enforcement - Team Culture",
        intro: "Standards only exist when enforced consistently and respectfully.",
        points: [
          "On time means uniform on, briefed and floor-ready at shift start.",
          "Track repeated lateness and escalate the third late arrival within 60 days.",
          "Correct grooming privately before the first client interaction.",
        ],
      },
      {
        id: "m21",
        number: "21",
        title: "Backup Planning and Documenting the Schedule",
        tag: "Contingency - Operational Transparency",
        intro: "Every peak slot should answer who steps in if the assigned person cannot make it.",
        points: [
          "Use cover tiers: internal cover, on-call roster, TL steps in, then escalation to Jimmeey.",
          "Keep the roster in one shared location with weekly version control.",
          "Log every post-publication shift change with reason and confirmation.",
        ],
      },
    ],
  },
  {
    id: "salesfloor",
    label: "Part IV - Sales Floor",
    eyebrow: "Part Four",
    title: "Leading the Sales Floor",
    modules: [
      {
        id: "m22",
        number: "22",
        title: "The 15-Minute Morning Huddle Template",
        tag: "Daily Alignment - Team Energy",
        intro: "A huddle is 15 minutes of focused alignment, not a meeting.",
        points: [
          "Use the five-beat structure: yesterday, today, focus, win, risk.",
          "Start on time, stand up, keep phones away and require verbal ownership confirmation.",
          "If the huddle runs over 15 minutes, take problem-solving offline.",
        ],
      },
      {
        id: "m23",
        number: "23",
        title: "Per-Associate Target Call-Out and Energy Leadership",
        tag: "Individual Accountability - Floor Tone",
        intro: "A shared target is a hiding place. Individual targets create ownership.",
        points: [
          "Name each Associate's specific contribution to today's result.",
          "Use clarity to create urgency, not volume or constant status checks.",
          "Manage your own state before leading the floor because the team mirrors your energy.",
        ],
      },
      {
        id: "m24",
        number: "24",
        title: "Walking the Floor With Intent - Real-Time Coaching Without Embarrassing Anyone",
        tag: "Floor Presence - In-the-Moment Leadership",
        intro:
          "Floor walking means observing, noticing and creating coaching moments with a specific lens.",
        points: [
          "Choose one observation focus for the day and position yourself near high-value interactions.",
          "Rescue drifting sales conversations by joining and redirecting, not overriding.",
          "Use five-minute coaching nudges between classes: observation, nudge and belief.",
        ],
      },
      {
        id: "m25",
        number: "25",
        title: "Celebrating Small Wins - Publicly and Specifically",
        tag: "Recognition - Team Motivation",
        intro: "Specific public recognition teaches the team what leadership values.",
        points: [
          "Name the person, describe the behaviour, state the impact and tie it to the studio identity.",
          "Use the team group for visible results and the huddle for behaviours worth repeating.",
          "Recognise effort, improvement and character, not only conversion numbers.",
        ],
      },
    ],
  },
  {
    id: "delegation",
    label: "Part V - Delegation",
    eyebrow: "Part Five",
    title: "Delegation & Building Ownership",
    modules: [
      {
        id: "m26",
        number: "26",
        title: "The TL's Only-Me List - What Only You Can Do",
        tag: "Role Clarity - TL Accountability",
        intro: "Before delegating well, be clear about what cannot be delegated.",
        points: [
          "TL-only work: roster, target ownership, escalations, reporting, formal coaching and standards decisions.",
          "Calls, follow-ups, walk-ins, check-ins, Momence hygiene, hospitality and resets belong to Associates.",
          "If an Associate can do it and it is not TL-only, it should not stay on the TL's plate.",
        ],
      },
      {
        id: "m27",
        number: "27",
        title: "Briefing Clearly - Outcome, Deadline, Standard, and What Done Looks Like",
        tag: "Delegation - Instruction Quality",
        intro: "Most delegation failures happen at the briefing stage, not execution.",
        points: [
          "Every brief needs outcome, deadline, standard and a definition of done.",
          "Follow up at checkpoints and deadline, not every 15 minutes.",
          "If an Associate misses a clear brief, coach them through completion instead of rescuing the task yourself.",
        ],
      },
    ],
  },
  {
    id: "coaching",
    label: "Part VI - Coaching",
    eyebrow: "Part Six",
    title: "Coaching & Hard Conversations",
    modules: [
      {
        id: "m28",
        number: "28",
        title: "On-the-Spot Coaching and the Feedback Formula",
        tag: "Coaching Technique - Real-Time Development",
        intro: "The best coaching is immediate, specific and private.",
        points: [
          "After a trial conversation, ask what worked or where the conversation went before giving your view.",
          "Use observation, impact and ask: what happened, why it mattered and what they think should change.",
          "Praise loudly and correct privately.",
        ],
      },
      {
        id: "m29",
        number: "29",
        title: "Hard Conversation Scripts - Late, Sloppy CRM, Missed Follow-Ups, Low Energy",
        tag: "Difficult Conversations - Performance Standards",
        intro:
          "Hard conversations are easier when they name the problem, impact, required change and consequence.",
        points: [
          "For recurring lateness, cite dates, explain team impact and set a clear next consequence.",
          "For sloppy CRM, state missing entries, business impact and a same-day cleanup requirement.",
          "For low energy, start with care, cite specific visible behaviours and agree on what support or change is needed.",
        ],
      },
      {
        id: "m30",
        number: "30",
        title: "The Weekly 1-on-1 - 15 Minutes That Build Your Team",
        tag: "Structured Coaching - Individual Development",
        intro:
          "The weekly 1:1 is a private, low-stakes conversation that builds each Associate over time.",
        points: [
          "Structure: check-in, their work this week, one coaching focus and what they need from you.",
          "Treat skill gaps with coaching and training; treat attitude issues directly.",
          "Involve Jimmeey for repeated unresolved patterns, policy breaches, grievances or serious personal context.",
        ],
      },
    ],
  },
];

function getManualText() {
  return MANUAL_SECTIONS.map((section) => {
    const modules = section.modules
      .map((module) => {
        const points = module.points.map((point) => `- ${point}`).join("\n");
        return `${module.number}. ${module.title}\n${module.tag}\n${module.intro}\n${points}`;
      })
      .join("\n\n");
    return `${section.label}\n${section.title}\n\n${modules}`;
  }).join("\n\n---\n\n");
}

function downloadTextFile(filename: string, text: string) {
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  const href = URL.createObjectURL(blob);
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(href);
}

export function TeamLeaderManual({ onClose }: { onClose: () => void }) {
  const [activeSectionId, setActiveSectionId] = useState(MANUAL_SECTIONS[0].id);
  const [openModuleIds, setOpenModuleIds] = useState<Set<string>>(
    () =>
      new Set(
        MANUAL_SECTIONS.map((section) => section.modules[0]?.id).filter((id): id is string =>
          Boolean(id),
        ),
      ),
  );
  const activeSection = useMemo(
    () => MANUAL_SECTIONS.find((section) => section.id === activeSectionId) ?? MANUAL_SECTIONS[0],
    [activeSectionId],
  );

  const toggleModule = (id: string) => {
    setOpenModuleIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="border-b bg-[#f5f2ec] px-3 py-5 md:px-6 md:py-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[18px] border border-[#d8cfbf] bg-white shadow-soft">
        <div className="border-b border-[#ece8df] bg-gradient-to-b from-white to-[#fbfaf7] px-5 py-8 text-center md:px-10 md:py-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-left">
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.22em] text-[#a7832d]">
                Leadership Training Manual
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-[0.18em] text-[#6f6b63]">
                Physique 57 India - Internal Confidential
              </p>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close manual">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight md:text-6xl">
            The Art of <span className="text-[#a7832d]">Leading the Floor</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#3d3932] md:text-base">
            Everything a Physique 57 team leader needs to run a studio that is tight, alive, and
            producing - from the first light on to the last lock-up.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {[
              "Daily Operating Rhythm",
              "Communication Protocols",
              "Roster & Standards",
              "Sales Floor Leadership",
              "Delegation",
              "Coaching",
            ].map((pill) => (
              <span
                key={pill}
                className="rounded-full border border-[#eadbb2] bg-[#fbf7eb] px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-[#6f5b24]"
              >
                {pill}
              </span>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap justify-center gap-2">
            <Button
              type="button"
              onClick={() => downloadTextFile("p57-team-leader-training.txt", getManualText())}
              className="bg-[#171717] text-white hover:bg-[#a7832d]"
            >
              <Download className="mr-1.5 h-4 w-4" /> Export Full Text
            </Button>
            <Button type="button" variant="outline" onClick={() => window.print()}>
              <Printer className="mr-1.5 h-4 w-4" /> Export Full PDF
            </Button>
          </div>
        </div>

        <div className="sticky top-0 z-20 border-b border-[#ece8df] bg-white/95 px-4 backdrop-blur md:px-8">
          <div className="flex gap-1 overflow-x-auto py-2">
            {MANUAL_SECTIONS.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSectionId(section.id)}
                className={cn(
                  "whitespace-nowrap border-b px-4 py-3 text-[11px] font-mono uppercase tracking-[0.14em] transition-colors",
                  activeSection.id === section.id
                    ? "border-[#a7832d] text-[#a7832d]"
                    : "border-transparent text-[#5f5a51] hover:text-[#171717]",
                )}
              >
                {section.label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 py-8 md:px-10 md:py-12">
          <div className="mb-8 border-b border-[#ece8df] pb-5">
            <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#a7832d]">
              {activeSection.eyebrow}
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold md:text-4xl">
              {activeSection.title}
            </h3>
          </div>

          <div className="space-y-3">
            {activeSection.modules.map((module) => {
              const isOpen = openModuleIds.has(module.id);
              return (
                <article
                  key={module.id}
                  className={cn(
                    "overflow-hidden rounded-xl border bg-[#fffdf8] shadow-soft transition-shadow",
                    isOpen ? "border-[#b99a4a]" : "border-[#ddd4c5]",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(module.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left md:px-7"
                  >
                    <span className="flex min-w-0 items-start gap-4">
                      <span className="font-display text-2xl font-bold text-[#a7832d]">
                        {module.number}
                      </span>
                      <span>
                        <span className="block text-base font-semibold leading-tight text-[#171717]">
                          {module.title}
                        </span>
                        <span className="mt-1 block text-[10px] font-mono uppercase tracking-[0.16em] text-[#5f5a51]">
                          {module.tag}
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#5f5a51] transition-transform",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#f0ece4] px-5 pb-6 pt-5 md:px-16">
                      <p className="border-l-4 border-[#a7832d] bg-[#f7f1e4] px-4 py-3 text-sm italic leading-7 text-[#262626]">
                        {module.intro}
                      </p>
                      <ul className="mt-5 space-y-2">
                        {module.points.map((point) => (
                          <li
                            key={point}
                            className="relative rounded-lg border border-[#ded4c3] bg-white px-4 py-3 pl-10 text-sm leading-6 text-[#2f2f2f]"
                          >
                            <span className="absolute left-4 top-4 h-3.5 w-3.5 rounded-sm border border-[#a7832d]" />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        <footer className="border-t border-[#ece8df] px-6 py-6 text-center text-xs uppercase tracking-[0.12em] text-[#8a8376]">
          <strong className="text-[#171717]">Physique 57 India</strong> - Team Leader Training
          Programme - Internal Use Only
        </footer>
      </div>
    </section>
  );
}
