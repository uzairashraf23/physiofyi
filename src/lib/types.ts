export type BodyArea =
  | 'knee'
  | 'shoulder'
  | 'back'
  | 'ankle'
  | 'hip'
  | 'neck'
  | 'wrist';

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // Sunday = 0

export interface Exercise {
  id: string;
  name: string;
  area: BodyArea;
  /** Short instruction shown during a session. */
  how: string;
  sets: number;
  /** Either reps or a timed hold. */
  reps?: number;
  holdSeconds?: number;
  level: 'gentle' | 'moderate' | 'challenging';
  emoji: string;
}

export interface EducationSection {
  title: string;
  body: string;
}

export interface InjuryGuide {
  area: BodyArea;
  label: string;
  emoji: string;
  /** Common conditions a user can pick from during onboarding. */
  conditions: string[];
  overview: string;
  sections: EducationSection[];
}

export interface UserProfile {
  name: string;
  area: BodyArea;
  condition: string;
  /** ISO date the user started their recovery plan. */
  startedAt: string;
}

export interface Plan {
  exerciseIds: string[];
  /** Days of week the user committed to (0 = Sunday). */
  cadence: Weekday[];
  reminderNote?: string;
}

export interface SessionLog {
  /** Local date key, e.g. "2026-06-11". */
  date: string;
  completedExerciseIds: string[];
  /** 0–10 self-reported pain after the session. */
  pain: number | null;
  xpEarned: number;
  /** ISO timestamp of completion. */
  finishedAt: string;
}

export interface AppState {
  profile: UserProfile | null;
  plan: Plan | null;
  logs: SessionLog[];
  xp: number;
}

export interface LevelInfo {
  level: number;
  title: string;
  /** XP into the current level. */
  current: number;
  /** XP needed to reach the next level. */
  next: number;
  progress: number; // 0–1
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  earned: boolean;
}
