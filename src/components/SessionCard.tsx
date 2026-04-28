import { Pencil, Trash2, Clock, User, CalendarDays, MapPin, Target, CheckCircle2, BookOpen, ClipboardCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useState } from "react";
import type { Session } from "@/lib/training-data";

type Props = {
  session: Session;
  onEdit: () => void;
  onDelete: () => void;
};

export function SessionCard({ session, onEdit, onDelete }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="group relative rounded-2xl bg-card border shadow-soft hover:shadow-bold transition-all duration-300 overflow-hidden">
      <div className="h-1.5 w-full" style={{ background: `var(--week-${session.weekNumber})` }} />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="secondary" className="font-mono text-[10px] tracking-wider uppercase">
                {session.day}
              </Badge>
              <Badge className="font-mono text-[10px] tracking-wider uppercase" style={{ background: `var(--week-${session.weekNumber})`, color: "white" }}>
                {session.mode}
              </Badge>
              <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {session.duration}{session.startTime ? ` · ${session.startTime}` : ""}
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold leading-tight text-balance">
              {session.title}
            </h3>
          </div>
          <div className="flex opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={onEdit}
              aria-label={`Edit ${session.title}`}
              title="Edit session"
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-destructive hover:text-destructive"
              onClick={onDelete}
              aria-label={`Delete ${session.title}`}
              title="Delete session"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {session.topics.length > 0 && (
          <div className="mt-4">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Topics</p>
            <ul className="space-y-1">
              {session.topics.map((t, i) => (
                <li key={i} className="text-sm font-medium leading-snug">— {t}</li>
              ))}
            </ul>
          </div>
        )}

        {session.goals?.length > 0 && (
          <div className="mt-4 rounded-lg bg-muted/40 border border-dashed p-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 inline-flex items-center gap-1">
              <Target className="h-3 w-3" /> Goals
            </p>
            <ul className="space-y-1">
              {session.goals.map((g, i) => (
                <li key={i} className="text-sm leading-snug">→ {g}</li>
              ))}
            </ul>
          </div>
        )}

        <Collapsible open={open} onOpenChange={setOpen} className="mt-3">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-full justify-between -mx-1">
              <span className="text-xs font-mono uppercase tracking-wider">{open ? "Hide details" : "Show details"}</span>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 pt-2">
            {session.subtopics.length > 0 && (
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Subtopics</p>
                <div className="flex flex-wrap gap-1.5">
                  {session.subtopics.map((s, i) => (
                    <span key={i} className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">{s}</span>
                  ))}
                </div>
              </div>
            )}

            {session.outcomes?.length > 0 && (
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5 inline-flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> Outcomes
                </p>
                <ul className="space-y-1">
                  {session.outcomes.map((o, i) => (
                    <li key={i} className="text-sm leading-snug">✓ {o}</li>
                  ))}
                </ul>
              </div>
            )}

            {session.preWork && (
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1 inline-flex items-center gap-1">
                  <BookOpen className="h-3 w-3" /> Pre-work
                </p>
                <p className="text-sm">{session.preWork}</p>
              </div>
            )}

            {session.materials?.length > 0 && (
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Materials</p>
                <div className="flex flex-wrap gap-1.5">
                  {session.materials.map((m, i) => (
                    <span key={i} className="text-xs border px-2 py-1 rounded-md">{m}</span>
                  ))}
                </div>
              </div>
            )}

            {session.assessment && (
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1 inline-flex items-center gap-1">
                  <ClipboardCheck className="h-3 w-3" /> Assessment
                </p>
                <p className="text-sm">{session.assessment}</p>
              </div>
            )}
          </CollapsibleContent>
        </Collapsible>

        <div className="mt-4 pt-3 border-t grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 truncate">
            <User className="h-3 w-3 flex-shrink-0" /> {session.facilitator || "—"}
          </span>
          {session.date && (
            <span className="inline-flex items-center gap-1.5 sm:justify-end">
              <CalendarDays className="h-3 w-3" />
              {new Date(session.date).toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
            </span>
          )}
          {session.location && (
            <span className="inline-flex items-center gap-1.5 truncate sm:col-span-2">
              <MapPin className="h-3 w-3 flex-shrink-0" /> {session.location}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
