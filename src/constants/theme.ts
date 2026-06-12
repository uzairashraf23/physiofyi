/**
 * Physiofyi design system — premium palette with strong light/dark contrast.
 * Light mode: warm porcelain surfaces with deep teal + gold accents.
 * Dark mode: rich near-black green with brightened accents.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    background: '#F6F5F0',
    surface: '#FFFFFF',
    surfaceRaised: '#FFFFFF',
    surfaceMuted: '#ECEAE2',
    border: '#E3E1D8',
    text: '#19211E',
    textSecondary: '#5B655F',
    textTertiary: '#8A938D',
    primary: '#0E7A6A',
    primarySoft: '#DCEEE9',
    onPrimary: '#FFFFFF',
    accent: '#D99836',
    accentSoft: '#F6E9D2',
    danger: '#C2483D',
    dangerSoft: '#F6E0DD',
    success: '#2E8B57',
    streak: '#E2702E',
    streakSoft: '#F9E6D8',
    xp: '#7C5CC4',
    xpSoft: '#EAE3F7',
    chartGrid: '#E7E5DC',
    tabBar: '#FFFFFF',
    tabInactive: '#9AA39D',
  },
  dark: {
    background: '#0B100E',
    surface: '#151C19',
    surfaceRaised: '#1B2420',
    surfaceMuted: '#1F2925',
    border: '#27322D',
    text: '#EDF3EF',
    textSecondary: '#A4B0A9',
    textTertiary: '#74807A',
    primary: '#34C2A5',
    primarySoft: '#143630',
    onPrimary: '#06241E',
    accent: '#F0B95C',
    accentSoft: '#332817',
    danger: '#E5756A',
    dangerSoft: '#3A1F1C',
    success: '#5BBF8A',
    streak: '#F08A4B',
    streakSoft: '#36231A',
    xp: '#A98EE8',
    xpSoft: '#272038',
    chartGrid: '#222C27',
    tabBar: '#101613',
    tabInactive: '#5E6A64',
  },
} as const;

export type ThemeColors = { [K in keyof typeof Colors.light]: string };
export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const Radius = {
  sm: 10,
  md: 16,
  lg: 22,
  xl: 28,
  pill: 999,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
