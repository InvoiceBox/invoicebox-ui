import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r}from"./index-BioFo8Zg.js";import{a as ee}from"./index-44zVqsza.js";import{b as h}from"./styled-components.browser.esm-Bej0aRk6.js";import{u as ne}from"./index-BYldf_Bj.js";import{I as te}from"./index-DNzha7dt.js";import{P as re}from"./index-nRroRP29.js";import{A as v}from"./index-CiFCyd49.js";import{u as se}from"./useInputStyles-OWZiQS2t.js";import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./index-CbE3Tmn1.js";import"./index-53DfKgwZ.js";import"./reducedMotion-d68R7A6t.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";import"./styles-CD2TDyID.js";import"./index-laXg9kQ2.js";import"./index-DVZecQqy.js";const ae=h.div`
    display: flex;
    flex-direction: column;
    position: absolute;
    height: 100%;
    justify-content: center;
    top: 0;
    right: 12px;
`,z=h.button`
    flex: 0 1 24px;
    min-height: 0;
    width: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    cursor: pointer;
    user-select: none;

    &:disabled {
        opacity: 0.4;
        cursor: default;
    }
`,oe=h.div`
    position: relative;
`,le=({max:n})=>{const t=r.useCallback(s=>s.replace(/[^0-9]/g,""),[]),a=r.useCallback(s=>s?Number(s)>n?String(n):s:"",[n]);return r.useMemo(()=>[t,a],[t,a])},ie=()=>{const n=r.useCallback(e=>e?Number(e):null,[]),t=r.useCallback(e=>e!==null?String(e):"",[]);return r.useMemo(()=>({normalizeTo:n,normalizeFrom:t}),[n,t])},ue=()=>{const n=r.useCallback(e=>e===null?1:e+1,[]),t=r.useCallback(e=>e===null||e===0?0:e-1,[]);return r.useMemo(()=>({increment:n,decrement:t}),[n,t])},ce=({max:n,value:t})=>{const a=r.useMemo(()=>t===n,[n,t]),e=r.useMemo(()=>t===0,[t]);return r.useMemo(()=>({isIncrementDisabled:a,isDecrementDisabled:e}),[a,e])},y=({value:n,onChange:t,max:a=1/0,upAndDown:e=!1,label:s,placeholder:x,hasError:q,onFocus:A,onBlur:L,name:T,size:P,useModernStyles:i=!1,id:S,disabled:u=!1,incrementButtonAriaLabel:E="Увеличить",decrementButtonAriaLabel:N="Уменьшить"})=>{const{inFocus:d,handleFocus:O,handleBlur:B}=ne({onFocus:A,onBlur:L}),_=r.useId(),c=S??_,{inputLabel:D,paddingAndVariantOptions:U,modernPlaceholder:K,fieldSize:R}=se({isHaveValue:typeof n=="number",useModernStyles:i,size:P,label:s,inFocus:d,placeholder:x}),I=le({max:a}),{normalizeFrom:X,normalizeTo:k}=ie(),{increment:C,decrement:w}=ue(),{isDecrementDisabled:H,isIncrementDisabled:W}=ce({max:a,value:n}),$=r.useCallback(l=>{const{value:J}=l.target,Q=I.reduce((Y,Z)=>Z(Y),J);t(k(Q))},[k,t,I]),p=r.useCallback(()=>{t(C(n))},[C,n,t]),f=r.useCallback(()=>{t(w(n))},[w,n,t]),b=u||W,g=u||H,G=r.useCallback(l=>{e&&(l.key==="ArrowUp"?(l.preventDefault(),b||p()):l.key==="ArrowDown"&&(l.preventDefault(),g||f()))},[f,p,g,b,e]),j=r.useCallback(l=>l.preventDefault(),[]);return o.jsx(te,{inFocus:d,label:D,useModernStyles:i,size:R,htmlFor:c,disabled:u,children:o.jsxs(oe,{children:[K,o.jsx(re,{id:c,"aria-label":s&&!D?s:void 0,name:T,hasError:q,inFocus:d,placeholder:i?void 0:x,onFocus:O,onBlur:B,value:X(n),onChange:$,onKeyDown:G,disabled:u,inputMode:"numeric",pattern:"[0-9]*",paddingRight:e?44:void 0,...U,useModernStyles:i}),e&&o.jsxs(ae,{children:[o.jsx(z,{type:"button",tabIndex:-1,"aria-label":E,"aria-controls":c,disabled:b,onMouseDown:j,onClick:p,children:o.jsx(v,{isOpen:!0,outterSize:12})}),o.jsx(z,{type:"button",tabIndex:-1,"aria-label":N,"aria-controls":c,disabled:g,onMouseDown:j,onClick:f,children:o.jsx(v,{isOpen:!1,outterSize:12})})]})]})})};y.__docgenInfo={description:"",methods:[],displayName:"PositiveIntegerInput",props:{value:{required:!0,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: number | null) => void",signature:{arguments:[{type:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},name:"value"}],return:{name:"void"}}},description:""},max:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"Infinity",computed:!0}},upAndDown:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},incrementButtonAriaLabel:{required:!1,tsType:{name:"string"},description:"Только для скринридеров и голосового управления, на экране не выводится: aria-label кнопки «вверх»",defaultValue:{value:"'Увеличить'",computed:!1}},decrementButtonAriaLabel:{required:!1,tsType:{name:"string"},description:"Только для скринридеров и голосового управления, на экране не выводится: aria-label кнопки «вниз»",defaultValue:{value:"'Уменьшить'",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""},useModernStyles:{defaultValue:{value:"false",computed:!1},required:!1},disabled:{defaultValue:{value:"false",computed:!1},required:!1}}};const Ae={title:"form/PositiveIntegerInput",component:y,tags:["autodocs"]},me=n=>{const[t,a]=r.useState(null),e=r.useCallback(s=>{a(s),ee("onChange")(s)},[]);return o.jsx(y,{...n,value:t,onChange:e})},m={args:{max:1e3,upAndDown:!0,label:"Label",placeholder:"Placeholder",hasError:!1},render:me};var F,M,V;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    max: 1000,
    upAndDown: true,
    label: 'Label',
    placeholder: 'Placeholder',
    hasError: false
  },
  render: Component
}`,...(V=(M=m.parameters)==null?void 0:M.docs)==null?void 0:V.source}}};const Le=["Default"];export{m as Default,Le as __namedExportsOrder,Ae as default};
