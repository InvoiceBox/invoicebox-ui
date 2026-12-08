import React, {
    Children,
    Fragment,
    forwardRef,
    isValidElement,
    ReactNode,
    TransitionEvent,
    useCallback,
    useLayoutEffect,
    useRef,
    useState,
} from 'react';
import { createPortal } from 'react-dom';
import * as S from './styles';
import { DROPDOWN_PORTAL_ATTR } from '../../../hooks/useOutsideClick';
import { useComponentPalette } from '../../../palette';
import { TDropdownPalette } from './palette';
import { Scrollbar } from '../Scrollbar';

type TPosition = {
    isAbove: boolean;
    offset: number;
};

type TFieldRect = Pick<DOMRect, 'top' | 'left' | 'width' | 'height'>;

type TLayout = TPosition &
    TFieldRect & {
        isAnchorInViewport: boolean;
        maxHeight?: number;
    };

const isSameFieldRect = (a: TFieldRect, b: TFieldRect) =>
    a.top === b.top && a.left === b.left && a.width === b.width && a.height === b.height;

const hasOnlyScrollbar = (children: ReactNode): boolean => {
    const content = Children.toArray(children);
    if (content.length !== 1 || !isValidElement(content[0])) return false;

    const [child] = content;
    return child.type === Fragment ? hasOnlyScrollbar(child.props.children) : child.type === Scrollbar;
};

const getAutoPosition = (
    field: DOMRect,
    panelHeight: number,
    gap: number,
    viewportHeight: number,
): TPosition => {
    const height = Math.min(panelHeight, viewportHeight);
    const spaceBelow = viewportHeight - field.bottom;
    const spaceAbove = field.top;
    const offset = field.height + gap;

    if (spaceBelow >= height + gap) return { isAbove: false, offset };
    if (spaceAbove >= height + gap) return { isAbove: true, offset };

    // Если список не помещается целиком, используем сторону с большим запасом места.
    return spaceBelow >= spaceAbove
        ? { isAbove: false, offset: viewportHeight - field.top - height }
        : { isAbove: true, offset: field.bottom - height };
};

export type TProps = {
    children: ReactNode;
    isOpen: boolean;
    isAutoPosition?: boolean;
    positionVertical?: number;
    positionLeft?: string;
    positionRight?: string;
    minWidth?: string;
    width?: string;
    zIndex?: number;
    onCloseTransitionEnd?: () => void;
    /** Позволяет закрыть список, когда поле целиком ушло из видимой области. */
    onAnchorHidden?: () => void;
    isTopPosition?: boolean;
    usePadding?: boolean;
    // ARIA-роль контейнера поповера: задаётся местом использования
    // (например, "dialog" для календаря; "listbox" требует ролей на опциях)
    role?: string;
};

export const Dropdown = forwardRef<HTMLDivElement, TProps>(
    (
        {
            children,
            isOpen,
            isAutoPosition = false,
            positionVertical = 5,
            positionLeft = '0px',
            positionRight = 'auto',
            minWidth = 'auto',
            width = 'auto',
            zIndex,
            onCloseTransitionEnd,
            onAnchorHidden,
            isTopPosition = false,
            usePadding = false,
            role,
        },
        forwardedRef,
    ) => {
        const palette = useComponentPalette<TDropdownPalette>('dropdown');

        const anchorRef = useRef<HTMLSpanElement>(null);
        const [panel, setPanel] = useState<HTMLDivElement | null>(null);
        const [layout, setLayout] = useState<TLayout | null>(null);
        const [isFieldIntersecting, setIsFieldIntersecting] = useState(true);
        const lastLayout = useRef<TLayout | null>(null);

        const updateLayout = useCallback(
            (rect = anchorRef.current?.parentElement?.getBoundingClientRect()) => {
                if (!rect) return;
                const viewportHeight = window.innerHeight;
                const isAnchorInViewport =
                    rect.bottom > 0 &&
                    rect.top < viewportHeight &&
                    rect.right > 0 &&
                    rect.left < window.innerWidth;
                const maxHeight = isAutoPosition ? viewportHeight : undefined;
                const { isAbove, offset } =
                    isAutoPosition && panel
                        ? getAutoPosition(
                              rect,
                              panel.getBoundingClientRect().height,
                              positionVertical,
                              viewportHeight,
                          )
                        : { isAbove: isTopPosition, offset: rect.height + positionVertical };

                const prev = lastLayout.current;
                if (
                    prev &&
                    isSameFieldRect(prev, rect) &&
                    prev.isAnchorInViewport === isAnchorInViewport &&
                    prev.maxHeight === maxHeight &&
                    prev.isAbove === isAbove &&
                    prev.offset === offset
                ) {
                    return;
                }

                const next = {
                    top: rect.top,
                    left: rect.left,
                    width: rect.width,
                    height: rect.height,
                    isAnchorInViewport,
                    maxHeight,
                    isAbove,
                    offset,
                };
                lastLayout.current = next;
                setLayout(next);
            },
            [isAutoPosition, isTopPosition, panel, positionVertical],
        );

        // После обновления React поле может сдвинуться без изменения размеров, а список
        // может вырасти после загрузки вариантов. Измеряем оба элемента до отрисовки.
        useLayoutEffect(() => {
            if (isOpen || !layout) updateLayout();
            if (isOpen && (lastLayout.current?.isAnchorInViewport === false || !isFieldIntersecting)) {
                onAnchorHidden?.();
            }
        });

        // Если список закрывается из-за прокрутки, продолжаем отслеживать поле,
        // чтобы его нельзя было снова открыть с клавиатуры, пока оно скрыто.
        const shouldObserveField = isOpen || !!onAnchorHidden;
        useLayoutEffect(() => {
            const field = anchorRef.current?.parentElement;
            if (!shouldObserveField || !field || typeof IntersectionObserver === 'undefined') {
                setIsFieldIntersecting(true);
                return undefined;
            }

            // Родитель с overflow может обрезать поле внутри окна.
            const observer = new IntersectionObserver(
                (entries) => {
                    const { intersectionRect } = entries[entries.length - 1];
                    setIsFieldIntersecting(intersectionRect.width > 0 && intersectionRect.height > 0);
                },
                // Нулевой порог считает касание границы пересечением.
                { threshold: Number.EPSILON },
            );
            observer.observe(field);

            return () => {
                observer.disconnect();
                observer.takeRecords();
            };
        }, [shouldObserveField]);

        useLayoutEffect(() => {
            if (!isOpen) return undefined;

            const refreshLayout = () => updateLayout();
            window.addEventListener('scroll', refreshLayout, true);
            window.addEventListener('resize', refreshLayout);

            const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(refreshLayout);
            if (observer) {
                if (panel) observer.observe(panel, { box: 'border-box' });
                for (let el = anchorRef.current?.parentElement; el; el = el.parentElement) {
                    observer.observe(el, { box: 'border-box' });
                }
            }

            // Соседние элементы могут сдвинуть поле, не меняя размеры наблюдаемых элементов.
            const trackField = () => {
                const rect = anchorRef.current?.parentElement?.getBoundingClientRect();
                const previous = lastLayout.current;
                if (rect && (!previous || !isSameFieldRect(previous, rect))) updateLayout(rect);
                frame = window.requestAnimationFrame(trackField);
            };
            let frame = window.requestAnimationFrame(trackField);

            return () => {
                window.cancelAnimationFrame(frame);
                window.removeEventListener('scroll', refreshLayout, true);
                window.removeEventListener('resize', refreshLayout);
                observer?.disconnect();
            };
        }, [isOpen, panel, updateLayout]);

        const handleCloseTransitionEnd = useCallback(
            (event: TransitionEvent<HTMLDivElement>) => {
                if (event.propertyName !== 'opacity') return;
                if (isOpen) return;
                if (onCloseTransitionEnd) onCloseTransitionEnd();
            },
            [isOpen, onCloseTransitionEnd],
        );

        const setWrapperRef = useCallback(
            (node: HTMLDivElement | null) => {
                setPanel(node);
                if (typeof forwardedRef === 'function') forwardedRef(node);
                else if (forwardedRef) forwardedRef.current = node;
            },
            [forwardedRef],
        );

        return (
            <>
                <S.Anchor ref={anchorRef} />
                {layout &&
                    createPortal(
                        <S.PositionLayer
                            {...{ [DROPDOWN_PORTAL_ATTR]: '' }}
                            style={{
                                top: layout.top,
                                left: layout.left,
                                width: layout.width,
                                height: layout.height,
                            }}
                        >
                            <S.Wrapper
                                ref={setWrapperRef}
                                role={role}
                                $isVisible={isOpen}
                                $isAnchorVisible={layout.isAnchorInViewport && isFieldIntersecting}
                                $isAutoPosition={isAutoPosition}
                                $fitScrollbar={isAutoPosition && hasOnlyScrollbar(children)}
                                style={{
                                    ...(layout.isAbove ? { bottom: layout.offset } : { top: layout.offset }),
                                    maxHeight: layout.maxHeight,
                                }}
                                $positionLeft={positionLeft}
                                $positionRight={positionRight}
                                $minWidth={minWidth}
                                $width={width}
                                $zIndex={zIndex}
                                onTransitionEnd={handleCloseTransitionEnd}
                                $palette={palette}
                                $usePadding={usePadding}
                            >
                                {children}
                            </S.Wrapper>
                        </S.PositionLayer>,
                        document.body,
                    )}
            </>
        );
    },
);

Dropdown.displayName = 'Dropdown';
