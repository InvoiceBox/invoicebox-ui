import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./index-BioFo8Zg.js";import{a as R}from"./index-44zVqsza.js";import{D as r}from"./index-zjtp_6al.js";import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./reducedMotion-d68R7A6t.js";import"./index-C1XDYX3E.js";import"./index-POm48AoB.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const L={title:"common/Dropdown",component:r,tags:["autodocs"]},p={isOpen:!1,positionVertical:5,positionLeft:"0px",positionRight:"auto",minWidth:"auto",width:"auto",zIndex:5,onCloseTransitionEnd:R("closeTransitionEnd"),children:Array(100).fill("children ").join(""),isTopPosition:!1},e={args:{...p,isAutoPosition:!1},render:t=>o.jsxs("div",{style:{position:"relative"},children:[o.jsx("div",{children:"parent"}),o.jsx(r,{...t})]})},s={args:{...p,isAutoPosition:!0},render:t=>o.jsxs("div",{children:["Дропдаун ниже ↓",o.jsxs("div",{style:{position:"relative",marginTop:"800px",marginBottom:"800px"},children:[o.jsx("div",{children:"parent"}),o.jsx(r,{...t})]})]})},A=t=>{const[i,f]=d.useState(!1),[a,y]=d.useState(!0);return o.jsxs("div",{style:{width:320},children:[a&&o.jsx("div",{style:{height:60},children:"Контент над полем (строка загрузки)"}),o.jsxs("div",{style:{position:"relative"},children:[o.jsx("div",{children:"parent (поле)"}),o.jsxs("button",{type:"button",onClick:()=>f(!i),children:[i?"Закрыть":"Открыть"," дропдаун"]})," ",o.jsxs("button",{type:"button",onClick:()=>y(!a),children:["Контент над полем: ",a?"скрыть":"показать"]}),o.jsx(r,{...t,isOpen:i})]})]})},n={args:{...p},render:t=>o.jsx(A,{...t})};var c,m,l;e.parameters={...e.parameters,docs:{...(c=e.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    ...args,
    isAutoPosition: false
  },
  render: props => <div style={{
    position: 'relative'
  }}>
            <div>parent</div>
            <Dropdown {...props} />
        </div>
}`,...(l=(m=e.parameters)==null?void 0:m.docs)==null?void 0:l.source}}};var u,v,x;s.parameters={...s.parameters,docs:{...(u=s.parameters)==null?void 0:u.docs,source:{originalSource:`{
  args: {
    ...args,
    isAutoPosition: true
  },
  render: props => <div>
            Дропдаун ниже ↓
            <div style={{
      position: 'relative',
      marginTop: '800px',
      marginBottom: '800px'
    }}>
                <div>parent</div>
                <Dropdown {...props} />
            </div>
        </div>
}`,...(x=(v=s.parameters)==null?void 0:v.docs)==null?void 0:x.source}}};var g,h,j;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    ...args
  },
  render: props => <RepositionOnContentResizeDemo {...props} />
}`,...(j=(h=n.parameters)==null?void 0:h.docs)==null?void 0:j.source}}};const V=["Default","AutoPosition","RepositionOnContentResize"];export{s as AutoPosition,e as Default,n as RepositionOnContentResize,V as __namedExportsOrder,L as default};
