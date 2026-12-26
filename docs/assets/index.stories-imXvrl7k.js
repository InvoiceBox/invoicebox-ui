import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{u as i}from"./index-DHdyZnyj.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";const m={title:"hooks/useModal",tags:["autodocs"]},t={render:()=>{const[r,l,p,u]=i();return o.jsxs("div",{children:[o.jsxs("p",{children:["is open modal: ",r]}),o.jsx("button",{type:"button",onClick:l,children:"Open"}),o.jsx("button",{type:"button",onClick:p,children:"Close"}),o.jsx("button",{type:"button",onClick:u,children:"Toggle"})]})}};var n,e,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => {
    const [isOpen, open, close, toggle] = useModal();
    return <div>
                <p>is open modal: {isOpen}</p>
                <button type={'button'} onClick={open}>
                    Open
                </button>
                <button type={'button'} onClick={close}>
                    Close
                </button>
                <button type={'button'} onClick={toggle}>
                    Toggle
                </button>
            </div>;
  }
}`,...(s=(e=t.parameters)==null?void 0:e.docs)==null?void 0:s.source}}};const g=["Default"];export{t as Default,g as __namedExportsOrder,m as default};
