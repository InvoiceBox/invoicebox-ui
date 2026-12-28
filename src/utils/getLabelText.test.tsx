import React from 'react';
import { getLabelText } from './getLabelText';

describe('getLabelText', () => {
    it('строка и число — как есть', () => {
        expect(getLabelText('Название')).toBe('Название');
        expect(getLabelText(7)).toBe('7');
    });

    it('элемент — текст внутри, в том числе вложенный', () => {
        expect(getLabelText(<span className="open">Название</span>)).toBe('Название');
        expect(
            getLabelText(
                <>
                    БИК <b>банка</b> {9}
                </>,
            ),
        ).toBe('БИК банка 9');
    });

    it('текста нет — атрибута нет', () => {
        [undefined, null, false, '', <i key="icon" />].forEach((label) =>
            expect(getLabelText(label)).toBeUndefined(),
        );
    });
});
