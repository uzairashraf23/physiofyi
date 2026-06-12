import * as Haptics from 'expo-haptics';
import { useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, View } from 'react-native';
import Animated, { FadeInRight, FadeInUp, ZoomIn } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ProgressRing } from '@/components/ui/progress-ring';
import { Screen } from '@/components/ui/screen';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { exerciseById } from '@/lib/content';
import { useStore } from '@/lib/store';
import type { SessionLog } from '@/lib/types';

type Phase = 'exercising' | 'pain' | 'celebrate';

const PAIN_LABELS = ['None', 'Mild', 'Moderate', 'Severe'];

function painLabel(p: number): string {
  return PAIN_LABELS[Math.min(3, Math.floor(p / 3))];
}

export default function Session() {
  const t = useTheme();
  const router = useRouter();
  const { plan, logSession } = useStore();

  const exercises = useMemo(
    () =>
      (plan?.exerciseIds ?? [])
        .map(exerciseById)
        .filter((e): e is NonNullable<typeof e> => e !== undefined),
    [plan]
  );

  const [phase, setPhase] = useState<Phase>('exercising');
  const [index, setIndex] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [pain, setPain] = useState<number | null>(null);
  const [result, setResult] = useState<SessionLog | null>(null);

  if (exercises.length === 0) return null;
  const current = exercises[index];

  const advance = (didComplete: boolean) => {
    const nextCompleted = didComplete ? [...completed, current.id] : completed;
    setCompleted(nextCompleted);
    if (index + 1 < exercises.length) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      setIndex(index + 1);
    } else if (nextCompleted.length === 0) {
      // Nothing done — just close without logging.
      router.back();
    } else {
      setPhase('pain');
    }
  };

  const finish = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    setResult(logSession(completed, pain));
    setPhase('celebrate');
  };

  return (
    <Screen scroll={false}>
      {phase === 'exercising' && (
        <Animated.View key={current.id} entering={FadeInRight.duration(250)} style={{ flex: 1, gap: Spacing.three }}>
          {/* Header: progress + close */}
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.three }}>
            <Pressable onPress={() => router.back()} hitSlop={12}>
              <AppText variant="heading" tone="tertiary">✕</AppText>
            </Pressable>
            <View style={{ flex: 1, flexDirection: 'row', gap: 4 }}>
              {exercises.map((ex, i) => (
                <View
                  key={ex.id}
                  style={{
                    flex: 1,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: i < index ? t.primary : i === index ? t.accent : t.surfaceMuted,
                  }}
                />
              ))}
            </View>
            <AppText variant="caption" tone="tertiary">
              {index + 1}/{exercises.length}
            </AppText>
          </View>

          <View style={{ flex: 1, justifyContent: 'center', gap: Spacing.four }}>
            <AppText style={{ fontSize: 64, textAlign: 'center' }}>{current.emoji}</AppText>
            <View style={{ gap: Spacing.two, alignItems: 'center' }}>
              <AppText variant="title" style={{ textAlign: 'center' }}>
                {current.name}
              </AppText>
              <View
                style={{
                  backgroundColor: t.primarySoft,
                  paddingHorizontal: Spacing.three,
                  paddingVertical: Spacing.one,
                  borderRadius: Radius.pill,
                }}>
                <AppText variant="bodyBold" style={{ color: t.primary }}>
                  {current.sets} sets × {current.reps ? `${current.reps} reps` : `${current.holdSeconds}s hold`}
                </AppText>
              </View>
            </View>
            <Card>
              <AppText variant="body" tone="secondary" style={{ textAlign: 'center' }}>
                {current.how}
              </AppText>
            </Card>
            <AppText variant="caption" tone="tertiary" style={{ textAlign: 'center' }}>
              Mild discomfort is okay. Sharp pain means stop — skipping is always fine.
            </AppText>
          </View>

          <View style={{ gap: Spacing.two }}>
            <Button title="Done ✓" onPress={() => advance(true)} />
            <Button title="Skip this one" variant="ghost" onPress={() => advance(false)} />
          </View>
        </Animated.View>
      )}

      {phase === 'pain' && (
        <Animated.View entering={FadeInUp.duration(300)} style={{ flex: 1, gap: Spacing.three, justifyContent: 'center' }}>
          <AppText variant="title">How does it feel right now?</AppText>
          <AppText variant="body" tone="secondary">
            Tracking pain over time shows your recovery trend — and gives your physio real data
            between visits.
          </AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two, justifyContent: 'center' }}>
            {Array.from({ length: 11 }, (_, p) => {
              const selected = pain === p;
              return (
                <Pressable
                  key={p}
                  onPress={() => {
                    Haptics.selectionAsync().catch(() => {});
                    setPain(p);
                  }}
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 26,
                    borderWidth: 1.5,
                    borderColor: selected ? t.primary : t.border,
                    backgroundColor: selected ? t.primary : t.surface,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <AppText variant="heading" style={{ color: selected ? t.onPrimary : t.text }}>
                    {p}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          {pain !== null && (
            <AppText variant="bodyBold" style={{ textAlign: 'center', color: t.primary }}>
              {painLabel(pain)}
            </AppText>
          )}
          <View style={{ gap: Spacing.two, marginTop: Spacing.three }}>
            <Button title="Log it" disabled={pain === null} onPress={finish} />
            <Button title="Skip" variant="ghost" onPress={finish} />
          </View>
        </Animated.View>
      )}

      {phase === 'celebrate' && result && (
        <View style={{ flex: 1, justifyContent: 'center', gap: Spacing.four, alignItems: 'center' }}>
          <Animated.View entering={ZoomIn.springify().damping(12)}>
            <ProgressRing progress={1} size={160} strokeWidth={12} color={t.accent}>
              <AppText style={{ fontSize: 56 }}>🏆</AppText>
            </ProgressRing>
          </Animated.View>
          <Animated.View entering={FadeInUp.delay(200).duration(400)} style={{ alignItems: 'center', gap: Spacing.two }}>
            <AppText variant="display" style={{ textAlign: 'center' }}>
              Session complete!
            </AppText>
            <AppText variant="title" style={{ color: t.xp }}>
              +{result.xpEarned} XP
            </AppText>
            <AppText variant="body" tone="secondary" style={{ textAlign: 'center' }}>
              {result.completedExerciseIds.length} of {exercises.length} exercises done. Every
              session is a deposit in your recovery.
            </AppText>
          </Animated.View>
          <Button title="Back to home" onPress={() => router.back()} style={{ alignSelf: 'stretch' }} />
        </View>
      )}
    </Screen>
  );
}
