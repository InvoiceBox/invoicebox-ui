import React, { ChangeEvent, FC, FocusEvent, useCallback, useId, useMemo, useRef, useState } from 'react';
import { useComponentPalette } from '../../../palette';
import { useOutsideClick } from '../../../hooks/useOutsideClick';
import { useInputFocus } from '../../../hooks/useInputFocus';
import { logic } from '../DateInput/logic';
import * as S from './styles';
import { InputLabel, TProps as TInputLabelProps } from '../InputLabel';
import { PureInput, TProps as TPureInputProps } from '../PureInput';
import { TSizes } from '../constants';
import { CalendarIcon } from '../DateInput/components/CalendarIcon';
import { Dropdown } from '../../common/Dropdown';
import { Calendar, TProps as TCalendarProps } from '../../common/Calendar';
import { TimePicker } from './components/TimePicker';
import { TDropdownProps, Typography, useMobile } from '../../../index';
import { TDateTimeInputPalette } from './palette';
import { useTimePickerHeight } from './hooks/useTimePickerHeight';
import { useStringValue } from './hooks/useStringValue';
import { MobileDrawerDateTimeCalendar } from './components/MobileDrawerDateTimeCalendar';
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
    saveLabel?: string;
    cancelLabel?: string;
    required?: boolean;
    useModernStyles?: boolean;
} & Pick<TPureInputProps, 'hasError' | 'name' | 'onBlur' | 'onFocus' | 'id'> &
    Pick<TInputLabelProps, 'label'> &
    Pick<TCalendarProps, 'maxDate' | 'minDate'> & { size?: TSizes };

export const DateTimeInput: FC<TProps> = ({
    onChange,
    value: valueProp,
    hasError,
    name,
    onBlur,
    onFocus,
    label,
    minDate: minDateProp,
    maxDate: maxDateProp,
    size,
    dropdownProps,
    placeholder,
    saveLabel,
    cancelLabel,
    required = false,
    useModernStyles = false,
    id,
}) => {
    const palette = useComponentPalette<TDateTimeInputPalette>('dateTimeInput');
    const inputRef = useRef<HTMLInputElement>(null);

    // Внутри компонента ходят только даты минутной точности: и выбранное значение, и
    // границы. Иначе minDate вида `new Date()` не даёт сохранить ближайшую допустимую
    // минуту — 15:12:00 сравнивается с 15:12:37. Мемоизация нужна, чтобы новая ссылка
    // не пересобирала списки барабанов на каждый рендер.
    /* eslint-disable react-hooks/exhaustive-deps */
    const value = useMemo(() => (valueProp ? logic.dropSeconds(valueProp) : null), [valueProp?.getTime()]);
    const minDate = useMemo(
        () => (minDateProp ? logic.dropSeconds(minDateProp) : undefined),
        [minDateProp?.getTime()],
    );
    const maxDate = useMemo(
        () => (maxDateProp ? logic.dropSeconds(maxDateProp) : undefined),
        [maxDateProp?.getTime()],
    );
    /* eslint-enable react-hooks/exhaustive-deps */

    const fallbackId = useId();
    const inputId = id ?? fallbackId;
    const isMobile = useMobile();
    const withTime = true;

    const [isOpen, setOpenFlag] = useState(false);
    const [calendarDropdownValue, setCalendarDropdownValue] = useState<Date | null>(value);
    const [stringValue, setStringValue] = useStringValue(value);

    const handleClose = useCallback(() => setOpenFlag(false), []);
    const handleCloseAndSkipDropdownValue = useCallback(() => {
        setCalendarDropdownValue(value);
        handleClose();
    }, [handleClose, value]);

    const handleTrigger = useCallback(
        () => (isOpen ? handleCloseAndSkipDropdownValue() : setOpenFlag(true)),
        [handleCloseAndSkipDropdownValue, isOpen],
    );

    const dropdownRef = useRef<HTMLDivElement>(null);
    const elRef = useOutsideClick(handleCloseAndSkipDropdownValue, [dropdownRef]);
    const { calendarRef, handleTimePickerSetHeight, timePickerHeight } = useTimePickerHeight(isOpen);

    const {
        inFocus,
        handleFocus: focusHandler,
        handleBlur: blurHandler,
    } = useInputFocus({ onFocus, onBlur });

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

    const handleStringValueChange = useCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            setStringValue(event.target.value);
        },
        [setStringValue],
    );

    const handleBlur = useCallback(
        (event: FocusEvent<HTMLInputElement>) => {
            blurHandler(event);
            const newValue = logic.stringToDate(stringValue, withTime);

            if (!logic.isValid(newValue) || !logic.isBetweenMinAndMax(newValue, minDate, maxDate)) {
                setStringValue(logic.valueToString(value, withTime));
                return;
            }

            setStringValue(logic.valueToString(newValue, withTime));
            onChange(newValue);
            setCalendarDropdownValue(newValue);
        },
        [blurHandler, maxDate, minDate, onChange, setStringValue, stringValue, value, withTime],
    );

    const handleCalendarChange = useCallback(
        (newValue: Date) => {
            const [hours, minutes] = calendarDropdownValue
                ? logic.getHoursAndMinutesFromDate(calendarDropdownValue)
                : [0, 0];
            const newDate = logic.addHoursAndMinutesToDate(newValue, hours, minutes);
            setCalendarDropdownValue(newDate);
        },
        [calendarDropdownValue],
    );

    const handleTimePickerChange = useCallback(
        (newValue: [number, number]) => {
            if (calendarDropdownValue) {
                const newDate = logic.addHoursAndMinutesToDate(
                    calendarDropdownValue,
                    newValue[0],
                    newValue[1],
                );
                setCalendarDropdownValue(newDate);
            }
        },
        [calendarDropdownValue],
    );

    const handleApply = useCallback(() => {
        const newValue = calendarDropdownValue as Date;

        if (!logic.isValid(newValue) || !logic.isBetweenMinAndMax(newValue, minDate, maxDate)) {
            setStringValue(logic.valueToString(value, withTime));
            return;
        }

        setStringValue(logic.valueToString(newValue, withTime));
        onChange(newValue);
        handleClose();
    }, [calendarDropdownValue, handleClose, maxDate, minDate, onChange, setStringValue, value, withTime]);

    const maxTime: [number, number] | undefined =
        calendarDropdownValue &&
        maxDate &&
        calendarDropdownValue.getFullYear() === maxDate.getFullYear() &&
        calendarDropdownValue.getMonth() === maxDate.getMonth() &&
        calendarDropdownValue.getDate() === maxDate.getDate()
            ? [maxDate.getHours(), maxDate.getMinutes()]
            : undefined;

    const minTime: [number, number] | undefined =
        calendarDropdownValue &&
        minDate &&
        calendarDropdownValue.getFullYear() === minDate.getFullYear() &&
        calendarDropdownValue.getMonth() === minDate.getMonth() &&
        calendarDropdownValue.getDate() === minDate.getDate()
            ? [minDate.getHours(), minDate.getMinutes()]
            : undefined;

    return (
        <S.Wrapper ref={isMobile ? undefined : elRef}>
            <InputLabel
                inFocus={inFocus}
                label={inputLabel}
                required={required}
                useModernStyles={useModernStyles}
                size={fieldSize}
                htmlFor={inputId}
            >
                <S.InputWrapper>
                    {modernPlaceholder}
                    <PureInput
                        id={inputId}
                        aria-label={inputLabel ? undefined : getLabelText(label)}
                        onClick={handleTrigger}
                        ref={inputRef}
                        hasError={hasError}
                        inFocus={inFocus}
                        name={name}
                        placeholder={
                            useModernStyles ? undefined : placeholder || logic.getPlaceholder(withTime)
                        }
                        onFocus={focusHandler}
                        onBlur={handleBlur}
                        value={stringValue}
                        onChange={handleStringValueChange}
                        paddingRight={44}
                        useModernStyles={useModernStyles}
                        {...paddingAndVariantOptions}
                    />
                    <S.Icon onClick={handleTrigger} $color={palette.icon}>
                        <CalendarIcon />
                    </S.Icon>
                </S.InputWrapper>
            </InputLabel>
            {!isMobile ? (
                <Dropdown ref={dropdownRef} isOpen={isOpen} isAutoPosition role="dialog" {...dropdownProps}>
                    <S.CalendarWithTimePicker $dividerColor={palette.divider}>
                        <S.CalendarWrapper ref={calendarRef} $dividerColor={palette.divider}>
                            <Calendar
                                value={calendarDropdownValue}
                                onChange={handleCalendarChange}
                                minDate={minDate}
                                maxDate={maxDate}
                                onActiveStartDateChange={handleTimePickerSetHeight}
                            />
                        </S.CalendarWrapper>
                        <TimePicker
                            value={[
                                calendarDropdownValue?.getHours() || 0,
                                calendarDropdownValue?.getMinutes() || 0,
                            ]}
                            onChange={handleTimePickerChange}
                            height={timePickerHeight}
                            maxTime={maxTime}
                            minTime={minTime}
                        />
                    </S.CalendarWithTimePicker>
                    <S.DropdownActionButtons>
                        <S.ActionButton
                            type={'button'}
                            $bgColor={palette.cancelButton}
                            $disabledBgColor={palette.disabledButton}
                            $color={palette.buttonLabel}
                            onClick={handleCloseAndSkipDropdownValue}
                        >
                            <Typography variant={'buttonM'}>{cancelLabel || 'Закрыть'}</Typography>
                        </S.ActionButton>
                        <S.ActionButton
                            type={'button'}
                            $bgColor={palette.applyButton}
                            $disabledBgColor={palette.disabledButton}
                            $color={palette.buttonLabel}
                            onClick={handleApply}
                            disabled={
                                !calendarDropdownValue ||
                                !logic.isBetweenMinAndMax(calendarDropdownValue, minDate, maxDate)
                            }
                        >
                            <Typography variant={'buttonM'}>{saveLabel || 'Сохранить'}</Typography>
                        </S.ActionButton>
                    </S.DropdownActionButtons>
                </Dropdown>
            ) : (
                <MobileDrawerDateTimeCalendar
                    isOpen={isOpen}
                    onClose={handleCloseAndSkipDropdownValue}
                    calendarDropdownValue={calendarDropdownValue}
                    onCalendarChange={handleCalendarChange}
                    onSubmit={handleApply}
                    afterSubmit={handleClose}
                    maxDate={maxDate}
                    minDate={minDate}
                    onTimeChange={handleTimePickerChange}
                    maxTime={maxTime}
                    minTime={minTime}
                />
            )}
        </S.Wrapper>
    );
};
