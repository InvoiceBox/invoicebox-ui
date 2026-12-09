/**
 * @jest-environment jsdom
 */
import React, { act, ReactNode } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { Dropdown } from '.';
import { Scrollbar } from '../Scrollbar';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const rect = (top: number, height: number): DOMRect => ({
    x: 20,
    y: top,
    top,
    left: 20,
    width: 420,
    height,
    right: 440,
    bottom: top + height,
    toJSON: () => ({}),
});

const fieldHeight = 56;
const gap = -1;
let field: HTMLDivElement;
let root: Root;
let fieldTop: number;
let panelHeight: number;

beforeEach(() => {
    field = document.createElement('div');
    document.body.appendChild(field);
    root = createRoot(field);
    fieldTop = window.innerHeight - 240;
    panelHeight = 100;
    jest.spyOn(field, 'getBoundingClientRect').mockImplementation(() => rect(fieldTop, fieldHeight));
});

afterEach(() => {
    act(() => root.unmount());
    field.remove();
    jest.restoreAllMocks();
});

const setPanel = (panel: HTMLDivElement | null) => {
    if (panel) jest.spyOn(panel, 'getBoundingClientRect').mockImplementation(() => rect(0, panelHeight));
};

const render = (children: ReactNode, isOpen = true) => {
    act(() => {
        root.render(
            <Dropdown ref={setPanel} isOpen={isOpen} isAutoPosition positionVertical={gap} width="100%">
                {children}
            </Dropdown>,
        );
    });
    const portal = document.querySelector<HTMLDivElement>('[data-invoicebox-dropdown]');
    const panel = portal?.firstElementChild;
    if (!portal || !(panel instanceof HTMLDivElement)) throw new Error('Портал списка не отрисован');
    return { portal, panel };
};

test('перепривязывает открытый список при загрузке опций и сдвиге поля без изменения его размера', () => {
    const { portal, panel } = render('Загружаем роли…');
    expect(portal.style.top).toBe(`${fieldTop}px`);
    expect(panel.style.top).toBe('55px');

    panelHeight = 294;
    render('Список ролей');
    expect(panel.style.top).toBe('');
    expect(panel.style.bottom).toBe('55px');

    fieldTop -= 120;
    render('Список ролей');
    expect(portal.style.top).toBe(`${fieldTop}px`);
    expect(panel.style.bottom).toBe('');
    expect(panel.style.top).toBe('55px');
});

test('скрывает открытый список, пока поле целиком за пределами окна', () => {
    fieldTop = window.innerHeight - 110;
    const visibleFieldTop = fieldTop;
    const { panel } = render('Список ролей');
    expect(panel.style.bottom).toBe('55px');
    expect(getComputedStyle(panel).visibility).toBe('visible');

    fieldTop = -fieldHeight;
    act(() => {
        window.dispatchEvent(new Event('scroll'));
    });
    expect(getComputedStyle(panel).visibility).toBe('hidden');
    expect(getComputedStyle(panel).pointerEvents).toBe('none');

    fieldTop = visibleFieldTop;
    act(() => {
        window.dispatchEvent(new Event('scroll'));
    });
    expect(getComputedStyle(panel).visibility).toBe('visible');
    expect(getComputedStyle(panel).pointerEvents).toBe('auto');
});

test('скрывает список, когда поле обрезано областью прокрутки внутри окна', () => {
    let reportIntersection: IntersectionObserverCallback = () => undefined;
    const observer: IntersectionObserver = {
        root: null,
        rootMargin: '0px',
        thresholds: [Number.EPSILON],
        observe: jest.fn(),
        disconnect: jest.fn(),
        unobserve: jest.fn(),
        takeRecords: jest.fn(() => []),
    };
    const originalObserver = Object.getOwnPropertyDescriptor(window, 'IntersectionObserver');
    Object.defineProperty(window, 'IntersectionObserver', {
        configurable: true,
        value: jest.fn((callback: IntersectionObserverCallback) => {
            reportIntersection = callback;
            return observer;
        }),
    });

    const scroller = document.createElement('div');
    scroller.style.overflow = 'auto';
    document.body.appendChild(scroller);
    scroller.appendChild(field);
    const scrollerTop = 100;
    const scrollFieldTo = (top: number) => {
        fieldTop = top;
        const visibleHeight = Math.max(0, Math.min(fieldHeight, fieldTop + fieldHeight - scrollerTop));
        act(() => {
            scroller.dispatchEvent(new Event('scroll'));
            reportIntersection(
                [{ intersectionRect: rect(scrollerTop, visibleHeight) } as IntersectionObserverEntry],
                observer,
            );
        });
    };

    try {
        fieldTop = 120;
        const { panel } = render('Список ролей');

        scrollFieldTo(scrollerTop - fieldHeight + 1);
        expect(getComputedStyle(panel).visibility).toBe('visible');

        scrollFieldTo(scrollerTop - fieldHeight);
        expect(getComputedStyle(panel).visibility).toBe('hidden');
        expect(getComputedStyle(panel).pointerEvents).toBe('none');

        scrollFieldTo(120);
        expect(getComputedStyle(panel).visibility).toBe('visible');
        expect(getComputedStyle(panel).pointerEvents).toBe('auto');
        expect(observer.observe).toHaveBeenCalledWith(field);

        render('Список ролей', false);
        expect(observer.disconnect).toHaveBeenCalledTimes(1);
    } finally {
        scroller.remove();
        if (originalObserver) Object.defineProperty(window, 'IntersectionObserver', originalObserver);
        else Reflect.deleteProperty(window, 'IntersectionObserver');
    }
});

test('отслеживает сдвиг поля без рендера Dropdown и прекращает измерения при закрытии', () => {
    jest.useFakeTimers();
    try {
        const { portal } = render('Список ролей');

        fieldTop -= 120;
        act(() => jest.advanceTimersByTime(17));
        expect(portal.style.top).toBe(`${fieldTop}px`);

        render('Список ролей', false);
        const measureField = jest.mocked(field.getBoundingClientRect);
        measureField.mockClear();
        act(() => jest.advanceTimersByTime(32));
        expect(measureField).not.toHaveBeenCalled();
    } finally {
        jest.useRealTimers();
    }
});

test('ограничивает высоту списка по окну и пересчитывает её при изменении окна', () => {
    const viewportHeight = jest.replaceProperty(window, 'innerHeight', 240);
    panelHeight = 294;
    fieldTop = 100;
    const { panel } = render('Список ролей');

    expect(panel.style.maxHeight).toBe('240px');
    expect(panel.style.bottom).toBe('-84px');
    expect(getComputedStyle(panel).overflowY).toBe('auto');

    viewportHeight.replaceValue(180);
    act(() => {
        window.dispatchEvent(new Event('resize'));
    });
    expect(panel.style.maxHeight).toBe('180px');
    expect(panel.style.bottom).toBe('-24px');
});

test.each([
    { type: 'элементом', header: <div style={{ height: 250 }}>Шапка списка</div> },
    { type: 'текстом', header: 'Описание доступных ролей. '.repeat(60) },
])('прокручивает панель целиком с шапкой, заданной $type', ({ header }) => {
    jest.replaceProperty(window, 'innerHeight', 240);
    fieldTop = 100;
    const options = <Scrollbar maxHeight={294}>Список ролей</Scrollbar>;

    const { panel } = render(options);
    expect(getComputedStyle(panel).display).toBe('flex');

    panelHeight = 350;
    render(
        <>
            {header}
            {options}
        </>,
    );

    expect(panel.style.maxHeight).toBe('240px');
    expect(getComputedStyle(panel).overflowY).toBe('auto');
    expect(getComputedStyle(panel).display).toBe('block');
    expect(getComputedStyle(panel.lastElementChild as Element).maxHeight).toBe('294px');
});
