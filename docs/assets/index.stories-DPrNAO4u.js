import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{g as p,b as m}from"./styled-components.browser.esm-Bej0aRk6.js";import{b as c}from"./index-53DfKgwZ.js";import{u}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const l=m.div`
    background-color: ${({$palette:e})=>e.bg};
    position: relative;
    border-radius: 20px;
    padding: 30px;

    ${({$isTopLeftBorderRadius:e})=>!e&&p`
            border-top-left-radius: 0px;
        `}

    @media ${c.md} {
        padding: 16px;
    }
`,s=({children:e,isTopLeftBorderRadius:i=!0})=>{const n=u("bgCard");return r.jsx(l,{$palette:n,$isTopLeftBorderRadius:i,children:e})};s.__docgenInfo={description:"",methods:[],displayName:"BgCard",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},isTopLeftBorderRadius:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}}}};const R={title:"common/BgCard",component:s,tags:["autodocs"]},o={args:{children:r.jsxs(r.Fragment,{children:[r.jsx("div",{children:"Some children"}),r.jsx("div",{children:"Some children"})]}),isTopLeftBorderRadius:!0}};var t,d,a;o.parameters={...o.parameters,docs:{...(t=o.parameters)==null?void 0:t.docs,source:{originalSource:`{
  args: {
    children: <>
                <div>Some children</div>
                <div>Some children</div>
            </>,
    isTopLeftBorderRadius: true
  }
}`,...(a=(d=o.parameters)==null?void 0:d.docs)==null?void 0:a.source}}};const T=["Default"];export{o as Default,T as __namedExportsOrder,R as default};
