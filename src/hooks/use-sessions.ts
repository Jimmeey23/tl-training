import { useEffect, useState } from "react";
import { INITIAL_SESSIONS, type Session, newId } from "@/lib/training-data";

const KEY = "studio-supervisor-sessions-v5-p57-customisable";

const migrateSession = (session: Session): Session =>
  session.mode === "Classroom"
    ? { ...session, mode: "Virtual (Zoom)" }
    : session;

const migrateSessions = (sessions: Session[]) => sessions.map(migrateSession);

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>(() => {
    if (typeof window === "undefined") return INITIAL_SESSIONS;
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? migrateSessions(JSON.parse(raw) as Session[]) : migrateSessions(INITIAL_SESSIONS);
    } catch {
      return migrateSessions(INITIAL_SESSIONS);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(sessions));
    } catch {}
  }, [sessions]);

  const upsert = (s: Session) =>
    setSessions((prev) => {
      const idx = prev.findIndex((p) => p.id === s.id);
      if (idx === -1) return [...prev, s];
      const next = [...prev];
      next[idx] = s;
      return next;
    });

  const remove = (id: string) => setSessions((prev) => prev.filter((p) => p.id !== id));

  const create = (partial: Omit<Session, "id">) => {
    const s: Session = { id: newId(), ...partial };
    setSessions((prev) => [...prev, s]);
    return s;
  };

  const reset = () => setSessions(INITIAL_SESSIONS);

  return { sessions, upsert, remove, create, reset, setSessions };
}
