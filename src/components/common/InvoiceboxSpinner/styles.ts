import styled, { keyframes } from 'styled-components';
import { BOUNCE_PERIOD_MS, BOUNCE_STAGGER_MS } from '../LogoLoader/constants';

const bounce = keyframes`
    0%, 44%, 100% { transform: translateY(0); }
    22% { transform: translateY(-15px); }
`;

export const Wrapper = styled.div<{ $width: string }>`
    width: ${({ $width }) => $width};

    @media (prefers-reduced-motion: no-preference) {
        circle {
            animation: ${bounce} ${BOUNCE_PERIOD_MS}ms ease-in-out infinite;
        }
        circle:nth-child(2) {
            animation-delay: ${BOUNCE_STAGGER_MS}ms;
        }
        circle:nth-child(3) {
            animation-delay: ${BOUNCE_STAGGER_MS * 2}ms;
        }
    }
`;
