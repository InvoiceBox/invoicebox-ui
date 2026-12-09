import React, { FC, useCallback, useId, useMemo, useRef, useState } from 'react';
import * as S from './stlyes';
import { CountryItem, TProps as TCountryItemProps } from './components/CountryItem';
import { SearchInput, TProps as TSearchInputProps } from '../SearchInput';
import { logic } from './logic';
import { useOutsideClick } from '../../../hooks/useOutsideClick';
import { Flag, TFlagKey } from '../../common/Flag';
import { Arrow } from '../../common/Arrow';
import { Dropdown } from '../../common/Dropdown';
import { Scrollbar } from '../../common/Scrollbar';
import { TDropdownProps } from '../../../index';
import { useComponentPalette } from '../../../palette';
import { TCountrySelectPalette } from './palette';

type TOption = {
    value: string;
    label: string;
    description: string;
    flag?: TFlagKey;
    hint?: string;
};

type TFieldProps = {
    value: TOption['value'];
    onChange: (value: TOption['value']) => void;
};

type TControlProps<T> = Pick<TSearchInputProps, 'placeholder'> &
    Pick<TCountryItemProps<T>, 'selectedLabel'> & {
        options: TOption[];
        disabled?: boolean;
        /**
         * Только для скринридеров, на экране не выводится: начало aria-label кнопки выбора страны.
         * Итоговое имя — «<buttonAriaLabelPrefix>: <название выбранной страны>», например
         * «Код страны: Россия». Кнопка показывает только флаг, без имени её не понять (WCAG 4.1.2).
         */
        buttonAriaLabelPrefix?: string;
    } & Pick<
        TDropdownProps,
        | 'positionVertical'
        | 'positionLeft'
        | 'positionRight'
        | 'minWidth'
        | 'width'
        | 'isAutoPosition'
        | 'isTopPosition'
    >;

export type TProps = TFieldProps & TControlProps<string>;

export const CountrySelect: FC<TProps> = ({
    value,
    onChange,
    options,
    placeholder,
    disabled = false,
    selectedLabel,
    buttonAriaLabelPrefix = 'Код страны',
    ...dropdownPositionProps
}) => {
    const listboxId = useId();
    const palette = useComponentPalette<TCountrySelectPalette>('countrySelect');

    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');

    const selectedOption = useMemo(() => options.find((option) => option.value === value), [options, value]);

    const handleClear = useCallback(() => {
        setSearch('');
    }, []);

    const handleDropdownClose = useCallback(() => {
        setIsOpen(false);
    }, []);

    const handleDropdownTrigger = useCallback(() => {
        setIsOpen((flag) => !flag);
    }, []);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const wrapperRef = useOutsideClick(handleDropdownClose, [dropdownRef]);

    const sortedOptions = useMemo(() => {
        if (!selectedOption) return options;

        return [selectedOption, ...options.filter((option) => option !== selectedOption)];
    }, [selectedOption, options]);

    const filtredOptions = useMemo(
        () => sortedOptions.filter((option) => logic.isSearchMatchOption(search, option.label)),
        [search, sortedOptions],
    );

    const handleSelect = (newValue: TOption['value']) => {
        onChange(newValue);
        handleDropdownClose();
    };

    return (
        <S.Wrapper ref={wrapperRef}>
            <S.HeaderWrapper
                type="button"
                onClick={handleDropdownTrigger}
                disabled={disabled}
                aria-label={
                    selectedOption
                        ? `${buttonAriaLabelPrefix}: ${selectedOption.label}`
                        : buttonAriaLabelPrefix
                }
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={isOpen ? listboxId : undefined}
            >
                {selectedOption?.flag && <Flag isSmall={false} flag={selectedOption.flag} />}
                {!disabled && <Arrow isOpen={isOpen} />}
            </S.HeaderWrapper>
            <Dropdown
                ref={dropdownRef}
                isOpen={isOpen}
                onCloseTransitionEnd={handleClear}
                zIndex={6}
                isAutoPosition
                {...dropdownPositionProps}
            >
                <S.ListWrapper>
                    <S.CountrySearchWrapper $palette={palette}>
                        <SearchInput
                            onChange={setSearch}
                            placeholder={placeholder}
                            hasBorder={false}
                            value={search}
                        />
                    </S.CountrySearchWrapper>
                    <Scrollbar maxHeight={192}>
                        <div role="listbox" id={listboxId} aria-label={buttonAriaLabelPrefix}>
                            {filtredOptions.map((option) => (
                                <CountryItem
                                    key={option.value}
                                    palette={palette}
                                    countryLabel={option.label}
                                    onSelect={handleSelect}
                                    selectedLabel={selectedLabel}
                                    value={option.value}
                                    isSelected={option === selectedOption}
                                    description={option.description}
                                    hint={option.hint}
                                    flag={option.flag}
                                />
                            ))}
                        </div>
                    </Scrollbar>
                </S.ListWrapper>
            </Dropdown>
        </S.Wrapper>
    );
};
