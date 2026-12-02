import { brandAlias } from '../theme/palette/alias';
import { TAbstractPalette } from './types';

export const defaultAbstractPalette: TAbstractPalette = {
    primary: '#353F47',
    secondary: '#FAD247',
    base: '#FFFFFF',
    error: '#EB5757',
    neutralLight: '#F9F9F9',
    neutralUsual: '#f1f2f6',
    neutralHeavy: '#ececf0',
    neutralMassive: '#dee0e7',
    neutralFoggy: '#ccc',
    neutralBrutal: '#999',
};

/** Палитра бренда для компонентов либы: `secondary` красит выбор — чекбоксы, переключатели, календарь */
export const rtkAbstractPalette: TAbstractPalette = {
    ...defaultAbstractPalette,
    secondary: brandAlias.rtk.accent.default,
};

export const brandAbstractPalette = {
    invoicebox: defaultAbstractPalette,
    rtk: rtkAbstractPalette,
} as const;
