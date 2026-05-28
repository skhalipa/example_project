import {useLocalStorage} from "usehooks-ts";

export interface ThemeConfiguration {
  navMode: 'side'|'top',
  navSideMode: 'collapsed'|'expanded',
  themeMode: 'light'|'dark',
  textDirection: 'ltr'|'rtl',
  elementSize: 'small'|'middle'|'large',
}

const initialThemeConfiguration: ThemeConfiguration = {
  navMode: 'side',
  navSideMode: 'expanded',
  themeMode: 'light',
  textDirection: 'ltr',
  elementSize: 'middle'
}

export default function useThemeConfig() {
  const [themeConfig, setThemeConfig, resetThemeConfig] = useLocalStorage('themeConfig', initialThemeConfiguration);

  return {
    themeConfig,
    setThemeConfig,
    resetThemeConfig
  };
}