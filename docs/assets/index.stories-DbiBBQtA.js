import{j as l}from"./jsx-runtime-Cf8x2fCZ.js";import{r as $}from"./index-BioFo8Zg.js";import{b as u}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as k}from"./reducedMotion-d68R7A6t.js";import{T as v}from"./index-CbE3Tmn1.js";import{u as w}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./index-53DfKgwZ.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const y=u.label`
    display: inline-flex;
    align-items: center;
    gap: 8px;
    box-sizing: border-box;
    color: ${({$color:e,$disabledColor:t,$disabled:r})=>r?t:e};
    cursor: ${({$disabled:e})=>e?"not-allowed":"pointer"};
`,a={small:{width:27,height:16,circleSize:14,labelVariant:"captionRegular",leftChecked:11,left:0,border:1},medium:{width:32.225,height:19.2,circleSize:16,labelVariant:"headline5Desktop",leftChecked:13,left:0,border:1.5}},C=u.input`
    position: relative;
    width: ${({$variant:e})=>a[e].width}px;
    height: ${({$variant:e})=>a[e].height}px;
    cursor: pointer;
    flex-shrink: 0;
    box-sizing: border-box;
    border: ${({$variant:e})=>a[e].border}px solid;
    border-color: rgba(0, 0, 0, 0);

    -webkit-appearance: none;
    box-shadow: none;

    background: ${({$palette:e,$alwaysHighlighted:t})=>t?e.activeBg:e.defaultBg};
    border-radius: 50px;

    &:after {
        content: '';
        display: block;
        position: absolute;
        left: ${({$variant:e})=>a[e].left}px;
        top: 50%;
        transform: translateY(-50%);

        width: ${({$variant:e})=>a[e].circleSize}px;
        height: ${({$variant:e})=>a[e].circleSize}px;
        border-radius: 50%;
        background-color: ${({$palette:e})=>e.circle};
        transition: all 0.2s ease-in-out 0s;
    }

    &:checked::after {
        left: ${({$variant:e})=>a[e].leftChecked}px;
    }

    &:checked {
        background: ${({$palette:e})=>e.activeBg};
    }

    &:disabled {
        cursor: not-allowed;
        border: ${({$variant:e})=>a[e].border}px solid
            ${({$palette:e})=>e.disabledBorder};
        background: white;

        &:after {
            box-shadow: 0 3px 8px rgba(0, 0, 0, 0.15);
        }
    }

    &:focus-visible {
        outline: 2px solid ${({$palette:e})=>e.activeBg};
        outline-offset: 2px;
    }

    ${k}
`,n=({checked:e,variant:t="small",label:r,onChange:m,disabled:s,alwaysHighlighted:b=!1,...g})=>{const i=w("toggle"),{labelVariant:h}=a[t],f=x=>{m(x.target.checked)};return l.jsxs(y,{$color:i.label,$disabled:s,$disabledColor:i.disabledLabel,children:[l.jsx(C,{$variant:t,$palette:i,$alwaysHighlighted:b,checked:e,onChange:f,type:"checkbox",role:"switch",disabled:s,...g}),r&&l.jsx(v,{variant:h,children:r})]})};n.__docgenInfo={description:"",methods:[],displayName:"Toggle",props:{onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: boolean) => void",signature:{arguments:[{type:{name:"boolean"},name:"value"}],return:{name:"void"}}},description:""},label:{required:!0,tsType:{name:"string"},description:""},variant:{required:!1,tsType:{name:"union",raw:"'small' | 'medium'",elements:[{name:"literal",value:"'small'"},{name:"literal",value:"'medium'"}]},description:"",defaultValue:{value:"'small'",computed:!1}},alwaysHighlighted:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};const D={title:"form/Toggle",component:n,tags:["autodocs"]},T=e=>{const[t,r]=$.useState(!1);return l.jsx(n,{...e,checked:t,onChange:r})},o={args:{label:"Label",variant:"small",disabled:!1},render:T};var d,c,p;o.parameters={...o.parameters,docs:{...(d=o.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    variant: 'small',
    disabled: false
  },
  render: Component
}`,...(p=(c=o.parameters)==null?void 0:c.docs)==null?void 0:p.source}}};const E=["Default"];export{o as Default,E as __namedExportsOrder,D as default};
