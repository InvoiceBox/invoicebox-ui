/**
 * @jest-environment jsdom
 */
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { Select } from '.';

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

test('размещает текстовую шапку и варианты в прокручиваемой панели', () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    const header = 'Описание доступных ролей. '.repeat(60);
    const onChange = jest.fn();

    try {
        act(() => {
            root.render(
                <Select
                    value={null}
                    onChange={onChange}
                    options={[{ label: 'Администратор', value: 'admin' }]}
                    dropdownHeader={header}
                />,
            );
        });
        const input = container.querySelector<HTMLInputElement>('[role="combobox"]');
        if (!input) throw new Error('Поле выбора не отрисовано');
        act(() => input.click());
        expect(input.getAttribute('aria-expanded')).toBe('true');

        const panel = document.querySelector('[data-invoicebox-dropdown] > div');
        const option = panel?.querySelector<HTMLElement>('[role="option"]');
        if (!panel || !option) throw new Error('Вариант выбора не отрисован');

        expect(panel.textContent).toContain(header);
        expect(getComputedStyle(panel).display).toBe('block');
        expect(getComputedStyle(panel).overflowY).toBe('auto');
        act(() => option.click());
        expect(onChange).toHaveBeenCalledWith('admin');
    } finally {
        act(() => root.unmount());
        container.remove();
    }
});
