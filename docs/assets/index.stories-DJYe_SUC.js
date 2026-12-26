import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{r as u}from"./index-BioFo8Zg.js";import{M as s,W as c}from"./index-BXaK3yzr.js";import"./index-yBjzXJbu.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./reducedMotion-d68R7A6t.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const M={title:"form/DateTimeInput/_components/MobileWheelPicker",component:s,tags:["autodocs"]},p=new Array(30).fill(0).map((l,e)=>({value:e,label:`Строка ${e}`})),r={args:{label:"Пример"},render:function(e){const[i,m]=u.useState(0);return t.jsx(s,{...e,children:t.jsx(c,{label:"Пример",options:p,value:i,onChange:m,width:140})})}};var o,a,n;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    label: 'Пример'
  },
  render: function Render(args) {
    const [value, setValue] = useState(0);
    return <MobileWheelPicker {...args}>
                <WheelColumn label={'Пример'} options={OPTIONS} value={value} onChange={setValue} width={140} />
            </MobileWheelPicker>;
  }
}`,...(n=(a=r.parameters)==null?void 0:a.docs)==null?void 0:n.source}}};const O=["Default"];export{r as Default,O as __namedExportsOrder,M as default};
