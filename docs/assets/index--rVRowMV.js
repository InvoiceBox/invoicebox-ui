import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{r as a}from"./index-BioFo8Zg.js";import{b as o}from"./styled-components.browser.esm-Bej0aRk6.js";import{C as q}from"./index-BCEpCmWs.js";import{S as O}from"./index-DwmWT_at.js";import{u as I}from"./index-C1XDYX3E.js";import{F as A}from"./index-Btr2PhUJ.js";import{A as L}from"./index-CiFCyd49.js";import{D as M}from"./index-zjtp_6al.js";import{S as W}from"./index-POm48AoB.js";import{u as D}from"./useComponentPalette-Cjn5AXdO.js";const R=o.div`
    position: relative;
`,$=o.button`
    display: flex;
    align-items: center;
    gap: 2px;
    pointer-events: auto;
    background: transparent;
    border: none;
    cursor: pointer;
    height: 24px;
`,E=o.div`
    display: flex;
    align-items: stretch;
    flex-direction: column;
    pointer-events: auto;
`,F=o.div`
    border-bottom: 1px solid ${({$palette:s})=>s.border};
    width: 100%;
`;class H{isSearchMatchOption(l,n){return n.toLowerCase().includes(l.trim().toLowerCase())}}const K=new H,P=({value:s,onChange:l,options:n,placeholder:x,disabled:c=!1,selectedLabel:y,buttonAriaLabelPrefix:u="Код страны",...C})=>{const d=a.useId(),m=D("countrySelect"),[i,f]=a.useState(!1),[p,g]=a.useState(""),r=a.useMemo(()=>n.find(e=>e.value===s),[n,s]),w=a.useCallback(()=>{g("")},[]),h=a.useCallback(()=>{f(!1)},[]),S=a.useCallback(()=>{f(e=>!e)},[]),b=a.useRef(null),j=I(h,[b]),v=a.useMemo(()=>r?[r,...n.filter(e=>e!==r)]:n,[r,n]),k=a.useMemo(()=>v.filter(e=>K.isSearchMatchOption(p,e.label)),[p,v]),T=e=>{l(e),h()};return t.jsxs(R,{ref:j,children:[t.jsxs($,{type:"button",onClick:S,disabled:c,"aria-label":r?`${u}: ${r.label}`:u,"aria-haspopup":"listbox","aria-expanded":i,"aria-controls":i?d:void 0,children:[(r==null?void 0:r.flag)&&t.jsx(A,{isSmall:!1,flag:r.flag}),!c&&t.jsx(L,{isOpen:i})]}),t.jsx(M,{ref:b,isOpen:i,onCloseTransitionEnd:w,zIndex:6,isAutoPosition:!0,...C,children:t.jsxs(E,{children:[t.jsx(F,{$palette:m,children:t.jsx(O,{onChange:g,placeholder:x,hasBorder:!1,value:p})}),t.jsx(W,{maxHeight:192,children:t.jsx("div",{role:"listbox",id:d,"aria-label":u,children:k.map(e=>t.jsx(q,{palette:m,countryLabel:e.label,onSelect:T,selectedLabel:y,value:e.value,isSelected:e===r,description:e.description,hint:e.hint,flag:e.flag},e.value))})})]})})]})};P.__docgenInfo={description:"",methods:[],displayName:"CountrySelect",props:{value:{required:!0,tsType:{name:"string",raw:"TOption['value']"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: TOption['value']) => void",signature:{arguments:[{type:{name:"string",raw:"TOption['value']"},name:"value"}],return:{name:"void"}}},description:""},options:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    value: string;
    label: string;
    description: string;
    flag?: TFlagKey;
    hint?: string;
}`,signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"flag",value:{name:"unknown[number]",raw:"(typeof flagKeys)[number]",required:!1}},{key:"hint",value:{name:"string",required:!1}}]}}],raw:"TOption[]"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},buttonAriaLabelPrefix:{required:!1,tsType:{name:"string"},description:`Только для скринридеров, на экране не выводится: начало aria-label кнопки выбора страны.
Итоговое имя — «<buttonAriaLabelPrefix>: <название выбранной страны>», например
«Код страны: Россия». Кнопка показывает только флаг, без имени её не понять (WCAG 4.1.2).`,defaultValue:{value:"'Код страны'",computed:!1}}}};export{P as C};
