import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{b as n}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as i}from"./index-CbE3Tmn1.js";import{C as l}from"./index-D619EAaP.js";import{u as c}from"./useComponentPalette-Cjn5AXdO.js";const u=n.div`
    display: flex;
    gap: 8px;
    align-items: center;
    border-bottom: 1px solid ${({$borderColor:e})=>e};
    padding: 28px 16px 8px;
`,m=n.button`
    width: 36px;
    height: 36px;
    background: transparent;
    border: none;
    cursor: pointer;
    outline: none;
    color: inherit;
`,b=n.button`
    background: transparent;
    border: none;
    cursor: pointer;
    outline: none;
    padding: 0;
    white-space: nowrap;
    color: ${({$color:e})=>e};
`,x=n(i)`
    flex: 1;
    ${({$isCentered:e})=>e&&"text-align: center;"}
    color: ${({$color:e})=>e};
    text-overflow: ellipsis;
    overflow: hidden;
    white-space: nowrap;
`,g=n.button`
    background: transparent;
    border: none;
    cursor: pointer;
    outline: none;
    color: ${({$color:e})=>e};

    &:disabled {
        opacity: 0.4;
    }
`,h=({onClose:e,label:s,onSubmit:a,isSubmitDisabled:p,closeLabel:o,submitLabel:d})=>{const t=c("drawerHeader");return r.jsxs(u,{$borderColor:t.border,children:[o?r.jsx(b,{type:"button",onClick:e,$color:t.applyButton,children:r.jsx(i,{variant:"headline6",children:o})}):r.jsx(m,{type:"button",onClick:e,children:r.jsx(l,{})}),r.jsx(x,{$color:t.headLabel,variant:"headline3",$isCentered:!!o,children:s}),a&&r.jsx(g,{disabled:p,onClick:a,type:"button",$color:t.applyButton,children:r.jsx(i,{variant:"headline6",children:d||"Готово"})})]})};h.__docgenInfo={description:"",methods:[],displayName:"DrawerHeader",props:{onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onSubmit:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},label:{required:!0,tsType:{name:"string"},description:""},isSubmitDisabled:{required:!1,tsType:{name:"boolean"},description:""},closeLabel:{required:!1,tsType:{name:"string"},description:""},submitLabel:{required:!1,tsType:{name:"string"},description:""}}};export{h as D};
