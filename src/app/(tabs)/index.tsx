import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { ActivityStrip } from '@/components/activity-strip';
import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ProgressRing } from '@/components/ui/progress-ring';
import { Screen } from '@/components/ui/screen';
import { XpBar } from '@/components/ui/xp-bar';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { exerciseById, GUIDES } from '@/lib/content';
import { isScheduledDay, recentDays } from '@/lib/progress';
import { useStore } from '@/lib/store';

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function Home() {
  const t = useTheme();
  const router = useRouter();
  const { profile, plan, logs, streak, level, todayLog } = useStore();

  if (!profile || !plan) return null;

  const scheduledToday = isScheduledDay(plan, new Date());
  const doneToday = todayLog !== null;
  const exercises = plan.exerciseIds
    .map(exerciseById)
    .filter((e): e is NonNullable<typeof e> => e !== undefined);
  const days = recentDays(plan, logs, 14);
  const guide = GUIDES[profile.area];

  return (
    <Screen withTabInset>
      <View style={{ gap: Spacing.three }}>
        {/* Header */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <AppText variant="caption" tone="secondary">
              {greeting()},
            </AppText>
            <AppText variant="display">{profile.name}</AppText>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 6,
              backgroundColor: streak > 0 ? t.streakSoft : t.surfaceMuted,
              paddingHorizontal: Spacing.three,
              paddingVertical: Spacing.two,
              borderRadius: 999,
            }}>
            <AppText style={{ fontSize: 18 }}>🔥</AppText>
            <AppText variant="heading" style={{ color: streak > 0 ? t.streak : t.textTertiary }}>
              {streak}
            </AppText>
          </View>
        </View>

        <XpBar level={level} />

        {/* Today's session */}
        <Card style={{ gap: Spacing.three }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.three }}>
            <ProgressRing progress={doneToday ? 1 : 0} size={84} strokeWidth={8}>
              <AppText style={{ fontSize: 28 }}>{doneToday ? '🎉' : guide.emoji}</AppText>
            </ProgressRing>
            <View style={{ flex: 1, gap: 2 }}>
              <AppText variant="label" tone="tertiary">
                {scheduledToday ? "Today's session" : 'Rest day'}
              </AppText>
              <AppText variant="heading">
                {doneToday
                  ? 'Session complete — well done!'
                  : scheduledToday
                    ? `${exercises.length} exercises · ~${Math.max(5, exercises.length * 3)} min`
                    : 'Recovery needs rest too'}
              </AppText>
              <AppText variant="caption" tone="secondary">
                {doneToday
                  ? `+${todayLog.xpEarned} XP earned today`
                  : scheduledToday
                    ? 'Small effort today, big strength tomorrow.'
                    : 'Feeling good? A bonus session still counts.'}
              </AppText>
            </View>
          </View>

          {!doneToday && (
            <Button
              title={scheduledToday ? 'Start session' : 'Do a bonus session'}
              onPress={() => router.push('/session')}
            />
          )}
        </Card>

        {/* Two-week consistency */}
        <Card style={{ gap: Spacing.three }}>
          <AppText variant="label" tone="tertiary">
            Last 2 weeks
          </AppText>
          <ActivityStrip days={days} />
        </Card>

        {/* Routine preview */}
        <AppText variant="heading" style={{ marginTop: Spacing.two }}>
          Your routine
        </AppText>
        <View style={{ gap: Spacing.two }}>
          {exercises.map((ex) => {
            const completed = todayLog?.completedExerciseIds.includes(ex.id) ?? false;
            return (
              <Card
                key={ex.id}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: Spacing.three,
                  opacity: completed ? 0.65 : 1,
                }}>
                <AppText style={{ fontSize: 22 }}>{ex.emoji}</AppText>
                <View style={{ flex: 1 }}>
                  <AppText
                    variant="bodyBold"
                    style={completed ? { textDecorationLine: 'line-through' } : undefined}>
                    {ex.name}
                  </AppText>
                  <AppText variant="caption" tone="secondary">
                    {ex.sets} × {ex.reps ? `${ex.reps} reps` : `${ex.holdSeconds}s hold`}
                  </AppText>
                </View>
                {completed && <AppText style={{ color: t.success, fontSize: 18 }}>✓</AppText>}
              </Card>
            );
          })}
        </View>
      </View>
    </Screen>
  );
}
