import { View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { LevelInfo } from '@/lib/types';

export function XpBar({ level }: { level: LevelInfo }) {
  const t = useTheme();
  return (
    <View style={{ gap: Spacing.one }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <AppText variant="caption" style={{ color: t.xp }}>
          Level {level.level} · {level.title}
        </AppText>
        <AppText variant="caption" tone="tertiary">
          {level.current}/{level.next} XP
        </AppText>
      </View>
      <View
        style={{
          height: 10,
          borderRadius: Radius.pill,
          backgroundColor: t.xpSoft,
          overflow: 'hidden',
        }}>
        <View
          style={{
            width: `${Math.max(3, level.progress * 100)}%`,
            height: '100%',
            borderRadius: Radius.pill,
            backgroundColor: t.xp,
          }}
        />
      </View>
    </View>
  );
}
