import styled, { css, keyframes } from 'styled-components';
import { BOUNCE_PERIOD_MS, CHECK_DELAY_MS, GATHER_MS } from './constants';

const appear = keyframes`
    from { opacity: 0; }
    to { opacity: 1; }
`;

const bounce = keyframes`
    0%, 44%, 100% { transform: translateY(0); }
    22% { transform: translateY(-85px); }
`;

const settle = keyframes`
    from { transform: translateY(var(--from)); }
    to { transform: translateY(0); }
`;

const hop = keyframes`
    0%, 100% { transform: none; }
    40% { transform: translateY(-70px); }
    75% { transform: scale(1.03, 0.95); }
`;

const spring = 'cubic-bezier(0.3, 1.35, 0.5, 1)';

export const Svg = styled.svg<{ $appearDelay: number }>`
    display: block;
    flex: none;
    overflow: visible;
    ${({ $appearDelay }) =>
        $appearDelay > 0 &&
        css`
            animation: ${appear} 0.2s ease-out ${$appearDelay}ms both;
        `}

    .face,
    .shape {
        transform-box: fill-box;
        transform-origin: center;
    }

    .check {
        stroke-dasharray: 1 1;
        stroke-dashoffset: 1;
        opacity: 0;
    }

    &[data-state='loading'] {
        .left {
            transform: translate(84px, 50px) scale(0.42);
        }
        .right {
            transform: translate(-47.5px, 62px) scale(0.32);
        }
        .smile {
            transform: scale(0.45, 0.7);
            opacity: 0;
        }
    }

    &:not([data-state='loading']) {
        .middle {
            transform: translate(-44px, 88px) scale(2, 0.7);
            opacity: 0;
        }
        .core {
            transform: scale(0);
        }
    }

    &[data-state='success'] {
        .smile {
            transform: scale(1.12, 1.22);
        }
        .check {
            stroke-dashoffset: 0;
            opacity: 1;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        .left,
        .right {
            transition: transform ${GATHER_MS}ms ${spring};
        }
        .core {
            transition: transform 260ms ease-out 120ms;
        }
        .middle {
            transition:
                transform 260ms ease-out,
                opacity 60ms linear 200ms;
        }
        .smile {
            transition:
                transform 340ms ${spring} 190ms,
                opacity 120ms linear 190ms;
        }

        &[data-state='loading'] .bounce {
            animation: ${bounce} ${BOUNCE_PERIOD_MS}ms ease-in-out infinite;
        }

        &[data-animated]:not([data-state='loading']) .bounce {
            animation: ${settle} 260ms ease-out both;
        }

        &[data-animated][data-state='success'] {
            .check {
                transition:
                    stroke-dashoffset 260ms ease-out ${CHECK_DELAY_MS + 80}ms,
                    opacity 1ms linear ${CHECK_DELAY_MS + 80}ms;
            }
            .face {
                animation: ${hop} 420ms ease-out ${CHECK_DELAY_MS}ms;
            }
        }
    }
`;
