import { Alert, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { GUIDES } from '@/lib/content';
import { useStore } from '@/lib/store';

export default function Learn() {
  const t = useTheme();
  const { profile, resetAll } = useStore();

  if (!profile) return null;
  const guide = GUIDES[profile.area];

  const confirmReset = () => {
    Alert.alert(
      'Start over?',
      'This clears your plan and progress history on this device. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Reset everything', style: 'destructive', onPress: resetAll },
      ]
    );
  };

  return (
    <Screen withTabInset>
      <View style={{ gap: Spacing.three }}>
        <AppText variant="display">Learn</AppText>

        <Card style={{ gap: Spacing.two, backgroundColor: t.primarySoft, borderColor: 'transparent' }}>
          <AppText style={{ fontSize: 36 }}>{guide.emoji}</AppText>
          <AppText variant="title">{profile.condition}</AppText>
          <AppText variant="body" style={{ color: t.text }}>
            {guide.overview}
          </AppText>
        </Card>

        {guide.sections.map((s) => (
          <Card key={s.title} style={{ gap: Spacing.one }}>
            <AppText variant="heading" tone="brand">
              {s.title}
            </AppText>
            <AppText variant="body" tone="secondary">
              {s.body}
            </AppText>
          </Card>
        ))}

        <Card style={{ gap: Spacing.one, borderColor: t.accent, backgroundColor: t.accentSoft }}>
          <AppText variant="heading">⚕️ A note on this content</AppText>
          <AppText variant="body" style={{ color: t.text }}>
            This is general education, not medical advice. Your physiotherapist knows your case —
            when their guidance differs from anything here, follow theirs.
          </AppText>
        </Card>

        <View style={{ marginTop: Spacing.four, gap: Spacing.one }}>
          <AppText variant="caption" tone="tertiary" style={{ textAlign: 'center' }}>
            Recovering from something new?
          </AppText>
          <Button title="Reset plan & progress" variant="ghost" onPress={confirmReset} />
        </View>
      </View>
    </Screen>
  );
}
