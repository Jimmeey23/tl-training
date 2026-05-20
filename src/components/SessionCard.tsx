import {
  Pencil,
  Trash2,
  Clock,
  User,
  CalendarDays,
  CalendarClock,
  MapPin,
  Target,
  CheckCircle2,
  CircleDashed,
  BookOpen,
  ClipboardCheck,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useState } from "react";
import { SESSION_STATUS_LABELS, type Session, type SessionStatus } from "@/lib/training-data";
import { cn } from "@/lib/utils";

type Props = {
  session: Session;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: SessionStatus) => void;
};

const STATUS_OPTIONS: Array<{ value: SessionStatus; icon: LucideIcon }> = [
  { value: "pending", icon: CircleDashed },
  { value: "rescheduled", icon: CalendarClock },
  { value: "completed", icon: CheckCircle2 },
];

const STATUS_BADGE_CLASSES: Record<SessionStatus, string> = {
  pending: "border-border bg-background text-muted-foreground",
  rescheduled: "border-accent/50 bg-accent/20 text-foreground",
  completed: "border-muted bg-muted text-muted-foreground",
};

export function SessionCard({ session, onEdit, onDelete, onStatusChange }: Props) {
  const [open, setOpen] = useState(false);
  const isCompleted = session.status === "completed";
  const weekColor = `var(--week-${session.weekNumber})`;

  return (
    <div
      className={cn(
        "group relative rounded-2xl bg-card border shadow-soft hover:shadow-bold transition-all duration-300 overflow-hidden",
        isCompleted && "bg-muted/50 border-muted hover:shadow-soft",
      )}
    >
      {isCompleted && (
        <div
          className="pointer-events-none absolute right-3 top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-emerald-600 bg-emerald-500 text-white shadow-soft"
          aria-hidden="true"
        >
          <CheckCircle2 className="h-5 w-5" />
        </div>
      )}
      <div
        className="h-1.5 w-full"
        style={{ background: isCompleted ? "var(--muted-foreground)" : weekColor }}
      />
      <div className={cn("p-5", isCompleted && "opacity-55 grayscale")}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <Badge variant="secondary" className="font-mono text-[10px] tracking-wider uppercase">
                {session.day}
              </Badge>
              <Badge
                className="font-mono text-[10px] tracking-wider uppercase"
                style={{
                  background: isCompleted ? "var(--muted-foreground)" : weekColor,
                  color: "white",
                }}
              >
                {session.mode}
              </Badge>
              <Badge
                variant="outline"
                className={cn(
                  "font-mono text-[10px] tracking-wider uppercase",
                  STATUS_BADGE_CLASSES[session.status],
                )}
              >
                {SESSION_STATUS_LABELS[session.status]}
              </Badge>
              <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {session.duration}
                {session.startTime ? ` · ${session.startTime}` : ""}
              </span>
            </div>
            <h3
              className={cn(
                "font-display text-lg font-semibold leading-tight text-balance",
                isCompleted && "text-muted-foreground",
              )}
            >
              {session.title}
            </h3>
          </div>
          <div className={cn("flex opacity-100 transition-opacity", isCompleted && "mr-9")}>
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

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/25 p-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-1">
            Status
          </span>
          <ToggleGroup
            type="single"
            value={session.status}
            onValueChange={(value) => {
              if (value) onStatusChange(value as SessionStatus);
            }}
            className="justify-start"
            aria-label={`Status for ${session.title}`}
          >
            {STATUS_OPTIONS.map(({ value, icon: Icon }) => (
              <ToggleGroupItem
                key={value}
                value={value}
                size="sm"
                variant="outline"
                className="px-2 text-xs"
                aria-label={`Mark ${session.title} as ${SESSION_STATUS_LABELS[value]}`}
                title={`Mark as ${SESSION_STATUS_LABELS[value]}`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{SESSION_STATUS_LABELS[value]}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        {session.topics.length > 0 && (
          <div className="mt-4">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
              Topics
            </p>
            <ul className="space-y-1">
              {session.topics.map((t, i) => (
                <li key={i} className="text-sm font-medium leading-snug">
                  — {t}
                </li>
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
                <li key={i} className="text-sm leading-snug">
                  → {g}
                </li>
              ))}
            </ul>
          </div>
        )}

        <Collapsible open={open} onOpenChange={setOpen} className="mt-3">
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-full justify-between -mx-1">
              <span className="text-xs font-mono uppercase tracking-wider">
                {open ? "Hide details" : "Show details"}
              </span>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-3 pt-2">
            {session.subtopics.length > 0 && (
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                  Subtopics
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {session.subtopics.map((s, i) => (
                    <span
                      key={i}
                      className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground"
                    >
                      {s}
                    </span>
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
                    <li key={i} className="text-sm leading-snug">
                      ✓ {o}
                    </li>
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
                <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                  Materials
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {session.materials.map((m, i) => (
                    <span key={i} className="text-xs border px-2 py-1 rounded-md">
                      {m}
                    </span>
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
              {new Date(session.date).toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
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
