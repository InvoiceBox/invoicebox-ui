import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{b as c}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as g}from"./index-CbE3Tmn1.js";import{S as f,I as b}from"./index-DNzha7dt.js";import{u as L}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./index-53DfKgwZ.js";import"./reducedMotion-d68R7A6t.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const x=c(g)`
    padding-left: 20px;
    padding-right: 12px;
    padding-top: ${({$paddingTop:e})=>e}px;
    padding-bottom: ${({$paddingBottom:e})=>e}px;
    color: ${({$color:e})=>e};
`,n=({label:e,value:i,size:s="M"})=>{const{paddingBottom:p,paddingTop:d,variant:m}=f[s],u=L("readOnlyLabelValueField");return t.jsx(b,{label:e,children:t.jsx(x,{$color:u.value,$paddingTop:d,$paddingBottom:p,variant:m,children:i})})};n.__docgenInfo={description:"",methods:[],displayName:"ReadOnlyLabelValueField",props:{label:{required:!0,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:"",defaultValue:{value:"'M'",computed:!1}}}};const j={title:"common/ReadOnlyLabelValueField",component:n,tags:["autodocs"]},a={args:{label:"Label",value:"Value",size:"L"}};var o,r,l;a.parameters={...a.parameters,docs:{...(o=a.parameters)==null?void 0:o.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    value: 'Value',
    size: 'L'
  }
}`,...(l=(r=a.parameters)==null?void 0:r.docs)==null?void 0:l.source}}};const F=["Default"];export{a as Default,F as __namedExportsOrder,j as default};
