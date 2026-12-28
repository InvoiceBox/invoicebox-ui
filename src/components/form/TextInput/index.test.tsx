/**
 * @jest-environment jsdom
 */
import React, { act, ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { Autocomplete } from '../Autocomplete';
import { TextInput } from '.';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

// Кабинет передаёт элемент вместо строки: класс открывает название в записях Вебвизора
const elementLabel = (<span className="ym-show-content">Название</span>) as unknown as string;
const noop = () => undefined;

const getAriaLabel = (element: ReactElement) => {
    const container = document.createElement('div');
    const root = createRoot(container);
    act(() => root.render(element));
    const label = container.querySelector('input')?.getAttribute('aria-label');
    act(() => root.unmount());

    return label;
};

beforeAll(() => {
    window.matchMedia = jest.fn().mockReturnValue({
        matches: false,
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        addListener: jest.fn(),
        removeListener: jest.fn(),
    });
});

describe('имя пустого поля для чтения с экрана', () => {
    it.each([
        ['строка', 'Название'],
        ['элемент', elementLabel],
    ])('%s в label', (_, label) => {
        expect(getAriaLabel(<TextInput label={label} value="" onChange={noop} useModernStyles />)).toBe(
            'Название',
        );
        expect(
            getAriaLabel(
                <Autocomplete label={label} value="" onChange={noop} options={[]} useModernStyles />,
            ),
        ).toBe('Название');
    });
});
