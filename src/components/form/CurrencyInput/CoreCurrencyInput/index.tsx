import React, { FC, useId } from 'react';
import { InputLabel, TProps as TInputLabelProps } from '../../InputLabel';
import { useInputFocus } from '../../../../hooks/useInputFocus';
import { StyledCurrencyInputFromLibrary, InputWrapper } from './styles';
import { TSizes } from '../../constants';
import { useComponentPalette } from '../../../../palette';
import { TPureInputPalette } from '../../PureInput/palette';
import { CurrencyInputProps } from 'react-currency-input-field';
import { useInputStyles } from '../../_hooks/useInputStyles';
import { DECIMAL_SEPARATOR, normalizeDecimalSeparator } from './normalizeDecimalSeparator';
import { getLabelText } from '../../../../utils/getLabelText';

export type TProps = Pick<
    CurrencyInputProps,
    'allowNegativeValue' | 'onValueChange' | 'value' | 'defaultValue' | 'allowDecimals' | 'onBlur' | 'id'
> &
    Pick<TInputLabelProps, 'label' | 'disabled'> & {
        hasError?: boolean;
        required?: boolean;
    } & {
        size?: TSizes;
        useModernStyles?: boolean;
    };

export const CoreCurrencyInput: FC<TProps> = ({
    label,
    size,
    hasError = false,
    value,
    allowNegativeValue = false,
    onValueChange,
    defaultValue,
    allowDecimals = true,
    disabled,
    required = false,
    onBlur,
    useModernStyles = false,
    id,
}) => {
    const { inFocus, handleFocus, handleBlur } = useInputFocus({ onBlur });
    const palette = useComponentPalette<TPureInputPalette>('pureInput');

    const fallbackId = useId();
    const inputId = id ?? fallbackId;

    const { modernPlaceholder, paddingAndVariantOptions, inputLabel, fieldSize } = useInputStyles({
        isHaveValue: !!value || typeof defaultValue === 'number',
        useModernStyles,
        size,
        label,
        inFocus,
        placeholder: '',
        required,
    });

    return (
        <InputLabel
            inFocus={inFocus}
            label={inputLabel}
            disabled={disabled}
            required={required}
            useModernStyles={useModernStyles}
            size={fieldSize}
            htmlFor={inputId}
        >
            <InputWrapper>
                {modernPlaceholder}
                <StyledCurrencyInputFromLibrary
                    id={inputId}
                    aria-label={inputLabel ? undefined : getLabelText(label)}
                    $palette={palette}
                    $hasBorder={!useModernStyles || hasError}
                    $paddingLeft={18}
                    $paddingRight={18}
                    $borderRadius={10}
                    $variant={paddingAndVariantOptions.variant}
                    $paddingTop={paddingAndVariantOptions.paddingTop}
                    $paddingBottom={paddingAndVariantOptions.paddingBottom}
                    $hasError={hasError}
                    $inFocus={inFocus}
                    onBlur={handleBlur}
                    onFocus={handleFocus}
                    // currency props
                    value={value}
                    allowNegativeValue={allowNegativeValue}
                    onValueChange={onValueChange}
                    defaultValue={defaultValue}
                    allowDecimals={allowDecimals}
                    decimalsLimit={2}
                    decimalSeparator={DECIMAL_SEPARATOR}
                    transformRawValue={normalizeDecimalSeparator}
                    groupSeparator={' '}
                    disabled={disabled}
                    disableAbbreviations={true}
                    $useModernStyles={useModernStyles}
                />
            </InputWrapper>
        </InputLabel>
    );
};
