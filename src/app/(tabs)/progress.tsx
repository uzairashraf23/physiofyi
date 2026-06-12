import { View } from 'react-native';

import { PainChart } from '@/components/pain-chart';
import { AppText } from '@/components/ui/app-text';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { computeAdherence } from '@/lib/progress';
import { useStore } from '@/lib/store';

function Stat({ value, label, color }: { value: string; label: string; color?: string }) {
  return (
    <Card style={{ flex: 1, alignItems: 'center', gap: 2 }}>
      <AppText variant="title" style={color ? { color } : undefined}>
        {value}
      </AppText>
      <AppText variant="caption" tone="secondary" style={{ textAlign: 'center' }}>
        {label}
      </AppText>
    </Card>
  );
}

export default function Progress() {
  const t = useTheme();
  const { plan, logs, streak, badges, xp } = useStore();

  const adherence = computeAdherence(plan, logs, 14);
  const history = [...logs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 14);

  return (
    <Screen withTabInset>
      <View style={{ gap: Spacing.three }}>
        <AppText variant="display">Progress</AppText>

        <View style={{ flexDirection: 'row', gap: Spacing.two }}>
          <Stat value={`${streak}`} label="day streak" color={t.streak} />
          <Stat value={`${logs.length}`} label="sessions" color={t.primary} />
          <Stat value={`${xp}`} label="total XP" color={t.xp} />
        </View>

        {adherence !== null && (
          <Card style={{ gap: Spacing.two }}>
            <AppText variant="label" tone="tertiary">
              Plan adherence · last 2 weeks
            </AppText>
            <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: Spacing.two }}>
              <AppText variant="display" style={{ color: t.primary }}>
                {Math.round(adherence * 100)}%
              </AppText>
              <AppText variant="caption" tone="secondary">
                of scheduled sessions completed
              </AppText>
            </View>
            <AppText variant="caption" tone="secondary">
              {adherence >= 0.8
                ? 'Outstanding consistency — this is exactly how recovery happens. 🌟'
                : adherence >= 0.5
                  ? 'Solid work. Even partial sessions on busy days keep the habit alive.'
                  : 'Getting back on track starts with one session. Today counts.'}
            </AppText>
          </Card>
        )}

        <Card style={{ gap: Spacing.two }}>
          <AppText variant="label" tone="tertiary">
            Pain after sessions
          </AppText>
          <PainChart logs={logs} />
        </Card>

        <AppText variant="heading">Milestones</AppText>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.two }}>
          {badges.map((b) => (
            <Card
              key={b.id}
              style={{
                width: '31%',
                flexGrow: 1,
                alignItems: 'center',
                gap: Spacing.one,
                opacity: b.earned ? 1 : 0.45,
                backgroundColor: b.earned ? t.accentSoft : t.surface,
                borderColor: b.earned ? t.accent : t.border,
              }}>
              <AppText style={{ fontSize: 26 }}>{b.emoji}</AppText>
              <AppText variant="caption" style={{ fontWeight: '700', textAlign: 'center' }}>
                {b.name}
              </AppText>
              <AppText variant="caption" tone="tertiary" style={{ fontSize: 10, textAlign: 'center' }}>
                {b.description}
              </AppText>
            </Card>
          ))}
        </View>

        <AppText variant="heading">History</AppText>
        {history.length === 0 ? (
          <Card style={{ alignItems: 'center', gap: Spacing.one, paddingVertical: Spacing.four }}>
            <AppText style={{ fontSize: 28 }}>🌱</AppText>
            <AppText variant="caption" tone="secondary">
              Your completed sessions will appear here.
            </AppText>
          </Card>
        ) : (
          <View style={{ gap: Spacing.two }}>
            {history.map((log) => (
              <Card
                key={log.date}
                style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.three }}>
                <AppText style={{ fontSize: 20 }}>✅</AppText>
                <View style={{ flex: 1 }}>
                  <AppText variant="bodyBold">
                    {new Date(log.date + 'T12:00:00').toLocaleDateString(undefined, {
                      weekday: 'short',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </AppText>
                  <AppText variant="caption" tone="secondary">
                    {log.completedExerciseIds.length} exercises · +{log.xpEarned} XP
                    {log.pain !== null ? ` · pain ${log.pain}/10` : ''}
                  </AppText>
                </View>
              </Card>
            ))}
          </View>
        )}
      </View>
    </Screen>
  );
}
