import React, { ChangeEvent, FC, FocusEvent, useCallback, useEffect, useId, useRef, useState } from 'react';
import * as S from './styles';
import { logic } from './logic';
import { useOutsideClick } from '../../../hooks/useOutsideClick';
import { useInputFocus } from '../../../hooks/useInputFocus';
import { InputLabel, TProps as TInputLabelProps } from '../InputLabel';
import { PureInput, TProps as TPureInputProps } from '../PureInput';
import { Dropdown } from '../../common/Dropdown';
import { DateInputCalendar, TProps as TCalendarProps } from '../../common/Calendar';
import { CalendarIcon } from './components/CalendarIcon';
import { useComponentPalette } from '../../../palette';
import { TDateInputPalette } from './palette';
import { TSizes } from '../constants';
import { TDropdownProps, useMobile } from '../../../index';
import { MobileDrawerDateCalendar } from './components/MobileDrawerDateCalendar';
import { useInputStyles } from '../_hooks/useInputStyles';
import { getLabelText } from '../../../utils/getLabelText';

export type TProps = {
    value: Date | null;
    onChange: (value: Date) => void;
    placeholder?: string;
    dropdownProps?: Pick<
        TDropdownProps,
        'isAutoPosition' | 'positionLeft' | 'positionRight' | 'positionVertical'
    >;
    useModernStyles?: boolean;
    required?: boolean;
} & Pick<TPureInputProps, 'hasError' | 'name' | 'onBlur' | 'onFocus' | 'id' | 'inputMode'> &
    Pick<TInputLabelProps, 'label'> &
    Pick<TCalendarProps, 'maxDate' | 'minDate'> & { size?: TSizes };

export const DateInput: FC<TProps> = ({
    onChange,
    value,
    hasError,
    name,
    onBlur,
    onFocus,
    label,
    minDate,
    maxDate,
    size,
    dropdownProps,
    placeholder,
    useModernStyles = false,
    required = false,
    id,
    inputMode,
}) => {
    const palette = useComponentPalette<TDateInputPalette>('dateInput');
    const inputRef = useRef<HTMLInputElement>(null);

    const fallbackId = useId();
    const inputId = id ?? fallbackId;
    const isMobile = useMobile();
    // На мобильном тап по полю открывает календарь в шторке — экранная клавиатура поверх него
    // не нужна (MOB-8). Ввод с клавиатуры остаётся (физическая клавиатура, вставка); проп
    // inputMode переопределяет значение, например 'none' для всех тач-экранов
    const fieldInputMode = inputMode ?? (isMobile ? 'none' : undefined);

    const [isOpen, setOpenFlag] = useState(false);

    const [calendarSession, setCalendarSession] = useState(0);
    const handleOpen = useCallback(() => {
        setCalendarSession((session) => session + 1);
        setOpenFlag(true);
    }, []);
    const handleClose = useCallback(() => setOpenFlag(false), []);
    const handleTrigger = isOpen ? handleClose : handleOpen;

    const dropdownRef = useRef<HTMLDivElement>(null);
    const elRef = useOutsideClick(handleClose, [dropdownRef]);

    const {
        inFocus,
        handleFocus: focusHandler,
        handleBlur: blurHandler,
    } = useInputFocus({ onFocus, onBlur });

    const handleFocus = useCallback(
        (event: FocusEvent<HTMLInputElement>) => {
            handleClose();
            focusHandler(event);
        },
        [focusHandler, handleClose],
    );

    const formattedValue = logic.valueToString(value);
    const [stringValue, setStringValue] = useState(formattedValue);
    const getDraftDate = useCallback(() => {
        const date = logic.stringToDate(stringValue);
        return logic.isValid(date) && logic.isBetweenMinAndMax(date, minDate, maxDate) ? date : null;
    }, [stringValue, minDate, maxDate]);
    const isDraftComplete = /^\d{1,2}\.\d{1,2}\.\d{4}$/.test(stringValue.trim());
    const calendarValue = (isOpen && isDraftComplete ? getDraftDate() : null) ?? value;
    const calendarKey = [calendarSession, calendarValue?.getTime()].join(':');

    const { inputLabel, paddingAndVariantOptions, modernPlaceholder, fieldSize } = useInputStyles({
        isHaveValue: !!stringValue,
        useModernStyles,
        size,
        label,
        inFocus,
        placeholder,
        conditionHideModernPlaceholder: isOpen,
        required,
        paddingRight: 44,
    });

    useEffect(() => {
        setStringValue(formattedValue);
    }, [formattedValue]);

    const handleStringValueChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        setStringValue(event.target.value);
    }, []);

    const handleBlur = useCallback(
        (event: FocusEvent<HTMLInputElement>) => {
            blurHandler(event);

            const newValue = getDraftDate();

            if (!newValue) {
                setStringValue(logic.valueToString(value));
                return;
            }

            setStringValue(logic.valueToString(newValue));
            onChange(newValue);
        },
        [blurHandler, getDraftDate, onChange, value],
    );

    const handleCalendarChange = useCallback(
        (newValue: Date) => {
            handleClose();
            setStringValue(logic.valueToString(newValue, false));
            onChange(newValue);
        },
        [handleClose, onChange],
    );

    return (
        <S.Wrapper ref={isMobile ? undefined : elRef}>
            <InputLabel
                inFocus={inFocus}
                label={inputLabel}
                useModernStyles={useModernStyles}
                size={fieldSize}
                required={required}
                htmlFor={inputId}
            >
                <S.InputWrapper>
                    {modernPlaceholder}
                    <PureInput
                        id={inputId}
                        aria-label={inputLabel ? undefined : getLabelText(label)}
                        onClick={handleOpen}
                        ref={inputRef}
                        hasError={hasError}
                        inFocus={inFocus}
                        name={name}
                        placeholder={useModernStyles ? undefined : placeholder || logic.getPlaceholder()}
                        onFocus={handleFocus}
                        onBlur={handleBlur}
                        value={stringValue}
                        onChange={handleStringValueChange}
                        inputMode={fieldInputMode}
                        paddingRight={44}
                        useModernStyles={useModernStyles}
                        {...paddingAndVariantOptions}
                    />
                    <S.Icon onClick={handleTrigger} $palette={palette}>
                        <CalendarIcon />
                    </S.Icon>
                </S.InputWrapper>
            </InputLabel>
            {isMobile ? (
                <MobileDrawerDateCalendar
                    isOpen={isOpen}
                    onClose={handleClose}
                    calendarKey={calendarKey}
                    value={calendarValue}
                    onChange={handleCalendarChange}
                    minDate={minDate}
                    maxDate={maxDate}
                />
            ) : (
                <Dropdown ref={dropdownRef} isOpen={isOpen} isAutoPosition role="dialog" {...dropdownProps}>
                    <S.CalendarWrapper>
                        <DateInputCalendar
                            key={calendarKey}
                            value={calendarValue}
                            onChange={handleCalendarChange}
                            minDate={minDate}
                            maxDate={maxDate}
                        />
                    </S.CalendarWrapper>
                </Dropdown>
            )}
        </S.Wrapper>
    );
};
