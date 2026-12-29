import { createThemesFor, type SurfaceColorName } from '@atb-as/theme';
import { useDarkmodeCookie } from '@atb/modules/cookies';
import { currentOrg } from '@atb/modules/org-data';
import { useEffect } from 'react';
import {
  useDevOrgTheme,
  useDevOrgThemeStyles,
  useThemeOrgData,
} from './dev-org-theme';
import { getThemeVariant } from './theme-variant';

export type {
  TransportColors,
  ContrastColor,
  TextColorType,
} from '@atb-as/theme';

export type Statuses = Extract<
  SurfaceColorName,
  'valid' | 'info' | 'warning' | 'error'
>;

export const theme = createThemesFor(getThemeVariant(currentOrg));

export function useTheme() {
  const [isDarkMode, toggleDarkmode] = useDarkMode();
  return {
    ...(useDevOrgTheme() ?? theme)[isDarkMode ? 'dark' : 'light'],
    isDarkMode,
    toggleDarkmode,
  };
}

export function useDarkMode(): [boolean, (value: boolean) => void] {
  const [enabledState, setEnabledState] = useDarkmodeCookie();
  const forceTheme = useThemeOrgData().featureConfig.forceTheme;
  if (forceTheme) {
    return [forceTheme == 'dark', () => {}];
  }
  // If enabledState is defined use it, otherwise fallback to prefersDarkMode.
  // This allows user to override OS level setting on our website.
  const enabled = enabledState ?? false;
  // Return enabled state and setter
  return [enabled, setEnabledState];
}

export function useHtmlDarkMode() {
  const [isDarkMode] = useDarkMode();
  useDevOrgThemeStyles();

  useEffect(
    function () {
      if (typeof window === 'undefined') return;

      const theme = isDarkMode ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', theme);
    },
    [isDarkMode],
  );
}
