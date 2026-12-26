import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{r as h,R as g}from"./index-BioFo8Zg.js";import{T as $}from"./index-CbE3Tmn1.js";import{T as C}from"./index-DSSVu3gG.js";import{b as t}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as l}from"./reducedMotion-d68R7A6t.js";import{u as y}from"./useComponentPalette-Cjn5AXdO.js";const p=e=>r.jsx("svg",{width:"12",height:"11",viewBox:"0 0 12 11",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:r.jsx("path",{fillRule:"evenodd",clipRule:"evenodd",d:"M5.43158 10.0674C5.22406 10.3745 4.94736 10.5156 4.62744 10.5156C4.3075 10.5156 4.0481 10.3911 3.78006 10.0757L0.442444 6.19092C0.295471 6.0166 0.208984 5.79248 0.208984 5.58496C0.208984 5.14502 0.563507 4.82129 0.987183 4.82129C1.26389 4.82129 1.49734 4.9209 1.72217 5.19482L4.5842 8.63965L9.9624 0.430176C10.1526 0.147949 10.4034 0.00683594 10.6541 0.00683594C11.0778 0.00683594 11.4842 0.280762 11.4842 0.720703C11.4842 0.919922 11.3718 1.14404 11.2421 1.32666L5.43158 10.0674Z",fill:"white"})});p.__docgenInfo={description:"",methods:[],displayName:"CheckIcon"};const u="all .2s ease-in-out",v=4,k=t.div`
    display: inline-block;
    vertical-align: middle;
`,b=t.input`
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
`,x=t(p)`
    transition: ${u};
    ${l}
`,i=t.div`
    display: flex;
    align-items: center;
    justify-content: center;
    width: 16px;
    height: 16px;
    border-radius: ${v}px;
    transition: ${u};
    ${l}
`,R=(e,n,o)=>n?o?`background-color: ${e.disabledBg}; border: none`:`border: 1px solid ${e.disabledBorder}`:o?`background-color: ${e.checkedBg}; border: none`:`border: 1px solid ${e.borderDefault}`,w=(e,n,o)=>n?o?`background-color: ${e.disabledBg}; border: none`:`border: 1px solid ${e.disabledBg}`:o?`background-color: ${e.checkedHoverBg}; border: none`:`border: 1px solid ${e.borderHover}`,j=t.label`
    display: flex;
    align-items: center;
    grid-column-gap: 10px;
    user-select: none;
    width: fit-content;
    cursor: pointer;
    color: ${({$palette:e})=>e.labelColor};

    ${i} {
        ${({$checked:e,$disabled:n,$palette:o})=>R(o,n,e)};

        ${x} {
            opacity: ${({$checked:e})=>e?1:0};
        }
    }

    &:hover {
        ${i} {
            ${({$checked:e,$disabled:n,$palette:o})=>w(o,n,e)};
        }
    }

    ${b}:focus-visible + ${i} {
        outline: 2px solid ${({$palette:e})=>e.borderHover};
        outline-offset: 2px;
    }
`,m=({disabled:e=!1,className:n,checked:o=!1,disabledText:s,label:d,...a})=>{const f=y("checkbox"),c=h.useMemo(()=>r.jsxs(r.Fragment,{children:[r.jsx(b,{type:"checkbox",disabled:e,checked:o,...a}),r.jsx(i,{children:r.jsx(x,{})})]}),[o,e,a]);return r.jsxs(j,{$checked:o,$disabled:e,$palette:f,className:n,children:[r.jsx(k,{children:e&&s?r.jsx(C,{overlay:s,children:c}):c}),d&&r.jsx($,{variant:"bodyMRegular",children:d})]})};g.memo(m);m.__docgenInfo={description:"",methods:[],displayName:"Checkbox",props:{className:{required:!1,tsType:{name:"string"},description:""},checked:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"union",raw:"string | React.ReactNode",elements:[{name:"string"},{name:"ReactReactNode",raw:"React.ReactNode"}]},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},disabledText:{required:!1,tsType:{name:"string"},description:""}}};export{m as C};
