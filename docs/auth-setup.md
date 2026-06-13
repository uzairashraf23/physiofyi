# Auth & backend setup (Supabase)

PhysioFyi uses [Supabase](https://supabase.com) for the database and authentication
(Google / Apple / Facebook SSO + email & password). The app runs in local-only **guest
mode** until you complete these steps, so you can keep developing in the meantime.

## 1. Create the project & database

1. Create a project at [supabase.com](https://supabase.com) (free tier is fine).
2. Open **SQL Editor** → paste the contents of [`supabase/schema.sql`](../supabase/schema.sql)
   → **Run**. This creates the `profiles` and `session_logs` tables with row-level security
   so each user can only ever access their own rows.

## 2. Point the app at your project

1. In Supabase: **Project Settings → Data API** (copy the URL) and **API Keys** (copy the
   `anon` / publishable key).
2. In the repo root, copy the template and fill it in:

   ```sh
   cp .env.example .env
   ```

   ```
   EXPO_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-ref.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
   ```

3. Restart the dev server so the new env vars are picked up:

   ```sh
   npx expo start -c
   ```

The "Sign-in not configured" notice on the login screen disappears once these are set.

## 3. Configure the redirect URL

The OAuth flow returns to the app via a deep link. In Supabase go to
**Authentication → URL Configuration → Redirect URLs** and add both:

- `physiofyi://` — for published builds (the app's `scheme` in `app.json`).
- Your Expo Go dev URL, which is printed in the terminal on launch and looks like
  `exp://192.168.x.x:8081`. Add the bare `exp://<your-lan-ip>:8081` entry while testing in
  Expo Go. (This changes with your network; update it if your IP changes.)

## 4. Enable the SSO providers

For each provider you want, go to **Authentication → Providers** in Supabase, toggle it on,
and paste in the credentials you create with that provider:

| Provider | Where to create credentials | Notes |
| --- | --- | --- |
| Google | [Google Cloud Console](https://console.cloud.google.com) → OAuth client (Web) | Add Supabase's callback URL (shown in the provider panel) as an authorized redirect URI. |
| Apple | [Apple Developer](https://developer.apple.com) → Sign in with Apple | Requires a paid Apple Developer account. |
| Facebook | [Meta for Developers](https://developers.facebook.com) → Facebook Login | Add Supabase's callback URL as a valid OAuth redirect URI. |

Each provider panel in Supabase shows the exact **callback URL** to register
(`https://YOUR-PROJECT-ref.supabase.co/auth/v1/callback`).

Email/password works as soon as step 2 is done — no provider setup needed. (To skip the
confirmation email while testing, turn off **Confirm email** under Authentication → Providers
→ Email.)

## How sync works

- **Guest** users keep all data on-device (AsyncStorage) and never sync.
- On **sign-in**, [`SyncBridge`](../src/components/sync-bridge.tsx) pulls the user's cloud
  state. If the cloud is empty but the device already has data (e.g. you onboarded as a guest
  first), it seeds the cloud from the device.
- Local changes are pushed back (debounced) as you use the app.

## A note on health data

PhysioFyi stores injury and pain information. Supabase can support HIPAA-compliant
configurations on paid plans with a signed BAA — review your obligations before handling real
patient data in production.
