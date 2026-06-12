import * as Haptics from 'expo-haptics';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ChipProps {
  label: string;
  selected: boolean;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
}

export function Chip({ label, selected, onPress, style }: ChipProps) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={() => {
        Haptics.selectionAsync().catch(() => {});
        onPress();
      }}
      style={[
        {
          paddingVertical: Spacing.two + 2,
          paddingHorizontal: Spacing.three,
          borderRadius: Radius.pill,
          borderWidth: 1.5,
          borderColor: selected ? t.primary : t.border,
          backgroundColor: selected ? t.primarySoft : t.surface,
        },
        style,
      ]}>
      <AppText variant="bodyBold" style={{ color: selected ? t.primary : t.textSecondary }}>
        {label}
      </AppText>
    </Pressable>
  );
}
