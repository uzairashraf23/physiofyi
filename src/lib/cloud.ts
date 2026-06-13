import { supabase } from '@/lib/supabase';
import type { AppState, BodyArea, SessionLog, Weekday } from '@/lib/types';

/**
 * Maps the local AppState to the `profiles` + `session_logs` tables and back.
 * Row-level security (see supabase/schema.sql) ensures a user only ever
 * reads/writes their own rows, so every query is implicitly scoped by user.
 */

interface ProfileRow {
  id: string;
  name: string;
  area: BodyArea;
  condition: string;
  started_at: string;
  xp: number;
  plan_exercise_ids: string[];
  plan_cadence: number[];
  plan_reminder_note: string | null;
}

interface SessionLogRow {
  user_id: string;
  date: string;
  completed_exercise_ids: string[];
  pain: number | null;
  xp_earned: number;
  finished_at: string;
}

/** Returns the user's saved state, or null if they have no profile yet. */
export async function fetchRemoteState(userId: string): Promise<AppState | null> {
  const [{ data: profile, error: pErr }, { data: logs, error: lErr }] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
    supabase.from('session_logs').select('*').eq('user_id', userId),
  ]);
  if (pErr) throw pErr;
  if (lErr) throw lErr;
  if (!profile) return null;

  const row = profile as ProfileRow;
  return {
    profile: {
      name: row.name,
      area: row.area,
      condition: row.condition,
      startedAt: row.started_at,
    },
    plan: {
      exerciseIds: row.plan_exercise_ids ?? [],
      cadence: (row.plan_cadence ?? []) as Weekday[],
      reminderNote: row.plan_reminder_note ?? undefined,
    },
    logs: ((logs ?? []) as SessionLogRow[]).map((l) => ({
      date: l.date,
      completedExerciseIds: l.completed_exercise_ids ?? [],
      pain: l.pain,
      xpEarned: l.xp_earned,
      finishedAt: l.finished_at,
    })),
    xp: row.xp,
  };
}

/** Upserts the user's full state. No-op when there's no profile to save. */
export async function pushRemoteState(userId: string, state: AppState): Promise<void> {
  if (!state.profile || !state.plan) return;

  const { error: pErr } = await supabase.from('profiles').upsert({
    id: userId,
    name: state.profile.name,
    area: state.profile.area,
    condition: state.profile.condition,
    started_at: state.profile.startedAt,
    xp: state.xp,
    plan_exercise_ids: state.plan.exerciseIds,
    plan_cadence: state.plan.cadence,
    plan_reminder_note: state.plan.reminderNote ?? null,
    updated_at: new Date().toISOString(),
  });
  if (pErr) throw pErr;

  if (state.logs.length > 0) {
    const rows: SessionLogRow[] = state.logs.map((l: SessionLog) => ({
      user_id: userId,
      date: l.date,
      completed_exercise_ids: l.completedExerciseIds,
      pain: l.pain,
      xp_earned: l.xpEarned,
      finished_at: l.finishedAt,
    }));
    const { error: lErr } = await supabase
      .from('session_logs')
      .upsert(rows, { onConflict: 'user_id,date' });
    if (lErr) throw lErr;
  }
}
