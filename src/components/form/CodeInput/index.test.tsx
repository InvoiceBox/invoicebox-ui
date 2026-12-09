/**
 * @jest-environment jsdom
 */
import React, { act, useState } from 'react';
import { createRoot, Root } from 'react-dom/client';
import { CodeInput } from '.';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

let container: HTMLDivElement;
let root: Root;

beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
});

afterEach(() => {
    act(() => root.unmount());
    container.remove();
});

const renderInput = () => {
    const onChange = jest.fn();
    const ControlledCodeInput = () => {
        const [value, setValue] = useState('');

        const handleChange = (nextValue: string) => {
            onChange(nextValue);
            setValue(nextValue);
        };

        return <CodeInput codeLength={4} value={value} onChange={handleChange} />;
    };

    act(() => root.render(<ControlledCodeInput />));
    return onChange;
};

const inputs = () => Array.from(container.querySelectorAll('input'));
const visibleCode = () =>
    inputs()
        .map((input) => input.value)
        .join('');

test.each([
    [' 012345 ', '0123'],
    ['12', '12'],
])('при вставке %p передаёт отображаемый код %p', (clipboardText, expected) => {
    const onChange = renderInput();
    const paste = new Event('paste', { bubbles: true, cancelable: true });
    Object.defineProperty(paste, 'clipboardData', { value: { getData: () => clipboardText } });

    act(() => {
        inputs()[0].dispatchEvent(paste);
    });

    expect(onChange).toHaveBeenCalledWith(expected);
    expect(visibleCode()).toBe(expected);
});

test('ограничивает длину кода при вводе нескольких цифр одним событием', () => {
    const onChange = renderInput();
    const [input] = inputs();
    const setInputValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;

    act(() => {
        setInputValue?.call(input, '012345');
        input.dispatchEvent(new Event('input', { bubbles: true }));
    });

    expect(onChange).toHaveBeenCalledWith('0123');
    expect(visibleCode()).toBe('0123');
});
