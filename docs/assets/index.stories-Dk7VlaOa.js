import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as q}from"./index-BioFo8Zg.js";import{b as o}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as I}from"./index-CbE3Tmn1.js";import{D as L}from"./index-BVunWtoY.js";import{S as P}from"./index-POm48AoB.js";import{S as C}from"./index-D9DKF3JX.js";import{u as M}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./index-53DfKgwZ.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./reducedMotion-d68R7A6t.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const W=o.div`
    padding: 32px 0 36px;
`,_=o.div`
    padding: 8px 16px;
`,$=o.button`
    width: 100%;
    background: transparent;
    border: none;
    cursor: pointer;
    outline: none;
    color: inherit;
    &:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
`,F=o.div`
    height: 380px;
`,J=o.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 8px 16px;
`,B=o(I)`
    padding: 8px 16px 0 16px;
    text-align: center;
    color: ${({$color:t})=>t};
`,H=new Array(4).fill(C),c=({isOpen:t,onClose:i,options:r,renderOption:l,onChange:s,isLoadingOptions:E,promptMessage:m,searchInputField:S,onOpenEnd:A})=>{const N=M("entityAutocompleteOptionsDrawer"),R=q.useCallback(n=>{const a=JSON.parse(n.currentTarget.dataset.index),b=r[a];s(b.value,b),i()},[i,s,r]),x=E&&r.length===0;return e.jsx(L,{isOpen:t,onClose:i,isPadding:!1,onOpenEnd:A,children:e.jsxs(W,{children:[e.jsx(_,{children:S}),e.jsx(F,{children:e.jsxs(P,{maxHeight:380,children:[m&&e.jsx(B,{$color:N.prompt,variant:"bodyMRegular",children:m}),x&&e.jsx(J,{children:H.map((n,a)=>e.jsx(n,{height:"64px"},a))}),!x&&!m&&r.map((n,a)=>e.jsx($,{tabIndex:-1,type:"button",disabled:n.isDisabled,onClick:R,"data-index":JSON.stringify(a),children:l(n)},`${n.value}${a}`))]})})]})})};c.__docgenInfo={description:"",methods:[],displayName:"EntityAutocompleteOptionsDrawer",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ value: string; entity: TEntity; isDisabled?: boolean }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"entity",value:{name:"TEntity",required:!0}},{key:"isDisabled",value:{name:"boolean",required:!1}}]}}],raw:"Array<TOption<TEntity>>"},description:""},renderOption:{required:!0,tsType:{name:"signature",type:"function",raw:"(option: TOption<TEntity>) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:"{ value: string; entity: TEntity; isDisabled?: boolean }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"entity",value:{name:"TEntity",required:!0}},{key:"isDisabled",value:{name:"boolean",required:!1}}]}},name:"option"}],return:{name:"ReactNode"}}},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, option?: TOption<TEntity>) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"signature",type:"object",raw:"{ value: string; entity: TEntity; isDisabled?: boolean }",signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"entity",value:{name:"TEntity",required:!0}},{key:"isDisabled",value:{name:"boolean",required:!1}}]}},name:"option"}],return:{name:"void"}}},description:""},isLoadingOptions:{required:!0,tsType:{name:"boolean"},description:""},searchInputField:{required:!0,tsType:{name:"ReactNode"},description:""},promptMessage:{required:!1,tsType:{name:"string"},description:""}}};const pe={title:"common/EntityAutocompleteOptionsDrawer",component:c,tags:["autodocs"],parameters:{layout:"centered"},argTypes:{onChange:{action:"onChange"}}};function g(t){const[i,r]=q.useState(!1),l=()=>r(!1),s=()=>r(!0);return e.jsxs("div",{children:[e.jsx("button",{type:"button",onClick:s,children:"Open"}),e.jsx(c,{...t,isOpen:i,onClose:l})]})}const y={isLoadingOptions:!1,searchValue:"1234",searchInputField:e.jsx("div",{children:" Input here "}),renderOption:t=>e.jsxs("div",{children:[" ",t.entity.name," "]}),options:[{value:"1",entity:{id:"1",name:"Name one"}},{value:"2",entity:{id:"2",name:"Name two"},isDisabled:!0},{value:"3",entity:{id:"3",name:"Name three"}}]},p={args:y,render:g},d={args:{...y,isLoadingOptions:!0},render:g},u={args:{...y,promptMessage:"PromptMessage"},render:g};var v,h,f;p.parameters={...p.parameters,docs:{...(v=p.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: commonArgs,
  render: Render
}`,...(f=(h=p.parameters)==null?void 0:h.docs)==null?void 0:f.source}}};var T,O,j;d.parameters={...d.parameters,docs:{...(T=d.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    ...commonArgs,
    isLoadingOptions: true
  },
  render: Render
}`,...(j=(O=d.parameters)==null?void 0:O.docs)==null?void 0:j.source}}};var k,w,D;u.parameters={...u.parameters,docs:{...(k=u.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    ...commonArgs,
    promptMessage: 'PromptMessage'
  },
  render: Render
}`,...(D=(w=u.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};const de=["Default","Loading","PromptMessage"];export{p as Default,d as Loading,u as PromptMessage,de as __namedExportsOrder,pe as default};
