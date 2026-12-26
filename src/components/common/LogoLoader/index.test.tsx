/**
 * @jest-environment jsdom
 */
import React, { act } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { LogoLoader, TProps } from '.';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
(globalThis as any).IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
    container = document.body.appendChild(document.createElement('div'));
    root = createRoot(container);
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
});

const render = (props: TProps = {}) => {
    act(() => root.render(<LogoLoader {...props} />));
    return container.querySelector('svg') as SVGSVGElement;
};

describe('LogoLoader', () => {
    it('ждёт точками и называет себя скринридеру', () => {
        const svg = render({ label: 'Загрузка' });
        expect(svg.dataset.state).toBe('loading');
        expect(svg.getAttribute('role')).toBe('status');
        expect(svg.getAttribute('aria-label')).toBe('Загрузка');
    });

    it('без подписи скрыт от скринридера', () => {
        const svg = render();
        expect(svg.getAttribute('aria-hidden')).toBe('true');
        expect(svg.hasAttribute('role')).toBe(false);
    });

    it('смонтированный оплаченным стоит без движения, при смене состояния собирается', () => {
        expect(render({ state: 'success' }).hasAttribute('data-animated')).toBe(false);

        act(() => root.unmount());
        root = createRoot(container);
        render();
        const svg = render({ state: 'success' });
        expect(svg.dataset.state).toBe('success');
        expect(svg.hasAttribute('data-animated')).toBe(true);
    });

    it('сборка начинается с той высоты, где точка была в прыжке', () => {
        const spy = jest
            .spyOn(window, 'getComputedStyle')
            .mockReturnValue({ transform: 'matrix(1, 0, 0, 1, 0, -42.5)' } as CSSStyleDeclaration);
        render();
        const svg = render({ state: 'logo' });
        spy.mockRestore();
        expect((svg.querySelector('.bounce') as SVGGElement).style.getPropertyValue('--from')).toBe(
            '-42.5px',
        );
    });
});
