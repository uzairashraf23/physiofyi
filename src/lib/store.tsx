import AsyncStorage from '@react-native-async-storage/async-storage';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import {
  computeBadges,
  computeLevel,
  computeStreak,
  dateKey,
  XP_PER_EXERCISE,
  XP_SESSION_BONUS,
} from '@/lib/progress';
import type {
  AppState,
  Badge,
  LevelInfo,
  Plan,
  SessionLog,
  UserProfile,
} from '@/lib/types';

const STORAGE_KEY = 'physiofyi/state/v1';

const EMPTY: AppState = { profile: null, plan: null, logs: [], xp: 0 };

interface StoreValue extends AppState {
  /** False until persisted state has been loaded. */
  ready: boolean;
  onboarded: boolean;
  streak: number;
  level: LevelInfo;
  badges: Badge[];
  todayLog: SessionLog | null;
  /** Raw persisted state, for syncing to the cloud. */
  snapshot: AppState;
  completeOnboarding: (profile: UserProfile, plan: Plan) => void;
  logSession: (completedExerciseIds: string[], pain: number | null) => SessionLog;
  updatePlan: (plan: Plan) => void;
  /** Replace the whole state, e.g. when hydrating from the cloud on login. */
  replaceAll: (next: AppState) => void;
  resetAll: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(EMPTY);
  const [ready, setReady] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) setState({ ...EMPTY, ...JSON.parse(raw) });
      })
      .catch(() => {})
      .finally(() => {
        hydrated.current = true;
        setReady(true);
      });
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state]);

  const completeOnboarding = useCallback((profile: UserProfile, plan: Plan) => {
    setState((s) => ({ ...s, profile, plan }));
  }, []);

  const logSession = useCallback(
    (completedExerciseIds: string[], pain: number | null): SessionLog => {
      const xpEarned =
        completedExerciseIds.length * XP_PER_EXERCISE + XP_SESSION_BONUS;
      const log: SessionLog = {
        date: dateKey(),
        completedExerciseIds,
        pain,
        xpEarned,
        finishedAt: new Date().toISOString(),
      };
      setState((s) => ({
        ...s,
        // One log per day — re-doing a session replaces today's entry.
        logs: [...s.logs.filter((l) => l.date !== log.date), log],
        xp: s.xp + xpEarned,
      }));
      return log;
    },
    []
  );

  const updatePlan = useCallback((plan: Plan) => {
    setState((s) => ({ ...s, plan }));
  }, []);

  const replaceAll = useCallback((next: AppState) => {
    setState(next);
  }, []);

  const resetAll = useCallback(() => {
    setState(EMPTY);
    AsyncStorage.removeItem(STORAGE_KEY).catch(() => {});
  }, []);

  const value = useMemo<StoreValue>(() => {
    const today = dateKey();
    return {
      ...state,
      ready,
      onboarded: state.profile !== null && state.plan !== null,
      streak: computeStreak(state.plan, state.logs),
      level: computeLevel(state.xp),
      badges: computeBadges(state.plan, state.logs),
      todayLog: state.logs.find((l) => l.date === today) ?? null,
      snapshot: state,
      completeOnboarding,
      logSession,
      updatePlan,
      replaceAll,
      resetAll,
    };
  }, [state, ready, completeOnboarding, logSession, updatePlan, replaceAll, resetAll]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
