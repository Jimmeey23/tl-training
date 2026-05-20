import { useEffect, useState } from "react";
import {
  INITIAL_SESSIONS,
  SESSION_STATUSES,
  type Session,
  type SessionStatus,
  newId,
} from "@/lib/training-data";

const KEY = "studio-supervisor-sessions-v5-p57-customisable";

type StoredSession = Omit<Session, "status"> & { status?: unknown };

const isSessionStatus = (value: unknown): value is SessionStatus =>
  SESSION_STATUSES.includes(value as SessionStatus);

const migrateSession = (session: StoredSession): Session => ({
  ...session,
  mode: session.mode === "Classroom" ? "Virtual (Zoom)" : session.mode,
  status: isSessionStatus(session.status) ? session.status : "pending",
});

const migrateSessions = (sessions: StoredSession[]) => sessions.map(migrateSession);

export function useSessions() {
  const [sessions, setSessions] = useState<Session[]>(() => {
    if (typeof window === "undefined") return INITIAL_SESSIONS;
    try {
      const raw = localStorage.getItem(KEY);
      return raw
        ? migrateSessions(JSON.parse(raw) as StoredSession[])
        : migrateSessions(INITIAL_SESSIONS);
    } catch {
      return migrateSessions(INITIAL_SESSIONS);
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(sessions));
    } catch {
      // Local storage can be unavailable in private browsing or restricted embeds.
    }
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

  const updateStatus = (id: string, status: SessionStatus) =>
    setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, status } : s)));

  const create = (partial: Omit<Session, "id">) => {
    const s: Session = { id: newId(), ...partial };
    setSessions((prev) => [...prev, s]);
    return s;
  };

  const reset = () => setSessions(INITIAL_SESSIONS);

  return { sessions, upsert, remove, updateStatus, create, reset, setSessions };
}
