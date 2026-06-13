import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { ActivityIndicator, Pressable, TextInput, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Screen } from '@/components/ui/screen';
import { Radius, Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { useAuth, type OAuthProvider } from '@/lib/auth';

const PROVIDERS: { id: OAuthProvider; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'google', label: 'Continue with Google', icon: 'logo-google' },
  { id: 'apple', label: 'Continue with Apple', icon: 'logo-apple' },
  { id: 'facebook', label: 'Continue with Facebook', icon: 'logo-facebook' },
];

function SsoButton({
  label,
  icon,
  busy,
  disabled,
  onPress,
}: {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  busy: boolean;
  disabled: boolean;
  onPress: () => void;
}) {
  const t = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: Spacing.two,
        backgroundColor: t.surface,
        borderWidth: 1.5,
        borderColor: t.border,
        borderRadius: Radius.pill,
        paddingVertical: 15,
        opacity: disabled ? 0.5 : 1,
      }}>
      {busy ? (
        <ActivityIndicator color={t.text} />
      ) : (
        <>
          <Ionicons name={icon} size={20} color={t.text} />
          <AppText variant="bodyBold">{label}</AppText>
        </>
      )}
    </Pressable>
  );
}

export default function Login() {
  const t = useTheme();
  const { configured, signInWithProvider, signInWithEmail, signUpWithEmail, continueAsGuest } =
    useAuth();

  const [pending, setPending] = useState<OAuthProvider | 'email' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [showEmail, setShowEmail] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleProvider = async (provider: OAuthProvider) => {
    setError(null);
    setNotice(null);
    setPending(provider);
    const { error } = await signInWithProvider(provider);
    setPending(null);
    if (error && error !== 'cancelled') setError(error);
  };

  const handleEmail = async () => {
    setError(null);
    setNotice(null);
    if (!email.trim() || password.length < 6) {
      setError('Enter an email and a password of at least 6 characters.');
      return;
    }
    setPending('email');
    const result =
      mode === 'signin'
        ? await signInWithEmail(email.trim(), password)
        : await signUpWithEmail(email.trim(), password);
    setPending(null);
    if (result.error) {
      setError(result.error);
      return;
    }
    if (mode === 'signup' && 'needsConfirmation' in result && result.needsConfirmation) {
      setNotice('Check your inbox to confirm your email, then sign in.');
      setMode('signin');
    }
    // On success the auth listener flips the gate automatically.
  };

  return (
    <Screen>
      <View style={{ flex: 1, justifyContent: 'center', gap: Spacing.three, paddingVertical: Spacing.five }}>
        <View style={{ alignItems: 'center', gap: Spacing.one, marginBottom: Spacing.two }}>
          <AppText style={{ fontSize: 52 }}>🌿</AppText>
          <AppText variant="display">PhysioFyi</AppText>
          <AppText variant="body" tone="secondary" style={{ textAlign: 'center' }}>
            Sign in to save your recovery and pick up on any device.
          </AppText>
        </View>

        {!configured && (
          <Card style={{ backgroundColor: t.accentSoft, borderColor: t.accent, gap: Spacing.one }}>
            <AppText variant="bodyBold">⚙️ Sign-in not configured yet</AppText>
            <AppText variant="caption" tone="secondary">
              Add your Supabase keys (see docs/auth-setup.md) to enable accounts. You can still
              explore the app as a guest.
            </AppText>
          </Card>
        )}

        <View style={{ gap: Spacing.two }}>
          {PROVIDERS.map((p) => (
            <SsoButton
              key={p.id}
              label={p.label}
              icon={p.icon}
              busy={pending === p.id}
              disabled={!configured || pending !== null}
              onPress={() => handleProvider(p.id)}
            />
          ))}
        </View>

        {/* Divider */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: Spacing.two }}>
          <View style={{ flex: 1, height: 1, backgroundColor: t.border }} />
          <AppText variant="caption" tone="tertiary">
            or
          </AppText>
          <View style={{ flex: 1, height: 1, backgroundColor: t.border }} />
        </View>

        {!showEmail ? (
          <Button
            title="Use email instead"
            variant="secondary"
            onPress={() => {
              Haptics.selectionAsync().catch(() => {});
              setShowEmail(true);
            }}
          />
        ) : (
          <View style={{ gap: Spacing.two }}>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor={t.textTertiary}
              autoCapitalize="none"
              keyboardType="email-address"
              autoComplete="email"
              editable={configured}
              style={{
                backgroundColor: t.surface,
                borderWidth: 1,
                borderColor: t.border,
                borderRadius: Radius.md,
                padding: Spacing.three,
                fontSize: 16,
                color: t.text,
              }}
            />
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Password"
              placeholderTextColor={t.textTertiary}
              secureTextEntry
              editable={configured}
              style={{
                backgroundColor: t.surface,
                borderWidth: 1,
                borderColor: t.border,
                borderRadius: Radius.md,
                padding: Spacing.three,
                fontSize: 16,
                color: t.text,
              }}
            />
            <Button
              title={
                pending === 'email'
                  ? 'Please wait…'
                  : mode === 'signin'
                    ? 'Sign in'
                    : 'Create account'
              }
              disabled={!configured || pending !== null}
              onPress={handleEmail}
            />
            <Pressable
              onPress={() => {
                setMode((m) => (m === 'signin' ? 'signup' : 'signin'));
                setError(null);
              }}
              style={{ alignSelf: 'center', paddingVertical: Spacing.one }}>
              <AppText variant="caption" tone="brand">
                {mode === 'signin'
                  ? 'New here? Create an account'
                  : 'Already have an account? Sign in'}
              </AppText>
            </Pressable>
          </View>
        )}

        {error && (
          <AppText variant="caption" style={{ color: t.danger, textAlign: 'center' }}>
            {error}
          </AppText>
        )}
        {notice && (
          <AppText variant="caption" style={{ color: t.success, textAlign: 'center' }}>
            {notice}
          </AppText>
        )}

        <Pressable
          onPress={() => {
            Haptics.selectionAsync().catch(() => {});
            continueAsGuest();
          }}
          style={{ alignSelf: 'center', paddingVertical: Spacing.two, marginTop: Spacing.two }}>
          <AppText variant="bodyBold" tone="tertiary">
            Continue as guest
          </AppText>
        </Pressable>
      </View>
    </Screen>
  );
}
