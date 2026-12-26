import { BOUNCE_PERIOD_MS, STATIC_DOT_SELECTOR } from './constants';

let origin: number | undefined;

const getOrigin = () => {
    if (origin === undefined) {
        const staticDot = document.querySelector(STATIC_DOT_SELECTOR);
        const startTime = staticDot?.getAnimations?.()[0]?.startTime;
        origin = typeof startTime === 'number' ? startTime : 0;
    }
    return origin;
};

/**
 * Сколько мс назад «начались» прыжки. Все загрузчики страницы идут в одной фазе: когда один сменяет другой,
 * точки не вздрагивают
 */
export const getBounceOffset = () => {
    if (typeof document === 'undefined' || typeof performance === 'undefined') return 0;
    const elapsed = performance.now() - getOrigin();
    return Math.round(((elapsed % BOUNCE_PERIOD_MS) + BOUNCE_PERIOD_MS) % BOUNCE_PERIOD_MS);
};

/** Высота точки в эту секунду: сборка начинается с неё, а не с исходного места */
export const getVerticalShift = (element: Element | null) => {
    if (!element) return 0;
    const [, values] = /^matrix\((.+)\)$/.exec(window.getComputedStyle(element).transform) ?? [];
    return Number(values?.split(',')[5]) || 0;
};
