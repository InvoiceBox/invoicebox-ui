import { isValidElement, ReactNode } from 'react';

/**
 * Текст названия поля для `aria-label`. Название бывает элементом (обёртка с классом), а в атрибуте элемент
 * превратился бы в «[object Object]». Текста внутри нет — `undefined`: пустое имя хуже отсутствующего
 */
export const getLabelText = (label: ReactNode): string | undefined => collectText(label).trim() || undefined;

const collectText = (node: ReactNode): string => {
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(collectText).join('');
    if (isValidElement<{ children?: ReactNode }>(node)) return collectText(node.props.children);

    return '';
};
