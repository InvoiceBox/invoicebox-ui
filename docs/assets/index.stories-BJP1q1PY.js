import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{u as d,a as p,b as c,c as b}from"./index-C8ri01RD.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./index-53DfKgwZ.js";const T={title:"hooks/useMedia",tags:["autodocs"]},i={render:()=>{const o=d(),r=p(),n=c(),l=b();return e.jsxs("div",{children:[o&&e.jsx("div",{children:"mobile"}),r&&e.jsx("div",{children:"tablet"}),n&&e.jsx("div",{children:"large tablet"}),l&&e.jsx("div",{children:"mini laptop"})]})}};var s,t,a;i.parameters={...i.parameters,docs:{...(s=i.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const isMobile = useMobile();
    const isTablet = useTablet();
    const isLargeTablet = useLargeTablet();
    const isMiniLaptop = useMiniLaptop();
    return <div>
                {isMobile && <div>mobile</div>}
                {isTablet && <div>tablet</div>}
                {isLargeTablet && <div>large tablet</div>}
                {isMiniLaptop && <div>mini laptop</div>}
            </div>;
  }
}`,...(a=(t=i.parameters)==null?void 0:t.docs)==null?void 0:a.source}}};const g=["Default"];export{i as Default,g as __namedExportsOrder,T as default};
