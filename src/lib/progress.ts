import type { Badge, LevelInfo, Plan, SessionLog, Weekday } from '@/lib/types';

export const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

/** Local date key, e.g. "2026-06-11". */
export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(d: Date, days: number): Date {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + days);
  return copy;
}

export function isScheduledDay(plan: Plan, d: Date): boolean {
  return plan.cadence.includes(d.getDay() as Weekday);
}

/**
 * Streak counts consecutive *scheduled* days with a completed session.
 * Rest days never break a streak. Today only counts if already completed,
 * but an incomplete today doesn't break yesterday's streak.
 */
export function computeStreak(plan: Plan | null, logs: SessionLog[]): number {
  if (!plan || plan.cadence.length === 0) return 0;
  const done = new Set(logs.map((l) => l.date));
  let streak = 0;
  let cursor = new Date();

  // Today: count it if done, skip it if pending.
  if (isScheduledDay(plan, cursor) && done.has(dateKey(cursor))) streak += 1;
  cursor = addDays(cursor, -1);

  for (let i = 0; i < 365; i++) {
    if (isScheduledDay(plan, cursor)) {
      if (done.has(dateKey(cursor))) streak += 1;
      else break;
    }
    cursor = addDays(cursor, -1);
  }
  return streak;
}

const LEVEL_TITLES = [
  'Newcomer',
  'Starter',
  'Mover',
  'Builder',
  'Striver',
  'Achiever',
  'Powerhouse',
  'Champion',
  'Legend',
] as const;

/** XP required to go from level n to n+1. */
function xpForLevel(level: number): number {
  return 80 + (level - 1) * 40;
}

export function computeLevel(xp: number): LevelInfo {
  let level = 1;
  let remaining = xp;
  while (remaining >= xpForLevel(level)) {
    remaining -= xpForLevel(level);
    level += 1;
  }
  const next = xpForLevel(level);
  return {
    level,
    title: LEVEL_TITLES[Math.min(level - 1, LEVEL_TITLES.length - 1)],
    current: remaining,
    next,
    progress: remaining / next,
  };
}

export const XP_PER_EXERCISE = 10;
export const XP_SESSION_BONUS = 25;

export function computeBadges(plan: Plan | null, logs: SessionLog[]): Badge[] {
  const streak = computeStreak(plan, logs);
  const sessions = logs.length;
  const exercises = logs.reduce((n, l) => n + l.completedExerciseIds.length, 0);
  return [
    { id: 'first', name: 'First Step', emoji: '🌱', earned: sessions >= 1, description: 'Complete your first session' },
    { id: 'streak3', name: 'Heating Up', emoji: '🔥', earned: streak >= 3, description: 'Reach a 3-day streak' },
    { id: 'streak7', name: 'On Fire', emoji: '🚒', earned: streak >= 7, description: 'Reach a 7-day streak' },
    { id: 'sessions10', name: 'Regular', emoji: '📅', earned: sessions >= 10, description: 'Complete 10 sessions' },
    { id: 'sessions25', name: 'Dedicated', emoji: '🏅', earned: sessions >= 25, description: 'Complete 25 sessions' },
    { id: 'reps100', name: 'Centurion', emoji: '💯', earned: exercises >= 100, description: 'Complete 100 exercises' },
  ];
}

/** Adherence for the last `days` days: completed scheduled days / scheduled days. */
export function computeAdherence(plan: Plan | null, logs: SessionLog[], days = 14): number | null {
  if (!plan || plan.cadence.length === 0) return null;
  const done = new Set(logs.map((l) => l.date));
  let scheduled = 0;
  let completed = 0;
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(new Date(), -i);
    if (!isScheduledDay(plan, d)) continue;
    scheduled += 1;
    if (done.has(dateKey(d))) completed += 1;
  }
  if (scheduled === 0) return null;
  return completed / scheduled;
}

export interface DayCell {
  date: Date;
  key: string;
  scheduled: boolean;
  completed: boolean;
  isToday: boolean;
}

/** Last `days` days, oldest first, for the activity strip / chart. */
export function recentDays(plan: Plan | null, logs: SessionLog[], days = 14): DayCell[] {
  const done = new Set(logs.map((l) => l.date));
  const today = dateKey();
  const out: DayCell[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = addDays(new Date(), -i);
    const key = dateKey(date);
    out.push({
      date,
      key,
      scheduled: plan ? isScheduledDay(plan, date) : false,
      completed: done.has(key),
      isToday: key === today,
    });
  }
  return out;
}
