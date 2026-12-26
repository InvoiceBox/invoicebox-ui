import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-BioFo8Zg.js";import{a as E}from"./index-44zVqsza.js";import{D as c}from"./index-BVunWtoY.js";import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./reducedMotion-d68R7A6t.js";import"./index-CbE3Tmn1.js";import"./index-53DfKgwZ.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const H={title:"common/Drawer",component:c,tags:["autodocs"]},l=()=>{const[o,a]=i.useState(0);return r.jsxs("div",{children:[o,r.jsx("button",{type:"button",onClick:()=>a(e=>e+1),children:"Increment"})]})};function m(o){const[a,e]=i.useState(!1),[O,p]=i.useState(!1);return r.jsxs("div",{children:[r.jsxs(c,{...o,onClose:()=>e(!1),isOpen:a,children:["Drawer 1 Content",r.jsx("button",{type:"button",onClick:()=>{p(!0),e(!1)},children:"Open drawer 2"}),r.jsx(l,{})]}),r.jsxs(c,{...o,onClose:()=>p(!1),isOpen:O,children:["Drawer 2 Content",r.jsx(l,{})]}),r.jsx("button",{type:"button",onClick:()=>e(!0),children:"Open drawer 1"})]})}const d={children:"Children",isErrorBorder:!1,onClose:E("close"),isPadding:!1,borderColor:void 0,overflow:"hidden"},t={args:d,render:m},s={args:{...d,title:"Title"},render:m},n={args:{...d,isErrorBorder:!0},render:m};var u,f,g;t.parameters={...t.parameters,docs:{...(u=t.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: commonArgs,
  render: Render
}`,...(g=(f=t.parameters)==null?void 0:f.docs)==null?void 0:g.source}}};var x,h,C;s.parameters={...s.parameters,docs:{...(x=s.parameters)==null?void 0:x.docs,source:{originalSource:`{
  args: {
    ...commonArgs,
    title: 'Title'
  },
  render: Render
}`,...(C=(h=s.parameters)==null?void 0:h.docs)==null?void 0:C.source}}};var j,w,D;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    ...commonArgs,
    isErrorBorder: true
  },
  render: Render
}`,...(D=(w=n.parameters)==null?void 0:w.docs)==null?void 0:D.source}}};const J=["Default","WithTitle","Error"];export{t as Default,n as Error,s as WithTitle,J as __namedExportsOrder,H as default};
