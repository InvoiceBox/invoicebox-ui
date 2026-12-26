import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{u as d}from"./index-BYldf_Bj.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";const m={title:"hooks/useInputFocus",tags:["autodocs"]},e={render:()=>{const{inFocus:u,handleBlur:t,handleFocus:c}=d();return n.jsxs("div",{children:[n.jsx("input",{placeholder:"focus me",onBlur:t,onFocus:c}),n.jsx("div",{children:n.jsx("code",{children:JSON.stringify({inFocus:u},null,2)})})]})}};var o,s,r;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  render: () => {
    const {
      inFocus,
      handleBlur,
      handleFocus
    } = useInputFocus();
    return <div>
                <input placeholder="focus me" onBlur={handleBlur} onFocus={handleFocus} />
                <div>
                    <code>{JSON.stringify({
            inFocus
          }, null, 2)}</code>
                </div>
            </div>;
  }
}`,...(r=(s=e.parameters)==null?void 0:s.docs)==null?void 0:r.source}}};const h=["Default"];export{e as Default,h as __namedExportsOrder,m as default};
