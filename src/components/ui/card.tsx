import { View, type ViewProps } from 'react-native';

import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export function Card({ style, ...rest }: ViewProps) {
  const t = useTheme();
  return (
    <View
      {...rest}
      style={[
        {
          backgroundColor: t.surface,
          borderRadius: Radius.lg,
          padding: Spacing.three,
          borderWidth: 1,
          borderColor: t.border,
          // Subtle depth in light mode; borders carry the structure in dark.
          shadowColor: '#1A2421',
          shadowOpacity: t.scheme === 'light' ? 0.06 : 0,
          shadowRadius: 12,
          shadowOffset: { width: 0, height: 4 },
          elevation: t.scheme === 'light' ? 2 : 0,
        },
        style,
      ]}
    />
  );
}
