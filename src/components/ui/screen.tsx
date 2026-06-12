import { ScrollView, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

/** Themed scrollable screen container with safe-area padding. */
export function Screen({
  children,
  scroll = true,
  withTabInset = false,
  style,
}: ViewProps & { scroll?: boolean; withTabInset?: boolean }) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const padding = {
    paddingTop: insets.top + Spacing.three,
    paddingBottom: (withTabInset ? BottomTabInset : 0) + insets.bottom + Spacing.four,
    paddingHorizontal: Spacing.three,
  };

  if (!scroll) {
    return (
      <View style={[{ flex: 1, backgroundColor: t.background }, padding, style]}>
        <View style={{ flex: 1, width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' }}>
          {children}
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: t.background }}
      contentContainerStyle={[padding, style]}
      showsVerticalScrollIndicator={false}>
      <View style={{ width: '100%', maxWidth: MaxContentWidth, alignSelf: 'center' }}>
        {children}
      </View>
    </ScrollView>
  );
}
