import{b as n}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as p}from"./reducedMotion-d68R7A6t.js";import{t as a,I as s}from"./index-CbE3Tmn1.js";const d=t=>n(t)`
    ${({$variant:o})=>o&&a[o]}

    resize: none;
    color: ${({$palette:o})=>o.text};
    border-radius: ${({$borderRadius:o})=>o}px;
    border: none;
    width: 100%;
    text-overflow: ellipsis;
    background-color: ${({$palette:o,$useModernStyles:r})=>r?o.bgOpened:o.bg};
    transition: all 0.2s ease-in-out 0s;
    box-sizing: border-box;
    padding-right: ${({$paddingRight:o})=>o}px;
    padding-left: ${({$paddingLeft:o})=>o}px;
    padding-top: ${({$paddingTop:o})=>o}px;
    padding-bottom: ${({$paddingBottom:o})=>o}px;
    outline: 1px solid
        ${({$hasError:o,$inFocus:r,$hasBorder:i,$palette:e})=>i?o?e.error:r?e.borderFocus:e.border:"transparent"};

    &::placeholder {
        color: ${({$palette:o})=>o.placeholder};
    }

    /*
        Убирает браузерные стрелочки вверх/вниз
        у инпута с типом number
    */

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
    }

    &[type='number'] {
        -moz-appearance: textfield;
    }

    /* 
        Если пользователь заполнил поле при помощи браузерного автокомплита, то меняется цвет фона и шрифта
        Чтобы этого не происходило существует этот хак
    */

    &:-webkit-autofill,
    &:-webkit-autofill:hover,
    &:-webkit-autofill:focus {
        transition:
            background-color 0s 600000s,
            color 0s 600000s !important;
    }

    ${p}
`,c=d(s);export{c as W,d as g};
