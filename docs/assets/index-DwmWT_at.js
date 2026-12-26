import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{r as o}from"./index-BioFo8Zg.js";import{b as L}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as P}from"./reducedMotion-d68R7A6t.js";import{I as T}from"./index-DNzha7dt.js";import{P as w}from"./index-nRroRP29.js";import{u as z}from"./index-BYldf_Bj.js";import{S as B}from"./index--57qILNB.js";import{R as V}from"./index-CeaqXQde.js";import{u as E}from"./useInputStyles-OWZiQS2t.js";import{u as N}from"./useComponentPalette-Cjn5AXdO.js";const X=L.span`
    position: absolute;
    right: 20px;
    bottom: ${({$useModernStyles:e})=>e?"50%":"calc(50% - 5px)"};
    transform: translateY(50%);
    display: flex;
    align-content: center;
    justify-content: center;
    opacity: ${({$inFocus:e})=>e?1:.5};
    transition: all 0.2s ease-in-out 0s;
    color: ${({$palette:e})=>e.icon};
    ${P}
`,u=o.forwardRef(({name:e,onFocus:c,onBlur:m,onChange:n,placeholder:r,hasBorder:d,value:s,autoFocus:f,isOnlyNumbers:I,maxLength:g,size:h,useModernStyles:t=!1,id:b},v)=>{const{inFocus:i,handleFocus:x,handleBlur:j}=z({onFocus:c,onBlur:m}),y=o.useId(),l=b??y,R=N("searchInput"),{inputLabel:p,paddingAndVariantOptions:$,modernPlaceholder:F,fieldSize:S}=E({isHaveValue:!!s,useModernStyles:t,size:h,label:r,inFocus:i,placeholder:r,paddingRight:56}),k=o.useCallback(()=>{n("")},[n]),q=o.useCallback(C=>{n(C.target.value)},[n]);return a.jsxs(T,{useModernStyles:t,size:S,label:t?p:void 0,htmlFor:l,children:[F,a.jsx(w,{ref:v,id:l,"aria-label":t&&p?void 0:r,paddingRight:56,hasBorder:d,onChange:q,placeholder:t?void 0:r,value:s,onFocus:x,onBlur:j,inFocus:i,autoFocus:f,name:e,maxLength:g,isOnlyNumbers:I,...$,useModernStyles:t}),a.jsx(X,{$inFocus:i,$palette:R,$useModernStyles:t,children:s?a.jsx(V,{onClick:k}):a.jsx(B,{})})]})});u.displayName="SearchInput";u.__docgenInfo={description:"",methods:[],displayName:"SearchInput",props:{value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""},useModernStyles:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};export{u as S};
