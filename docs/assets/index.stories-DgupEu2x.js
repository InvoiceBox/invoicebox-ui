import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{u as m}from"./index-DHdyZnyj.js";import{A as i}from"./index-BRJAXbsw.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./index-C8ri01RD.js";import"./index-53DfKgwZ.js";import"./index-BVunWtoY.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./reducedMotion-d68R7A6t.js";import"./index-CbE3Tmn1.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";import"./index-DPLPHNW3.js";import"./index-C1XDYX3E.js";const S={title:"common/AdaptiveModalDrawer",component:i,tags:["autodocs"]},r={args:{},render:function(s){const[p,a,d]=m(!1);return o.jsxs("div",{children:[o.jsx("button",{type:"button",onClick:a,children:"Open"}),o.jsx(i,{...s,onClose:d,isOpen:p,children:o.jsx("div",{style:{padding:24},children:"Модалка на десктопе, шторка на мобильном"})})]})}};var e,t,n;r.parameters={...r.parameters,docs:{...(e=r.parameters)==null?void 0:e.docs,source:{originalSource:`{
  args: {},
  render: function Render(args) {
    const [isOpen, open, close] = useModal(false);
    return <div>
                <button type="button" onClick={open}>
                    Open
                </button>
                <AdaptiveModalDrawer {...args} onClose={close} isOpen={isOpen}>
                    <div style={{
          padding: 24
        }}>Модалка на десктопе, шторка на мобильном</div>
                </AdaptiveModalDrawer>
            </div>;
  }
}`,...(n=(t=r.parameters)==null?void 0:t.docs)==null?void 0:n.source}}};const q=["Default"];export{r as Default,q as __namedExportsOrder,S as default};
