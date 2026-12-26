import{j as d}from"./jsx-runtime-Cf8x2fCZ.js";import{M as n,S as w}from"./index-DNzha7dt.js";import{r as h}from"./index-BioFo8Zg.js";import{b as g}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as M}from"./index-CbE3Tmn1.js";import{r as y}from"./reducedMotion-d68R7A6t.js";import{u as $}from"./useComponentPalette-Cjn5AXdO.js";const b=g(M)`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    ${({$multiline:e})=>e?"bottom: 0;":""}
    padding-left: ${({$paddingLeft:e})=>e}px;
    padding-right: ${({$paddingRight:e})=>e}px;
    padding-top: ${({$paddingTop:e})=>e}px;
    pointer-events: none;
    z-index: 1;
    display: flex;
    align-items: flex-start;
    overflow: hidden;
    opacity: ${({$visible:e})=>e?1:0};
    transform: translateY(${({$visible:e})=>e?"0px":"-6px"});
    transition:
        opacity 0.15s ease,
        transform 0.15s ease;
    color: ${({$color:e})=>e};
    ${y}
`,q=g.span`
    min-width: 0;
    overflow: hidden;
    ${({$multiline:e})=>e?`
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    `:`
        text-overflow: ellipsis;
        white-space: nowrap;
    `}
`,L=g.span`
    color: ${({$color:e})=>e};
    margin-left: 4px;
    flex-shrink: 0;
`,x=({visible:e,paddingLeft:a=20,paddingRight:r=12,paddingTop:i,size:p,required:l=!1,multiline:s=!1,children:u})=>{const m=$("pureInput"),c=$("inputLabel");return d.jsxs(b,{variant:n[p].variant,$visible:e,$paddingLeft:a,$paddingRight:r,$paddingTop:i,$color:m.placeholder,$multiline:s,children:[d.jsx(q,{$multiline:s,children:u}),l&&d.jsx(L,{$color:c.error,children:"*"})]})};x.__docgenInfo={description:"",methods:[],displayName:"ModernPlaceholder",props:{visible:{required:!0,tsType:{name:"boolean"},description:""},paddingLeft:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"20",computed:!1}},paddingRight:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"12",computed:!1}},paddingTop:{required:!0,tsType:{name:"number"},description:""},size:{required:!0,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},multiline:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const V=({inFocus:e,useModernStyles:a,label:r,size:i,placeholder:p,isHaveValue:l,required:s,conditionHideModernPlaceholder:u=!1,paddingRight:m,multiline:c=!1})=>{const o=l||e||u,t=a&&!i?"L":i||"M",T=h.useMemo(()=>a?o?r:void 0:r,[a,o,r]),v=h.useMemo(()=>a?o&&r?n[t]:{...n[t],paddingTop:n[t].$placeholderPaddingTop,paddingBottom:n[t].$placeholderPaddingTop}:w[t],[a,o,t,r]),f=h.useMemo(()=>p||r,[r,p]),P=a&&f&&d.jsx(x,{visible:!o,paddingTop:n[t].$placeholderPaddingTop,paddingRight:m,size:t,required:s,multiline:c,children:f});return{inputLabel:T,paddingAndVariantOptions:v,modernInputPlaceholder:f,isHideModernPlaceholder:o,modernPlaceholder:P,fieldSize:t}};export{x as M,V as u};
