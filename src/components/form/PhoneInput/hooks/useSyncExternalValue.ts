import { MutableRefObject, useEffect, useRef } from 'react';
import { TCountryRule } from '../types';
import { PhoneInputLogic } from '../phoneInputLogic';

/**
 * Проверяет значение, пришедшее снаружи: начальное и любое последующее (`reset`, `setValue`).
 *
 * Собственные `onChange` инпута сюда не попадают: при наборе в форму уходит `''`, пока номер
 * не валиден, и синхронизация по такому эху стирала бы недописанный номер. Поэтому каждое
 * отданное наружу значение запоминается в `lastEmittedValueRef`, и совпадающий с ним `value`
 * пропускается.
 */
export const useSyncExternalValue = (
    phoneInputLogic: PhoneInputLogic,
    value: string,
    currentCountriesPhoneRules: { [p: string]: TCountryRule },
    defaultCountry: string,
    lastEmittedValueRef: MutableRefObject<string>,
    onValid: (currentInputValue: string, countryCode: string) => void,
    onUnValid: (currentInputValue: string, countryCode: string) => void,
    onClear: () => void,
) => {
    const isInitialRef = useRef(true);

    useEffect(() => {
        const isInitial = isInitialRef.current;
        isInitialRef.current = false;

        if (!isInitial && value === lastEmittedValueRef.current) return;

        lastEmittedValueRef.current = value;

        if (!value) {
            if (!isInitial) onClear();
            return;
        }

        const notFormattedValue = phoneInputLogic.getOnlyNumbersFromString(value);
        const currentCountry = Object.entries(currentCountriesPhoneRules).find((item) =>
            phoneInputLogic.getIsHaveStartSequenceInString(notFormattedValue, item[1].startSubsequence),
        );
        const countryCode = currentCountry?.[0] ?? defaultCountry;
        const isValidInputValue = phoneInputLogic.getIsValidPhoneInputByCountry(
            notFormattedValue,
            currentCountriesPhoneRules[countryCode],
        );

        if (isValidInputValue) {
            onValid(notFormattedValue, countryCode);
        } else {
            onUnValid(notFormattedValue, countryCode);
        }

        // Обновление списка стран само по себе не сбрасывает текущий ввод.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value]);
};
