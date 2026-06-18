import 'react-native-url-polyfill/auto';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState as RNAppState, Platform } from 'react-native';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

/**
 * True once both env vars are present. When false the app still runs in
 * local-only "guest" mode so it's usable before Supabase is wired up.
 * See docs/auth-setup.md.
 */
export const isSupabaseConfigured = Boolean(url && anonKey);

const isWeb = Platform.OS === 'web';

// Fall back to harmless placeholders so importing this module never throws;
// callers gate real usage on `isSupabaseConfigured`.
export const supabase = createClient(
  url ?? 'http://localhost',
  anonKey ?? 'public-anon-key',
  {
    auth: {
      // AsyncStorage's web build references `window`, which breaks Expo's
      // static web rendering (runs in Node). On web, let auth-js use its
      // own localStorage adapter, which is guarded for server rendering.
      ...(isWeb ? {} : { storage: AsyncStorage }),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      flowType: 'pkce',
    },
  }
);

// Keep tokens fresh only while the app is foregrounded (Supabase RN guidance).
// Native only — the listener isn't meaningful during web static rendering.
if (isSupabaseConfigured && !isWeb) {
  RNAppState.addEventListener('change', (next) => {
    if (next === 'active') supabase.auth.startAutoRefresh();
    else supabase.auth.stopAutoRefresh();
  });
}
