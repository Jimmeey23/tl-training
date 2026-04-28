import { Pencil, Trash2, Clock, User, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Session } from "@/lib/training-data";

type Props = {
  session: Session;
  onEdit: () => void;
  onDelete: () => void;
};

export function SessionCard({ session, onEdit, onDelete }: Props) {
  return (
    <div className="group relative rounded-2xl bg-card border shadow-soft hover:shadow-bold transition-all duration-300 overflow-hidden">
      <div
        className="h-1.5 w-full"
        style={{ background: `var(--week-${session.weekNumber})` }}
      />
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="secondary" className="font-mono text-[10px] tracking-wider uppercase">
                {session.day}
              </Badge>
              <span className="text-xs text-muted-foreground inline-flex items-center gap-1">
                <Clock className="h-3 w-3" /> {session.duration}
              </span>
            </div>
            <h3 className="font-display text-lg font-semibold leading-tight text-balance">
              {session.title}
            </h3>
          </div>
          <div className="flex opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={onEdit}>
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={onDelete}>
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

        {session.subtopics.length > 0 && (
          <div className="mt-3">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">Subtopics</p>
            <div className="flex flex-wrap gap-1.5">
              {session.subtopics.map((s, i) => (
                <span key={i} className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-4 pt-3 border-t flex items-center justify-between text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-3 w-3" /> {session.facilitator || "—"}
          </span>
          {session.date && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-3 w-3" />
              {new Date(session.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
