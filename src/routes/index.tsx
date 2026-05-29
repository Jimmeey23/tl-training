import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSessions } from "@/hooks/use-sessions";
import { WEEKS, type Session } from "@/lib/training-data";
import { SessionCard } from "@/components/SessionCard";
import { SessionDialog } from "@/components/SessionDialog";
import { TeamLeaderManual } from "@/components/TeamLeaderManual";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "From Associate to Team Leader — 8-Week Calendar" },
      {
        name: "description",
        content:
          "Interactive 8-week training calendar for the From Associate to Team Leader program. Add, edit, and manage sessions.",
      },
    ],
  }),
});

function Index() {
  const { sessions, upsert, remove, updateStatus, create, reset } = useSessions();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Session | null>(null);
  const [defaultWeek, setDefaultWeek] = useState<number | undefined>(undefined);
  const [confirmDelete, setConfirmDelete] = useState<Session | null>(null);
  const [manualOpen, setManualOpen] = useState(false);

  const grouped = useMemo(() => {
    const map = new Map<number, Session[]>();
    WEEKS.forEach((w) => map.set(w.number, []));
    sessions.forEach((s) => {
      const arr = map.get(s.weekNumber) ?? [];
      arr.push(s);
      map.set(s.weekNumber, arr);
    });
    map.forEach((arr) => arr.sort((a, b) => a.day.localeCompare(b.day)));
    return map;
  }, [sessions]);

  const totalHours = sessions.length * 2;
  const completedSessions = sessions.filter((session) => session.status === "completed").length;

  const openNew = (week?: number) => {
    setEditing(null);
    setDefaultWeek(week);
    setDialogOpen(true);
  };
  const openEdit = (s: Session) => {
    setEditing(s);
    setDefaultWeek(undefined);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen">
      {/* HERO */}
      <header className="bg-hero text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,white_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-3 py-1 text-xs font-mono uppercase tracking-wider mb-6">
            <Sparkles className="h-3 w-3" /> 8 weeks · 2 days/week · 2 hrs/session
          </div>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[0.95] text-balance max-w-4xl">
            From Associate to Team Leader
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80 text-balance">
            A reframed transition program for experienced team members. Not fundamentals —
            ownership, decision-making, and execution under pressure.
          </p>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl">
            <Stat icon={<Target className="h-4 w-4" />} label="Weeks" value="8" />
            <Stat
              icon={<TrendingUp className="h-4 w-4" />}
              label="Sessions"
              value={String(sessions.length)}
            />
            <Stat
              icon={<Users className="h-4 w-4" />}
              label="Total hours"
              value={`${totalHours}`}
            />
            <Stat
              icon={<CheckCircle2 className="h-4 w-4" />}
              label="Completed"
              value={`${completedSessions}/${sessions.length}`}
            />
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button
              size="lg"
              onClick={() => setManualOpen(true)}
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <BookOpen className="h-4 w-4 mr-1.5" />
              Open training manual
            </Button>
            <Button
              size="lg"
              onClick={() => openNew()}
              className="bg-white text-secondary hover:bg-white/90"
            >
              <Plus className="h-4 w-4 mr-1.5" /> Add session
            </Button>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4 mr-1.5" /> Reset to default
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Reset all sessions?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This restores the original 16-session curriculum and discards your edits.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={reset}>Reset</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </header>

      <Dialog open={manualOpen} onOpenChange={setManualOpen}>
        <DialogContent className="max-h-[calc(100vh-1.5rem)] w-[calc(100vw-1.5rem)] max-w-7xl overflow-y-auto p-0 [&>button:last-child]:hidden">
          <DialogTitle className="sr-only">Team Leader Training Manual</DialogTitle>
          <DialogDescription className="sr-only">
            Internal Physique 57 India team leader training manual.
          </DialogDescription>
          <TeamLeaderManual onClose={() => setManualOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* WEEKS */}
      <main className="max-w-7xl mx-auto px-6 py-16 space-y-16">
        {WEEKS.map((week) => {
          const items = grouped.get(week.number) ?? [];
          return (
            <section key={week.number} className="scroll-mt-8">
              <div className="flex items-end justify-between gap-6 mb-6 flex-wrap">
                <div className="flex items-start gap-5">
                  <div
                    className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center text-white font-display font-bold text-2xl shadow-bold"
                    style={{ background: `var(--week-${week.number})` }}
                  >
                    {String(week.number).padStart(2, "0")}
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                      Week {week.number}
                      {(() => {
                        const wk = items.slice().sort((a, b) => a.day.localeCompare(b.day));
                        const dates = wk.map((s) => s.date).filter(Boolean) as string[];
                        if (!dates.length) return null;
                        const fmt = (d: string) =>
                          new Date(d).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          });
                        return (
                          <span className="ml-2 text-foreground/70">
                            · {fmt(dates[0])}
                            {dates[1] ? ` – ${fmt(dates[dates.length - 1])}` : ""}
                          </span>
                        );
                      })()}
                    </p>
                    <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">
                      {week.theme}
                    </h2>
                    <p className="text-muted-foreground mt-1">{week.focus}</p>
                  </div>
                </div>
                <Button variant="outline" onClick={() => openNew(week.number)}>
                  <Plus className="h-4 w-4 mr-1.5" /> Add to Week {week.number}
                </Button>
              </div>

              <div className="grid md:grid-cols-2 gap-3 mb-6">
                <div className="rounded-xl border bg-card p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                    Week goal
                  </p>
                  <p className="text-sm font-medium leading-snug">{week.goal}</p>
                </div>
                <div className="rounded-xl border bg-card p-4">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1">
                    Success metric
                  </p>
                  <p className="text-sm font-medium leading-snug">{week.successMetric}</p>
                </div>
              </div>

              {items.length === 0 ? (
                <div className="rounded-2xl border-2 border-dashed p-10 text-center text-muted-foreground">
                  No sessions yet for this week.
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2">
                  {items.map((s) => (
                    <SessionCard
                      key={s.id}
                      session={s}
                      onEdit={() => openEdit(s)}
                      onDelete={() => setConfirmDelete(s)}
                      onStatusChange={(status) => updateStatus(s.id, status)}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}

        <footer className="pt-12 border-t text-center text-sm text-muted-foreground">
          <p className="font-display text-lg text-foreground">
            Think in numbers. Manage people. Fix problems. Drive outcomes.
          </p>
          <p className="mt-2">Sessions are saved locally to your browser.</p>
        </footer>
      </main>

      <SessionDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        initial={editing}
        defaultWeek={defaultWeek}
        onSave={(data) => {
          if (data.id) upsert(data as Session);
          else create(data);
        }}
      />

      <AlertDialog open={!!confirmDelete} onOpenChange={(o) => !o && setConfirmDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this session?</AlertDialogTitle>
            <AlertDialogDescription>
              "{confirmDelete?.title}" will be removed. This can't be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (confirmDelete) remove(confirmDelete.id);
                setConfirmDelete(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 backdrop-blur p-4">
      <div className="flex items-center gap-1.5 text-white/60 text-xs uppercase tracking-wider font-mono">
        {icon} {label}
      </div>
      <div className="font-display text-3xl font-bold mt-1">{value}</div>
    </div>
  );
}
