import { darkPalette, rtkDarkPalette } from './palette/dark';
import { lightPalette, rtkLightPalette } from './palette/mapped';

export { default as colorPrimitives } from './palette/primitives';
export { brandAlias, default as colorAlias } from './palette/alias';
export type { TBrand, TBrandAlias } from './palette/alias';
export { lightPalette, rtkLightPalette, createMapped } from './palette/mapped';
export { darkPalette, rtkDarkPalette, createDark } from './palette/dark';
export type { TColorPalette } from './types';

/** Палитры брендов: `brandPalette[brand][mode]`. Бренд выбирает приложение — по домену или ссылке */
export const brandPalette = {
    invoicebox: { light: lightPalette, dark: darkPalette },
    rtk: { light: rtkLightPalette, dark: rtkDarkPalette },
} as const;
export { ThemeModeProvider, useThemeMode, getThemeModeInitScript } from './mode';
export type { TThemeMode } from './mode';
export { ThemeSwitcher } from './ThemeSwitcher';
export type { TThemeSwitcherLabels } from './ThemeSwitcher';
