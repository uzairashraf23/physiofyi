import * as Haptics from 'expo-haptics';
import { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Chip } from '@/components/ui/chip';
import { Screen } from '@/components/ui/screen';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { AREAS, exercisesForArea, GUIDES } from '@/lib/content';
import { WEEKDAY_LABELS } from '@/lib/progress';
import { useStore } from '@/lib/store';
import type { BodyArea, Weekday } from '@/lib/types';

const STEPS = ['welcome', 'name', 'area', 'condition', 'exercises', 'cadence'] as const;
type Step = (typeof STEPS)[number];

export default function Onboarding() {
  const t = useTheme();
  const { completeOnboarding } = useStore();

  const [step, setStep] = useState<Step>('welcome');
  const [name, setName] = useState('');
  const [area, setArea] = useState<BodyArea | null>(null);
  const [condition, setCondition] = useState<string | null>(null);
  const [selectedExercises, setSelectedExercises] = useState<string[]>([]);
  const [cadence, setCadence] = useState<Weekday[]>([1, 3, 5]);

  const stepIndex = STEPS.indexOf(step);
  const library = useMemo(() => (area ? exercisesForArea(area) : []), [area]);

  const next = () => setStep(STEPS[stepIndex + 1]);
  const back = () => setStep(STEPS[stepIndex - 1]);

  const canContinue: Record<Step, boolean> = {
    welcome: true,
    name: name.trim().length > 0,
    area: area !== null,
    condition: condition !== null,
    exercises: selectedExercises.length > 0,
    cadence: cadence.length > 0,
  };

  const finish = () => {
    if (!area || !condition) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    completeOnboarding(
      {
        name: name.trim(),
        area,
        condition,
        startedAt: new Date().toISOString(),
      },
      { exerciseIds: selectedExercises, cadence: [...cadence].sort() }
    );
    // Root layout's guard swaps the navigator to the tabs automatically.
  };

  const toggleExercise = (id: string) =>
    setSelectedExercises((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const toggleDay = (d: Weekday) =>
    setCadence((prev) => (prev.includes(d) ? prev.filter((x) => x !== d) : [...prev, d]));

  return (
    <Screen scroll={step !== 'welcome'}>
      {/* Progress dots */}
      {step !== 'welcome' && (
        <View style={{ flexDirection: 'row', gap: 6, marginBottom: Spacing.four }}>
          {STEPS.slice(1).map((s, i) => (
            <View
              key={s}
              style={{
                flex: 1,
                height: 4,
                borderRadius: 2,
                backgroundColor: i < stepIndex ? t.primary : t.surfaceMuted,
              }}
            />
          ))}
        </View>
      )}

      {step === 'welcome' && (
        <Animated.View
          entering={FadeInRight.duration(300)}
          style={{ flex: 1, justifyContent: 'center', gap: Spacing.three }}>
          <AppText style={{ fontSize: 56 }}>🌿</AppText>
          <AppText variant="display">physiofyi</AppText>
          <AppText variant="title" style={{ fontSize: 28 }}>
            Recovery happens between appointments.
          </AppText>
          <AppText variant="body" tone="secondary">
            Tell us about your injury, set a plan you can actually stick to, and watch your
            strength come back — one small win at a time.
          </AppText>
          <View style={{ flex: 0.4 }} />
          <Button title="Get started" onPress={next} />
        </Animated.View>
      )}

      {step === 'name' && (
        <Animated.View entering={FadeInRight.duration(300)} exiting={FadeOutLeft.duration(150)} style={{ gap: Spacing.three }}>
          <AppText variant="title">What should we call you?</AppText>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Your name"
            placeholderTextColor={t.textTertiary}
            autoFocus
            returnKeyType="next"
            onSubmitEditing={() => canContinue.name && next()}
            style={{
              backgroundColor: t.surface,
              borderWidth: 1,
              borderColor: t.border,
              borderRadius: Radius.md,
              padding: Spacing.three,
              fontSize: 17,
              color: t.text,
            }}
          />
        </Animated.View>
      )}

      {step === 'area' && (
        <Animated.View entering={FadeInRight.duration(300)} exiting={FadeOutLeft.duration(150)} style={{ gap: Spacing.three }}>
          <AppText variant="title">Where does it hurt?</AppText>
          <AppText variant="body" tone="secondary">
            Pick the area you’re working on. You can add more later.
          </AppText>
          <View style={{ gap: Spacing.two }}>
            {AREAS.map((a) => {
              const selected = area === a.area;
              return (
                <Pressable
                  key={a.area}
                  onPress={() => {
                    Haptics.selectionAsync().catch(() => {});
                    setArea(a.area);
                    setCondition(null);
                    setSelectedExercises([]);
                  }}>
                  <Card
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: Spacing.three,
                      borderColor: selected ? t.primary : t.border,
                      borderWidth: 1.5,
                      backgroundColor: selected ? t.primarySoft : t.surface,
                    }}>
                    <AppText style={{ fontSize: 28 }}>{a.emoji}</AppText>
                    <AppText variant="heading" style={{ color: selected ? t.primary : t.text }}>
                      {a.label}
                    </AppText>
                  </Card>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      )}

      {step === 'condition' && area && (
        <Animated.View entering={FadeInRight.duration(300)} exiting={FadeOutLeft.duration(150)} style={{ gap: Spacing.three }}>
          <AppText variant="title">What are you dealing with?</AppText>
          <AppText variant="body" tone="secondary">
            This tailors the education content to your recovery. Not sure? Pick the closest match.
          </AppText>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two }}>
            {GUIDES[area].conditions.map((c) => (
              <Chip key={c} label={c} selected={condition === c} onPress={() => setCondition(c)} />
            ))}
          </View>
        </Animated.View>
      )}

      {step === 'exercises' && area && (
        <Animated.View entering={FadeInRight.duration(300)} exiting={FadeOutLeft.duration(150)} style={{ gap: Spacing.three }}>
          <AppText variant="title">Build your routine</AppText>
          <AppText variant="body" tone="secondary">
            Pick the exercises your physio gave you — or start with our {GUIDES[area].label.toLowerCase()} essentials. 3–5 is a great start.
          </AppText>
          <View style={{ gap: Spacing.two }}>
            {library.map((ex) => {
              const selected = selectedExercises.includes(ex.id);
              return (
                <Pressable key={ex.id} onPress={() => toggleExercise(ex.id)}>
                  <Card
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: Spacing.three,
                      borderColor: selected ? t.primary : t.border,
                      borderWidth: 1.5,
                      backgroundColor: selected ? t.primarySoft : t.surface,
                    }}>
                    <AppText style={{ fontSize: 24 }}>{ex.emoji}</AppText>
                    <View style={{ flex: 1, gap: 2 }}>
                      <AppText variant="bodyBold">{ex.name}</AppText>
                      <AppText variant="caption" tone="secondary">
                        {ex.sets} sets × {ex.reps ? `${ex.reps} reps` : `${ex.holdSeconds}s hold`} · {ex.level}
                      </AppText>
                    </View>
                    <View
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 12,
                        borderWidth: 2,
                        borderColor: selected ? t.primary : t.border,
                        backgroundColor: selected ? t.primary : 'transparent',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}>
                      {selected && (
                        <AppText style={{ color: t.onPrimary, fontSize: 14, fontWeight: '800' }}>✓</AppText>
                      )}
                    </View>
                  </Card>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      )}

      {step === 'cadence' && (
        <Animated.View entering={FadeInRight.duration(300)} exiting={FadeOutLeft.duration(150)} style={{ gap: Spacing.three }}>
          <AppText variant="title">How often can you commit?</AppText>
          <AppText variant="body" tone="secondary">
            Consistency beats intensity. Pick days that fit your life — rest days never break your
            streak.
          </AppText>
          <View style={{ flexDirection: 'row', gap: Spacing.two, justifyContent: 'space-between' }}>
            {WEEKDAY_LABELS.map((label, i) => {
              const d = i as Weekday;
              const selected = cadence.includes(d);
              return (
                <Pressable
                  key={label}
                  onPress={() => {
                    Haptics.selectionAsync().catch(() => {});
                    toggleDay(d);
                  }}
                  style={{
                    flex: 1,
                    aspectRatio: 0.8,
                    borderRadius: Radius.md,
                    borderWidth: 1.5,
                    borderColor: selected ? t.primary : t.border,
                    backgroundColor: selected ? t.primary : t.surface,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <AppText
                    variant="caption"
                    style={{ color: selected ? t.onPrimary : t.textSecondary, fontWeight: '700' }}>
                    {label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
          <Card style={{ backgroundColor: t.accentSoft, borderColor: 'transparent' }}>
            <AppText variant="body" style={{ color: t.text }}>
              💡 {cadence.length} day{cadence.length === 1 ? '' : 's'} a week ·{' '}
              {selectedExercises.length} exercise{selectedExercises.length === 1 ? '' : 's'} per
              session. Most recovery plans see results with 3+ days a week.
            </AppText>
          </Card>
        </Animated.View>
      )}

      {step !== 'welcome' && (
        <View style={{ flexDirection: 'row', gap: Spacing.two, marginTop: Spacing.five }}>
          <Button title="Back" variant="ghost" onPress={back} style={{ flex: 1 }} />
          <Button
            title={step === 'cadence' ? 'Start my recovery' : 'Continue'}
            disabled={!canContinue[step]}
            onPress={step === 'cadence' ? finish : next}
            style={{ flex: 2 }}
          />
        </View>
      )}
    </Screen>
  );
}
