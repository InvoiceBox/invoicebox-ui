import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{u as f}from"./index-DHdyZnyj.js";import{M as d}from"./index-DPLPHNW3.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./index-C1XDYX3E.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./index-53DfKgwZ.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const _={title:"common/Modal",component:d,tags:["autodocs"]},n={args:{},render:function(t){const[r,s,i]=f(!1);return e.jsxs("div",{children:[e.jsx("button",{type:"button",onClick:s,children:"Open"}),e.jsx(d,{...t,onClose:i,isOpen:r,children:e.jsx("div",{style:{padding:24},children:"Content"})})]})}},o={args:{},render:function(t){const[r,s,i]=f(!1);return e.jsxs("div",{children:[e.jsx("button",{type:"button",onClick:s,children:"Open"}),e.jsx(d,{...t,onClose:i,isOpen:r,isExpandable:!0,width:600,overflow:"visible",children:e.jsx("div",{style:{width:600,flex:1,background:"#f2f4f6",borderRadius:20},children:e.jsx("div",{style:{padding:24,height:200},children:"Content"})})})]})}};var a,l,p;n.parameters={...n.parameters,docs:{...(a=n.parameters)==null?void 0:a.docs,source:{originalSource:`{
  args: {},
  render: function Render(args) {
    const [isOpen, open, close] = useModal(false);
    return <div>
                <button type="button" onClick={open}>
                    Open
                </button>
                <Modal {...args} onClose={close} isOpen={isOpen}>
                    <div style={{
          padding: 24
        }}>Content</div>
                </Modal>
            </div>;
  }
}`,...(p=(l=n.parameters)==null?void 0:l.docs)==null?void 0:p.source}}};var c,u,m;o.parameters={...o.parameters,docs:{...(c=o.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {},
  render: function Render(args) {
    const [isOpen, open, close] = useModal(false);
    return <div>
                <button type="button" onClick={open}>
                    Open
                </button>
                <Modal {...args} onClose={close} isOpen={isOpen} isExpandable width={600} overflow="visible">
                    <div style={{
          width: 600,
          flex: 1,
          background: '#f2f4f6',
          borderRadius: 20
        }}>
                        <div style={{
            padding: 24,
            height: 200
          }}>Content</div>
                    </div>
                </Modal>
            </div>;
  }
}`,...(m=(u=o.parameters)==null?void 0:u.docs)==null?void 0:m.source}}};const q=["Default","Expandable"];export{n as Default,o as Expandable,q as __namedExportsOrder,_ as default};
