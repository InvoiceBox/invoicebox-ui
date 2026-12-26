import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{b as n}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as t}from"./index-CbE3Tmn1.js";const a={xxs:"0 4px",xs:"4px 6px"},p=n.div`
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: ${({$size:e})=>a[e]};
    color: ${({$color:e})=>e};
    background-color: ${({$backgroundColor:e})=>e};
    border-radius: 6px;
    white-space: nowrap;
`,d=({label:e,bgColor:s,color:i,size:o="xs"})=>r.jsx(p,{$color:i,$backgroundColor:s,$size:o,children:typeof e=="string"?r.jsx(t,{variant:"smallMedium",children:e}):e});d.__docgenInfo={description:"",methods:[],displayName:"Chip",props:{label:{required:!0,tsType:{name:"union",raw:"string | ReactNode",elements:[{name:"string"},{name:"ReactNode"}]},description:""},color:{required:!0,tsType:{name:"string"},description:""},bgColor:{required:!0,tsType:{name:"string"},description:""},size:{required:!1,tsType:{name:"union",raw:"'xxs' | 'xs'",elements:[{name:"literal",value:"'xxs'"},{name:"literal",value:"'xs'"}]},description:"",defaultValue:{value:"'xs'",computed:!1}}}};export{d as C};
