# physiofyi 🌿

A physiotherapy habit & recovery companion. Patients log their injury, build an exercise
routine with a cadence they can stick to, and track their recovery over time — streaks, XP,
and a pain trend that gives their physiotherapist real data between visits.

Built for patients with chronic pain: **adherence first**. Rest days never break a streak,
skipping an exercise is always allowed, and progress is framed kindly.

## Run it on your phone

1. Install **Expo Go** from the App Store / Play Store.
2. Start the dev server:

   ```sh
   npm install
   npx expo start
   ```

3. Scan the QR code in the terminal (Camera app on iOS, Expo Go on Android). Your phone and
   computer must be on the same Wi-Fi network.

## What's in the MVP

- **Onboarding** — name → body area → condition → exercise picker → weekly cadence.
- **Today (home)** — today's session, streak flame, level/XP bar, two-week activity strip.
- **Guided session** — one exercise at a time with instructions, skip-friendly, ends with a
  0–10 pain check-in and an XP celebration.
- **Progress** — adherence %, pain-over-time chart, milestones, session history.
- **Learn** — education tailored to the selected injury, with a medical-advice disclaimer.
- Full light/dark mode, haptics, spring animations. All data is stored locally on-device
  (AsyncStorage) — no account needed.

## Structure

```
src/
  app/            expo-router routes (onboarding gate in _layout.tsx)
  components/     UI kit (Card, Button, Chip, ProgressRing, charts…)
  constants/      theme: palette, spacing, radii, fonts
  lib/            types, exercise/education content, progress math, store
```

## Deliberately deferred

PT-facing dashboard, accounts/backend sync, reminders/notifications, computer-vision form
rating. The store is local-first but shaped so a backend can slot in later.
