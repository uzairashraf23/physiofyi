import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { DayCell } from '@/lib/progress';

/** Two-week activity dots: filled = session done, ring = scheduled, faint = rest day. */
export function ActivityStrip({ days }: { days: DayCell[] }) {
  const t = useTheme();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      {days.map((d) => (
        <View key={d.key} style={{ alignItems: 'center', gap: Spacing.one }}>
          <View
            style={{
              width: 16,
              height: 16,
              borderRadius: 8,
              backgroundColor: d.completed ? t.primary : d.scheduled ? 'transparent' : t.surfaceMuted,
              borderWidth: d.scheduled && !d.completed ? 2 : 0,
              borderColor: d.isToday ? t.accent : t.textTertiary,
            }}
          />
          <AppText
            variant="caption"
            style={{
              fontSize: 10,
              color: d.isToday ? t.accent : t.textTertiary,
              fontWeight: d.isToday ? '800' : '500',
            }}>
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'][d.date.getDay()]}
          </AppText>
        </View>
      ))}
    </View>
  );
}
