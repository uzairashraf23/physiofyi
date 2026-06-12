import { useSyncExternalStore } from 'react';
import { Appearance } from 'react-native';

/**
 * To support static rendering on web, the server snapshot is always 'light'
 * and the real scheme is read after hydration.
 */
export function useColorScheme() {
  return useSyncExternalStore(
    (onChange) => {
      const sub = Appearance.addChangeListener(onChange);
      return () => sub.remove();
    },
    () => Appearance.getColorScheme() ?? 'light',
    () => 'light' as const
  );
}
