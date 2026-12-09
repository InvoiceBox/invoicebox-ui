/**
 * @jest-environment jsdom
 */
import React, { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { Select } from '.';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const fieldRect: DOMRect = {
    x: 20,
    y: 30,
    width: 200,
    height: 40,
    top: 30,
    left: 20,
    right: 220,
    bottom: 70,
    toJSON: () => ({}),
};
let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(fieldRect);
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
    jest.restoreAllMocks();
});

test('размещает текстовую шапку и варианты в прокручиваемой панели', () => {
    const header = 'Описание доступных ролей. '.repeat(60);
    const onChange = jest.fn();

    act(() => {
        root.render(
            <Select
                value={null}
                onChange={onChange}
                options={[{ label: 'Администратор', value: 'admin' }]}
                dropdownHeader={header}
            />,
        );
    });
    const input = container.querySelector<HTMLInputElement>('[role="combobox"]');
    if (!input) throw new Error('Поле выбора не отрисовано');
    act(() => input.click());
    expect(input.getAttribute('aria-expanded')).toBe('true');

    const panel = document.querySelector('[data-invoicebox-dropdown] > div');
    const option = panel?.querySelector<HTMLElement>('[role="option"]');
    if (!panel || !option) throw new Error('Вариант выбора не отрисован');

    expect(panel.textContent).toContain(header);
    expect(getComputedStyle(panel).display).toBe('block');
    expect(getComputedStyle(panel).overflowY).toBe('auto');
    act(() => option.click());
    expect(onChange).toHaveBeenCalledWith('admin');
});

test('сохраняет прокрутку списка при появлении и исчезновении шапки', () => {
    const options = Array.from({ length: 20 }, (_, value) => ({ label: `Роль ${value}`, value }));
    const onChange = jest.fn();
    const render = (header?: string) =>
        act(() => {
            root.render(
                <Select value={null} onChange={onChange} options={options} dropdownHeader={header} />,
            );
        });
    const getScrollbar = () => document.querySelector('[role="listbox"]')?.parentElement;

    render();
    const input = container.querySelector<HTMLInputElement>('[role="combobox"]');
    const scrollbar = getScrollbar();
    if (!input || !scrollbar) throw new Error('Селект не отрисован');
    act(() => input.click());
    scrollbar.scrollTop = 160;

    const header = 'Доступные роли';
    render(header);
    expect(scrollbar.parentElement?.textContent).toContain(header);
    expect(getScrollbar()).toBe(scrollbar);
    expect(scrollbar.scrollTop).toBe(160);
    expect(input.getAttribute('aria-expanded')).toBe('true');

    render();
    expect(getScrollbar()).toBe(scrollbar);
    expect(scrollbar.scrollTop).toBe(160);
});

test('закрывает список при прокрутке поля за границу и блокирует выбор до возвращения поля', () => {
    const originalObserver = Object.getOwnPropertyDescriptor(window, 'IntersectionObserver');
    const observer = {
        observe: jest.fn(),
        disconnect: jest.fn(),
        takeRecords: () => [],
    } as unknown as IntersectionObserver;
    let reportIntersection!: IntersectionObserverCallback;
    Object.defineProperty(window, 'IntersectionObserver', {
        configurable: true,
        value: jest.fn((callback: IntersectionObserverCallback) => {
            reportIntersection = callback;
            return observer;
        }),
    });
    const setIntersection = (intersectionRect: DOMRect) =>
        act(() => reportIntersection([{ intersectionRect } as IntersectionObserverEntry], observer));
    const onChange = jest.fn();

    try {
        act(() => {
            root.render(
                <Select value={null} onChange={onChange} options={[{ label: 'Роль', value: 'role' }]} />,
            );
        });
        const input = container.querySelector<HTMLInputElement>('[role="combobox"]');
        const option = document.querySelector<HTMLElement>('[role="option"]');
        if (!input || !option) throw new Error('Селект не отрисован');
        option.scrollIntoView = jest.fn();
        const press = (key: string) =>
            act(() => {
                input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
            });
        act(() => input.focus());
        press('ArrowDown');
        press('ArrowDown');
        expect(input.getAttribute('aria-expanded')).toBe('true');
        expect(input.getAttribute('aria-activedescendant')).toBe(option.id);

        setIntersection({ ...fieldRect, height: 0, bottom: fieldRect.top });
        expect(input.getAttribute('aria-expanded')).toBe('false');
        expect(input.hasAttribute('aria-activedescendant')).toBe(false);
        expect(document.activeElement).toBe(input);
        press('ArrowDown');
        press('Enter');
        expect(input.getAttribute('aria-expanded')).toBe('false');
        expect(onChange).not.toHaveBeenCalled();

        setIntersection(fieldRect);
        expect(input.getAttribute('aria-expanded')).toBe('false');
        press('ArrowDown');
        press('ArrowDown');
        press('Enter');
        expect(onChange).toHaveBeenCalledWith('role');
    } finally {
        if (originalObserver) Object.defineProperty(window, 'IntersectionObserver', originalObserver);
        else Reflect.deleteProperty(window, 'IntersectionObserver');
    }
});
