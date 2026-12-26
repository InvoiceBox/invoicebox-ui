import React, { FC } from 'react';
import { TInvoiceboxSpinnerPalette } from './palette';
import { useComponentPalette } from '../../../palette';
import * as S from './styles';

export type TProps = {
    width?: string;
    palette?: Partial<TInvoiceboxSpinnerPalette>;
};

/** Точки `LogoLoader` для кнопки: логотип в таком размере не читается, поэтому они просто прыгают */
export const InvoiceboxSpinner: FC<TProps> = ({ palette, width = '100%' }) => {
    const mergedPalette = useComponentPalette('invoiceboxSpinner', palette);

    return (
        <S.Wrapper $width={width}>
            <svg width="100%" viewBox="0 0 99 51" fill="none" aria-hidden="true">
                <circle cx="20" cy="33" r="9" fill={mergedPalette.leftEye} />
                <circle cx="49.5" cy="33" r="9" fill={mergedPalette.rightEye} />
                <circle cx="79" cy="33" r="9" fill={mergedPalette.rightEye} />
            </svg>
        </S.Wrapper>
    );
};
