import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Session, User } from '@supabase/supabase-js';
import { makeRedirectUri } from 'expo-auth-session';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

import { isSupabaseConfigured, supabase } from '@/lib/supabase';

// Required so the auth browser tab dismisses correctly after redirect.
WebBrowser.maybeCompleteAuthSession();

const GUEST_KEY = 'physiofyi/auth/guest';

export type OAuthProvider = 'google' | 'facebook' | 'apple';

interface AuthValue {
  /** False until the persisted session/guest flag has loaded. */
  loading: boolean;
  session: Session | null;
  user: User | null;
  /** True when the user chose to continue without an account. */
  isGuest: boolean;
  /** Authenticated (real account) or guest — i.e. allowed past the gate. */
  isAuthed: boolean;
  configured: boolean;
  signInWithProvider: (provider: OAuthProvider) => Promise<{ error?: string }>;
  signInWithEmail: (email: string, password: string) => Promise<{ error?: string }>;
  signUpWithEmail: (email: string, password: string) => Promise<{ error?: string; needsConfirmation?: boolean }>;
  continueAsGuest: () => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);

/** Exchanges the OAuth redirect URL (PKCE `?code=`) for a session. */
async function createSessionFromUrl(url: string): Promise<{ error?: string }> {
  const { params, errorCode } = (() => {
    const parsed = Linking.parse(url);
    return {
      params: (parsed.queryParams ?? {}) as Record<string, string>,
      errorCode: (parsed.queryParams?.error_code as string) ?? null,
    };
  })();

  if (errorCode) return { error: String(errorCode) };
  const code = params.code;
  if (!code) return { error: 'No authorization code returned.' };

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  return error ? { error: error.message } : {};
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    let active = true;

    (async () => {
      const guest = await AsyncStorage.getItem(GUEST_KEY).catch(() => null);
      if (active && guest === 'true') setIsGuest(true);

      if (isSupabaseConfigured) {
        const { data } = await supabase.auth.getSession();
        if (active) setSession(data.session);
      }
      if (active) setLoading(false);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, next) => {
      setSession(next);
      if (next) {
        // A real sign-in supersedes any prior guest choice.
        setIsGuest(false);
        AsyncStorage.removeItem(GUEST_KEY).catch(() => {});
      }
    });

    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signInWithProvider = useCallback(
    async (provider: OAuthProvider): Promise<{ error?: string }> => {
      if (!isSupabaseConfigured) return { error: 'Sign-in is not configured yet.' };
      const redirectTo = makeRedirectUri();
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo, skipBrowserRedirect: true },
      });
      if (error) return { error: error.message };
      if (!data.url) return { error: 'Could not start sign-in.' };

      const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
      if (result.type === 'success') return createSessionFromUrl(result.url);
      if (result.type === 'cancel' || result.type === 'dismiss') return { error: 'cancelled' };
      return { error: 'Sign-in did not complete.' };
    },
    []
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<{ error?: string }> => {
      if (!isSupabaseConfigured) return { error: 'Sign-in is not configured yet.' };
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return error ? { error: error.message } : {};
    },
    []
  );

  const signUpWithEmail = useCallback(
    async (email: string, password: string): Promise<{ error?: string; needsConfirmation?: boolean }> => {
      if (!isSupabaseConfigured) return { error: 'Sign-up is not configured yet.' };
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) return { error: error.message };
      // When email confirmation is on, no session is returned until confirmed.
      return { needsConfirmation: data.session === null };
    },
    []
  );

  const continueAsGuest = useCallback(() => {
    setIsGuest(true);
    AsyncStorage.setItem(GUEST_KEY, 'true').catch(() => {});
  }, []);

  const signOut = useCallback(async () => {
    if (isSupabaseConfigured) await supabase.auth.signOut().catch(() => {});
    setSession(null);
    setIsGuest(false);
    await AsyncStorage.removeItem(GUEST_KEY).catch(() => {});
  }, []);

  const value = useMemo<AuthValue>(
    () => ({
      loading,
      session,
      user: session?.user ?? null,
      isGuest,
      isAuthed: session !== null || isGuest,
      configured: isSupabaseConfigured,
      signInWithProvider,
      signInWithEmail,
      signUpWithEmail,
      continueAsGuest,
      signOut,
    }),
    [loading, session, isGuest, signInWithProvider, signInWithEmail, signUpWithEmail, continueAsGuest, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
