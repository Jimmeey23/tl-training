import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  SESSION_STATUSES,
  SESSION_STATUS_LABELS,
  type Session,
  type SessionStatus,
  type TrainingMode,
} from "@/lib/training-data";

type Props = {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  initial?: Session | null;
  defaultWeek?: number;
  onSave: (s: Omit<Session, "id"> & { id?: string }) => void;
};

const MODES: TrainingMode[] = [
  "In-Studio",
  "Virtual (Zoom)",
  "Hybrid",
  "On-Floor Shadow",
  "Roleplay Lab",
  "1:1 Coaching",
];

const empty = (week = 1): Omit<Session, "id"> => ({
  weekNumber: week,
  day: "Day 1",
  title: "",
  status: "pending",
  topics: [],
  subtopics: [],
  duration: "2 hrs",
  facilitator: "Jimmeey — Head of Sales & Client Servicing",
  date: "",
  mode: "Virtual (Zoom)",
  location: "Physique 57 Studio — Mumbai",
  startTime: "11:00",
  goals: [],
  outcomes: [],
  preWork: "",
  materials: [],
  assessment: "",
  notes: "",
});

const lines = (s: string) =>
  s
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

export function SessionDialog({ open, onOpenChange, initial, defaultWeek, onSave }: Props) {
  const [form, setForm] = useState<Omit<Session, "id"> & { id?: string }>(empty(defaultWeek));

  useEffect(() => {
    if (open) setForm(initial ? { ...initial } : empty(defaultWeek));
  }, [open, initial, defaultWeek]);

  const u = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {initial ? "Edit session" : "New session"}
          </DialogTitle>
          <DialogDescription>
            Customise every detail — content, mode, goals, materials, assessment.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="basics" className="mt-2">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basics">Basics</TabsTrigger>
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="goals">Goals & Outcomes</TabsTrigger>
            <TabsTrigger value="logistics">Logistics</TabsTrigger>
          </TabsList>

          {/* BASICS */}
          <TabsContent value="basics" className="space-y-4 pt-4">
            <div className="grid gap-2">
              <Label>Session title</Label>
              <Input
                value={form.title}
                onChange={(e) => u("title", e.target.value)}
                placeholder="e.g. From Top Performer to Team Leader"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="grid gap-2">
                <Label>Week</Label>
                <Select
                  value={String(form.weekNumber)}
                  onValueChange={(v) => u("weekNumber", Number(v))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                      <SelectItem key={n} value={String(n)}>
                        Week {n}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Day</Label>
                <Select value={form.day} onValueChange={(v) => u("day", v as Session["day"])}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Day 1">Day 1 (Wed)</SelectItem>
                    <SelectItem value="Day 2">Day 2 (Fri)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Mode</Label>
                <Select value={form.mode} onValueChange={(v) => u("mode", v as TrainingMode)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {MODES.map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Status</Label>
                <Select value={form.status} onValueChange={(v) => u("status", v as SessionStatus)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {SESSION_STATUSES.map((status) => (
                      <SelectItem key={status} value={status}>
                        {SESSION_STATUS_LABELS[status]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label>Facilitator</Label>
                <Input
                  value={form.facilitator}
                  onChange={(e) => u("facilitator", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Duration</Label>
                <Input value={form.duration} onChange={(e) => u("duration", e.target.value)} />
              </div>
            </div>
          </TabsContent>

          {/* CONTENT */}
          <TabsContent value="content" className="space-y-4 pt-4">
            <div className="grid gap-2">
              <Label>Topics (one per line)</Label>
              <Textarea
                rows={3}
                value={form.topics.join("\n")}
                onChange={(e) => u("topics", lines(e.target.value))}
              />
            </div>
            <div className="grid gap-2">
              <Label>Subtopics (one per line)</Label>
              <Textarea
                rows={8}
                value={form.subtopics.join("\n")}
                onChange={(e) => u("subtopics", lines(e.target.value))}
              />
            </div>
            <div className="grid gap-2">
              <Label>Pre-work</Label>
              <Textarea
                rows={2}
                value={form.preWork ?? ""}
                onChange={(e) => u("preWork", e.target.value)}
                placeholder="What the trainee must do before the session"
              />
            </div>
            <div className="grid gap-2">
              <Label>Materials (one per line)</Label>
              <Textarea
                rows={3}
                value={form.materials.join("\n")}
                onChange={(e) => u("materials", lines(e.target.value))}
              />
            </div>
          </TabsContent>

          {/* GOALS */}
          <TabsContent value="goals" className="space-y-4 pt-4">
            <div className="grid gap-2">
              <Label>Goals (one per line)</Label>
              <Textarea
                rows={4}
                value={form.goals.join("\n")}
                onChange={(e) => u("goals", lines(e.target.value))}
                placeholder="What this session is meant to achieve"
              />
            </div>
            <div className="grid gap-2">
              <Label>Outcomes / Deliverables (one per line)</Label>
              <Textarea
                rows={4}
                value={form.outcomes.join("\n")}
                onChange={(e) => u("outcomes", lines(e.target.value))}
                placeholder="Tangible artefacts produced by the session"
              />
            </div>
            <div className="grid gap-2">
              <Label>Assessment</Label>
              <Textarea
                rows={2}
                value={form.assessment ?? ""}
                onChange={(e) => u("assessment", e.target.value)}
                placeholder="How success is measured"
              />
            </div>
            <div className="grid gap-2">
              <Label>Notes</Label>
              <Textarea
                rows={2}
                value={form.notes ?? ""}
                onChange={(e) => u("notes", e.target.value)}
              />
            </div>
          </TabsContent>

          {/* LOGISTICS */}
          <TabsContent value="logistics" className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label>Date</Label>
                <Input
                  type="date"
                  value={form.date ?? ""}
                  onChange={(e) => u("date", e.target.value)}
                />
              </div>
              <div className="grid gap-2">
                <Label>Start time</Label>
                <Input
                  type="time"
                  value={form.startTime ?? ""}
                  onChange={(e) => u("startTime", e.target.value)}
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label>Location</Label>
              <Input
                value={form.location ?? ""}
                onChange={(e) => u("location", e.target.value)}
                placeholder="e.g. Physique 57 Studio — Mumbai"
              />
            </div>
          </TabsContent>
        </Tabs>

        <DialogFooter className="mt-4">
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              if (!form.title.trim()) return;
              onSave(form);
              onOpenChange(false);
            }}
          >
            {initial ? "Save changes" : "Add session"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
