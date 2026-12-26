export const BOUNCE_PERIOD_MS = 1050;
export const BOUNCE_STAGGER_MS = 150;

/** Сборка точек в логотип; галочка рисуется следом */
export const GATHER_MS = 440;
export const CHECK_DELAY_MS = 620;
export const SUCCESS_MS = 1100;

/**
 * Метка точки в статической копии загрузчика (`index.html` приложения): по ней первый загрузчик React продолжает
 * прыжки с того же места, а не начинает заново
 */
export const STATIC_DOT_SELECTOR = '[data-logo-loader-dot]';
