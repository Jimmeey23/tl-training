import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Session } from "@/lib/training-data";

type Props = {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  initial?: Session | null;
  defaultWeek?: number;
  onSave: (s: Omit<Session, "id"> & { id?: string }) => void;
};

const empty = (week = 1): Omit<Session, "id"> => ({
  weekNumber: week,
  day: "Day 1",
  title: "",
  topics: [],
  subtopics: [],
  duration: "2 hrs",
  facilitator: "",
  date: "",
});

export function SessionDialog({ open, onOpenChange, initial, defaultWeek, onSave }: Props) {
  const [form, setForm] = useState<Omit<Session, "id"> & { id?: string }>(empty(defaultWeek));

  useEffect(() => {
    if (open) {
      setForm(initial ? { ...initial } : empty(defaultWeek));
    }
  }, [open, initial, defaultWeek]);

  const update = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl">
            {initial ? "Edit session" : "New session"}
          </DialogTitle>
          <DialogDescription>
            Sales Associate → Studio Supervisor program
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-2">
          <div className="grid gap-2">
            <Label htmlFor="title">Session title</Label>
            <Input id="title" value={form.title} onChange={(e) => update("title", e.target.value)} placeholder="e.g. Revenue Ownership Mindset" />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="grid gap-2">
              <Label>Week</Label>
              <Select value={String(form.weekNumber)} onValueChange={(v) => update("weekNumber", Number(v))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => (
                    <SelectItem key={n} value={String(n)}>Week {n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Day</Label>
              <Select value={form.day} onValueChange={(v) => update("day", v as Session["day"])}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Day 1">Day 1</SelectItem>
                  <SelectItem value="Day 2">Day 2</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Duration</Label>
              <Input value={form.duration} onChange={(e) => update("duration", e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="grid gap-2">
              <Label>Facilitator</Label>
              <Input value={form.facilitator} onChange={(e) => update("facilitator", e.target.value)} placeholder="e.g. Studio Head" />
            </div>
            <div className="grid gap-2">
              <Label>Date (optional)</Label>
              <Input type="date" value={form.date ?? ""} onChange={(e) => update("date", e.target.value)} />
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Topics (one per line)</Label>
            <Textarea rows={3} value={form.topics.join("\n")}
              onChange={(e) => update("topics", e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))} />
          </div>

          <div className="grid gap-2">
            <Label>Subtopics (one per line)</Label>
            <Textarea rows={5} value={form.subtopics.join("\n")}
              onChange={(e) => update("subtopics", e.target.value.split("\n").map((s) => s.trim()).filter(Boolean))} />
          </div>
        </div>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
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
