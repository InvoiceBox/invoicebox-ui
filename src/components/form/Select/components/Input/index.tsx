import React, { forwardRef, useId } from 'react';
import * as S from './styles';
import { InputLabel, TProps as TInputLabelProps } from '../../../InputLabel';
import { PureInput, TProps as TPureInputProps } from '../../../PureInput';
import { Arrow, TProps as TArrowProps } from '../../../../common/Arrow';
import { ResetButton } from '../../../ResetButton';
import { TSizes } from '../../../constants';
import { useInputStyles } from '../../../_hooks/useInputStyles';
import { getLabelText } from '../../../../../utils/getLabelText';

export type TProps = Pick<TInputLabelProps, 'inFocus' | 'label' | 'required'> &
    Pick<
        TPureInputProps,
        'hasError' | 'placeholder' | 'name' | 'onFocus' | 'onBlur' | 'value' | 'onClick' | 'id'
    > &
    Pick<TArrowProps, 'isOpen'> & {
        onReset?: () => void;
        size?: TSizes;
        renderedValue?: React.ReactNode;
        useModernStyles?: boolean;
        // ARIA-атрибуты и клавиатура комбобокса — прокидываются на PureInput как есть
        comboboxProps?: Pick<
            TPureInputProps,
            | 'role'
            | 'aria-expanded'
            | 'aria-haspopup'
            | 'aria-controls'
            | 'aria-activedescendant'
            | 'onKeyDown'
        >;
    };

export const Input = forwardRef<HTMLInputElement, TProps>(
    (
        {
            hasError,
            inFocus = false,
            placeholder,
            onFocus,
            onBlur,
            value,
            renderedValue,
            name,
            label,
            isOpen,
            onReset,
            size,
            onClick,
            required,
            useModernStyles = false,
            id,
            comboboxProps,
        },
        ref,
    ) => {
        const fallbackId = useId();
        const inputId = id ?? fallbackId;

        const { inputLabel, paddingAndVariantOptions, modernPlaceholder, fieldSize } = useInputStyles({
            isHaveValue: !!value,
            useModernStyles,
            size,
            label,
            inFocus,
            placeholder,
            required,
            paddingRight: 52,
        });

        const isShowResetIcon = !!value && !!onReset;

        return (
            <InputLabel
                inFocus={inFocus}
                label={inputLabel}
                required={required}
                useModernStyles={useModernStyles}
                size={fieldSize}
                htmlFor={inputId}
            >
                <S.ControlWrapper>
                    {modernPlaceholder}
                    <PureInput
                        id={inputId}
                        aria-label={inputLabel ? undefined : getLabelText(label)}
                        ref={ref}
                        hasError={hasError}
                        inFocus={inFocus}
                        name={name}
                        placeholder={useModernStyles ? undefined : placeholder}
                        onFocus={onFocus}
                        onBlur={onBlur}
                        value={value}
                        renderedValue={renderedValue}
                        readOnly
                        paddingRight={52}
                        onClick={onClick}
                        useModernStyles={useModernStyles}
                        // с renderedValue PureInput рендерится как div — без tabIndex
                        // он был бы недостижим с клавиатуры
                        tabIndex={renderedValue ? 0 : undefined}
                        {...comboboxProps}
                        {...paddingAndVariantOptions}
                    />

                    <S.IconWrapper $pointerEvents={isShowResetIcon ? 'default' : 'none'}>
                        {isShowResetIcon ? <ResetButton onClick={onReset} /> : <Arrow isOpen={isOpen} />}
                    </S.IconWrapper>
                </S.ControlWrapper>
            </InputLabel>
        );
    },
);

Input.displayName = 'Input';
