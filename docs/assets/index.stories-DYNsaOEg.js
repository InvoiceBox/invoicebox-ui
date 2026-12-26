import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-BioFo8Zg.js";import"./index-yBjzXJbu.js";const l=(a=!1)=>{const[s,t]=i.useState(a),u=i.useCallback(()=>{t(!0)},[]),b=i.useCallback(()=>{t(!1)},[]),g=i.useCallback(()=>t(m=>!m),[]);return{isLoadingSubmit:s,startLoadingSubmit:u,endLoadingSubmit:b,toggleLoadingSubmit:g}},p={title:"hooks/useLoadingSubmit",tags:["autodocs"]},o={render:()=>{const{isLoadingSubmit:a,toggleLoadingSubmit:s,startLoadingSubmit:t,endLoadingSubmit:u}=l();return n.jsxs("div",{children:[n.jsxs("div",{children:["isLoadingSubmit: ",a.toString()]}),n.jsx("button",{type:"button",onClick:s,children:"Toggle loading submit"}),n.jsx("button",{type:"button",onClick:t,children:"Start loading submit"}),n.jsx("button",{type:"button",onClick:u,children:"End loading submit"})]})}};var e,d,r;o.parameters={...o.parameters,docs:{...(e=o.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: () => {
    const {
      isLoadingSubmit,
      toggleLoadingSubmit,
      startLoadingSubmit,
      endLoadingSubmit
    } = useLoadingSubmit();
    return <div>
                <div>isLoadingSubmit: {isLoadingSubmit.toString()}</div>
                <button type={'button'} onClick={toggleLoadingSubmit}>
                    Toggle loading submit
                </button>
                <button type={'button'} onClick={startLoadingSubmit}>
                    Start loading submit
                </button>
                <button type={'button'} onClick={endLoadingSubmit}>
                    End loading submit
                </button>
            </div>;
  }
}`,...(r=(d=o.parameters)==null?void 0:d.docs)==null?void 0:r.source}}};const k=["Default"];export{o as Default,k as __namedExportsOrder,p as default};
