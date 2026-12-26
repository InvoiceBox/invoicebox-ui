import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{b as s}from"./styled-components.browser.esm-Bej0aRk6.js";import{u as d}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const p=s.div`
    display: flex;
    align-items: center;
    gap: 12px;
    height: 18px;
    padding: 6px;
`,m=s.div`
    background-color: ${({$defaultColor:o})=>o};

    @keyframes colorChange {
        0%,
        100% {
            background-color: ${({$defaultColor:o})=>o};
        }
        33% {
            background-color: ${({$activeColor:o})=>o};
        }
        66% {
            background-color: ${({$defaultColor:o})=>o};
        }
    }

    width: 6px;
    height: 6px;
    border-radius: 50%;
    animation: colorChange 3s infinite;

    &:nth-child(2) {
        animation-delay: 1s;
    }

    &:nth-child(3) {
        animation-delay: 2s;
    }
`,l=new Array(3).fill("").map((o,a)=>a),c=()=>{const o=d("pointsLoader");return e.jsx(p,{children:l.map(a=>e.jsx(m,{$activeColor:o.active,$defaultColor:o.default},a))})};c.__docgenInfo={description:"",methods:[],displayName:"PointsLoader"};const $={title:"common/PointsLoader",component:c,tags:["autodocs"]},t={args:{}};var r,n,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  args: {}
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};const k=["Default"];export{t as Default,k as __namedExportsOrder,$ as default};
