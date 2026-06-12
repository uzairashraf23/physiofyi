import * as Haptics from 'expo-haptics';
import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { AppText } from '@/components/ui/app-text';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
}: ButtonProps) {
  const t = useTheme();
  const scale = useSharedValue(1);
  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const background =
    variant === 'primary' ? t.primary : variant === 'secondary' ? t.surfaceMuted : 'transparent';
  const textColor =
    variant === 'primary' ? t.onPrimary : variant === 'secondary' ? t.text : t.primary;

  return (
    <Animated.View style={[animStyle, style]}>
      <Pressable
        accessibilityRole="button"
        disabled={disabled}
        onPressIn={() => {
          scale.set(withSpring(0.97, { damping: 20, stiffness: 400 }));
        }}
        onPressOut={() => {
          scale.set(withSpring(1, { damping: 20, stiffness: 400 }));
        }}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
          onPress();
        }}
        style={{
          backgroundColor: background,
          opacity: disabled ? 0.45 : 1,
          borderRadius: Radius.pill,
          paddingVertical: 16,
          paddingHorizontal: Spacing.four,
          alignItems: 'center',
        }}>
        <AppText variant="heading" style={{ color: textColor }}>
          {title}
        </AppText>
      </Pressable>
    </Animated.View>
  );
}
