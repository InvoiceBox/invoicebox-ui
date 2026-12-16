/** @jest-environment jsdom */
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { DateInput } from '.';

const environment = globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean };

function Field({ initialDate }: { initialDate?: Date }) {
    const [value, setValue] = useState(initialDate ?? null);
    return <DateInput label="Дата рождения" value={value} onChange={setValue} useModernStyles />;
}

let container: HTMLDivElement;
let root: ReturnType<typeof createRoot>;

beforeEach(() => {
    environment.IS_REACT_ACT_ENVIRONMENT = true;
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: jest.fn().mockReturnValue({
            matches: false,
            addListener: jest.fn(),
            removeListener: jest.fn(),
            addEventListener: jest.fn(),
            removeEventListener: jest.fn(),
        }),
    });
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
    delete environment.IS_REACT_ACT_ENVIRONMENT;
});

const getInput = () => {
    const input = container.querySelector('input');
    if (!input) throw new Error('Дата рождения не отрисовалась');
    return input;
};

const getNavigation = () => document.querySelector<HTMLButtonElement>('.react-calendar__navigation__label');
const getActiveDay = () =>
    document.querySelector('.react-calendar__month-view .react-calendar__tile--active');
const selectTile = (selector: string, label: RegExp) => {
    const button = Array.from(document.querySelectorAll<HTMLButtonElement>(selector)).find((candidate) =>
        label.test(candidate.textContent ?? ''),
    );
    expect(button).toBeDefined();
    act(() => button?.click());
};

test('открывает календарь на введённом дне до потери фокуса и после повторного открытия', () => {
    act(() => root.render(<Field />));
    const input = getInput();
    act(() => {
        input.focus();
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
        setter?.call(input, '07.06.1993');
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });
    act(() => input.click());
    expect(getNavigation()?.textContent).toContain('июнь 1993');
    expect(getActiveDay()?.textContent).toBe('7');

    act(() => document.querySelector<HTMLButtonElement>('.react-calendar__navigation__next-button')?.click());
    expect(getNavigation()?.textContent).toContain('июль 1993');
    act(() => input.blur());
    act(() => input.click());
    expect(getNavigation()?.textContent).toContain('июнь 1993');
    expect(getActiveDay()?.textContent).toBe('7');
});

test('из заголовка сразу показывает годы, затем даёт выбрать месяц и день', () => {
    act(() => root.render(<Field initialDate={new Date(2026, 9, 1)} />));
    const input = getInput();
    act(() => input.click());
    act(() => getNavigation()?.click());
    selectTile('.react-calendar__decade-view .react-calendar__tile', /2025/);
    selectTile('.react-calendar__year-view .react-calendar__tile', /июн/);
    selectTile('.react-calendar__month-view .react-calendar__tile', /^7$/);
    expect(input.value).toBe('07.06.2025');
});
