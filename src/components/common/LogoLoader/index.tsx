import React, { CSSProperties, FC, useLayoutEffect, useRef, useState } from 'react';
import { getBounceOffset, getVerticalShift } from './bounce';
import { BOUNCE_STAGGER_MS } from './constants';
import * as S from './styles';

export type TLogoLoaderState = 'loading' | 'logo' | 'success';

export type TProps = {
    /** Сторона квадрата в px: 120 — весь экран, 72 — окно, 48 — блок. В кнопке — `InvoiceboxSpinner` */
    size?: number;
    /** `loading` — прыгают точки, `logo` — собрались в логотип, `success` — логотип с галочкой */
    state?: TLogoLoaderState;
    /** Что прочитает скринридер. Без подписи загрузчик от него скрыт */
    label?: string;
    /** Не показывать первые N мс: на быстром ответе загрузчика не видно */
    appearDelay?: number;
    palette?: Partial<{ dark: string; accent: string }>;
};

type TPhase = { state: TLogoLoaderState; isAnimated: boolean; shifts: number[] };

const DOTS = [0, 1, 2];
const SMILE =
    'M78.8 26.1C50.5 46.5 15.3 54.9-16.7 50.8-48.9 47.1-78.3 30.9-97.7 8-104.7-.4-103.7-13-95.3-20.1-88.4-25.9-78.6-26.2-71.4-21.4L-70.6-20.9C-53.6-9.3-33.4-5.4-15.6-8.5 2.5-11.4 17.5-21 27-33.6 40.4-51.4 65.6-54.9 83.4-41.6 101.2-28.2 104.7-2.9 91.4 14.8 88.9 18.1 86 20.9 82.8 23.2Z';

/**
 * Загрузчик Инвойсбокс: три точки ждут, собираются в логотип, а после оплаты в глазу появляется галочка.
 * Смонтированный сразу в `logo` или `success` стоит неподвижно — движение бывает только при смене `state`.
 */
export const LogoLoader: FC<TProps> = ({
    size = 120,
    state = 'loading',
    label,
    appearDelay = 0,
    palette,
}) => {
    const dotRefs = useRef<(SVGGElement | null)[]>([]);
    const [offset] = useState(getBounceOffset);
    const [phase, setPhase] = useState<TPhase>({ state, isAnimated: false, shifts: [0, 0, 0] });

    // Сначала запоминаем, где точки сейчас, и только потом меняем вид — иначе они прыгнут на исходное место
    useLayoutEffect(() => {
        setPhase((prev) =>
            prev.state === state
                ? prev
                : {
                      state,
                      isAnimated: true,
                      shifts: DOTS.map((index) => getVerticalShift(dotRefs.current[index])),
                  },
        );
    }, [state]);

    const dark = palette?.dark ?? '#22232f';
    const accent = palette?.accent ?? '#fcd505';

    const getDotProps = (index: number) => ({
        className: 'bounce',
        ref: (element: SVGGElement | null) => {
            dotRefs.current[index] = element;
        },
        style: {
            '--from': `${phase.shifts[index]}px`,
            animationDelay: phase.state === 'loading' ? `${index * BOUNCE_STAGGER_MS - offset}ms` : undefined,
        } as CSSProperties,
    });

    return (
        <S.Svg
            width={size}
            height={size}
            viewBox="0 0 1000 1000"
            fill="none"
            data-state={phase.state}
            data-animated={phase.isAnimated || undefined}
            $appearDelay={appearDelay}
            {...(label ? { role: 'status', 'aria-label': label } : { 'aria-hidden': true })}
        >
            <g className="face">
                <g transform="translate(-170 -170) scale(1.34)">
                    <g {...getDotProps(0)}>
                        <g className="shape left">
                            <circle cx="254.7" cy="489.5" r="89" stroke={dark} strokeWidth="63.3" />
                            <circle className="shape core" cx="254.7" cy="489.5" r="62" fill={dark} />
                        </g>
                    </g>
                    <g transform="translate(456.2 628)">
                        <path className="shape smile" fill={accent} d={SMILE} />
                    </g>
                    <g {...getDotProps(1)}>
                        <circle className="shape middle" cx="500" cy="540" r="50.5" fill={accent} />
                    </g>
                    <g {...getDotProps(2)}>
                        <g className="shape right">
                            <circle cx="708.5" cy="477.6" r="120" stroke={accent} strokeWidth="75" />
                            <circle className="shape core" cx="708.5" cy="477.6" r="86" fill={accent} />
                            <path
                                className="check"
                                d="M640 482 690 532 782 430"
                                pathLength={1}
                                stroke={dark}
                                strokeWidth="36"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </g>
                    </g>
                </g>
            </g>
        </S.Svg>
    );
};
