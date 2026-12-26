import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{b as r}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as o}from"./index-CbE3Tmn1.js";import{A as j}from"./index-Cyg32g_A.js";import{u as y}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./index-53DfKgwZ.js";import"./reducedMotion-d68R7A6t.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const f=r.div`
    display: flex;
    align-items: start;
    flex-direction: column;
    gap: 4px;
`,T=r.div`
    width: ${({$recalculateWidthAndBorder:t})=>t?"calc(100% - 14px)":"100%"};
    border-radius: ${({$recalculateWidthAndBorder:t})=>t?"12px":"none"};
    &:hover {
        background-color: ${({$hoverBg:t})=>t};
    }
`,A=r(o).attrs({element:"span"})`
    color: ${({$color:t})=>t};
`,c=r(o).attrs({element:"span"})`
    color: ${({$color:t})=>t};
`,p=r(o).attrs({element:"span"})`
    color: ${({$color:t})=>t};
`,O=r.span`
    margin-right: 20px;
`,$=r.div`
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 3px;
`,N=r.div`
    display: contents;
`,g=({name:t,registrationAddress:u,vatNumber:x,taxRegistrationReasonCode:i,tags:s,vatNumberLabel:v,taxRegistrationReasonCodeLabel:b})=>{const a=y("organizationAutocompleteItem");return e.jsx(T,{$hoverBg:a.hoverBg,children:e.jsx(j,{children:e.jsxs(f,{children:[e.jsx(A,{$color:a.title,variant:"bodyMRegular",children:t}),e.jsx(c,{$color:a.description,variant:"captionRegular",children:u}),e.jsxs(c,{$color:a.description,variant:"captionRegular",children:[e.jsxs(O,{children:[e.jsx(p,{$color:a.label,variant:"captionRegular",children:v})," ",x]}),i&&e.jsxs(e.Fragment,{children:[e.jsx(p,{$color:a.label,variant:"captionRegular",children:b})," ",i]})]}),s&&e.jsx($,{children:s.map((h,R)=>e.jsxs(N,{children:[" ",h," "]},R))})]})})})};g.__docgenInfo={description:"",methods:[],displayName:"OrganizationAutocompleteItem",props:{name:{required:!0,tsType:{name:"string"},description:""},registrationAddress:{required:!0,tsType:{name:"string"},description:""},vatNumber:{required:!0,tsType:{name:"string"},description:""},vatNumberLabel:{required:!0,tsType:{name:"string"},description:""},taxRegistrationReasonCodeLabel:{required:!0,tsType:{name:"string"},description:""},taxRegistrationReasonCode:{required:!1,tsType:{name:"string"},description:""},tags:{required:!1,tsType:{name:"Array",elements:[{name:"ReactNode"}],raw:"Array<ReactNode>"},description:""}}};const F={title:"form/Autocomplete/components/OrganizationAutocompleteItem",component:g,tags:["autodocs"]},n={args:{name:"ООО «Название организации»",registrationAddress:"Санкт-Петербург дом 30",vatNumber:"2323232323",vatNumberLabel:"ИНН",taxRegistrationReasonCodeLabel:"КПП",taxRegistrationReasonCode:"111111111",tags:[e.jsx("div",{children:"Tag1"}),e.jsx("div",{children:"Tag2"})]}};var d,l,m;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
  args: {
    name: 'ООО «Название организации»',
    registrationAddress: 'Санкт-Петербург дом 30',
    vatNumber: '2323232323',
    vatNumberLabel: 'ИНН',
    taxRegistrationReasonCodeLabel: 'КПП',
    taxRegistrationReasonCode: '111111111',
    // eslint-disable-next-line react/jsx-key
    tags: [<div>Tag1</div>, <div>Tag2</div>]
  }
}`,...(m=(l=n.parameters)==null?void 0:l.docs)==null?void 0:m.source}}};const P=["Default"];export{n as Default,P as __namedExportsOrder,F as default};
