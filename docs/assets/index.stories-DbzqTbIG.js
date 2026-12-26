import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-BioFo8Zg.js";import{S as Z,I as K}from"./index-DNzha7dt.js";import{P as X}from"./index-nRroRP29.js";import{g as H}from"./styles-CD2TDyID.js";import{b as p}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as C}from"./index-CbE3Tmn1.js";import{C as O}from"./index-C8LZUiYv.js";import{u as G}from"./index-BYldf_Bj.js";import{u as w}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./reducedMotion-d68R7A6t.js";import"./index-53DfKgwZ.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const P=({children:s,...o})=>r.jsx("div",{...o,style:{overflow:"hidden"},children:s}),J=H(P),Q=p.div`
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
`,U=p.div`
    width: auto;
    display: flex;
    align-items: center;
    gap: 12px;
`,Y=p.button`
    background: transparent;
    border: none;
    cursor: pointer;
`,ee=p.div`
    display: flex;
    align-items: center;
    gap: 6px;
`,te=p.button`
    display: flex;
    justify-content: center;
    align-items: center;
    background: transparent;
    border: none;
    cursor: pointer;
    outline: none;
    color: inherit;
    padding: 0;
`;P.__docgenInfo={description:"",methods:[],displayName:"Wrapper",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""}}};const R=({color:s})=>r.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"16",height:"16",viewBox:"0 0 16 16",fill:"none",children:[r.jsx("path",{d:"M11.3307 4.6665L4.66406 11.3332L11.3307 4.6665Z",fill:s}),r.jsx("path",{d:"M11.3307 11.3332L4.66406 4.6665L11.3307 11.3332Z",fill:s}),r.jsx("path",{d:"M11.3307 4.6665L4.66406 11.3332M11.3307 11.3332L4.66406 4.6665",stroke:s,strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round"})]});R.__docgenInfo={description:"",methods:[],displayName:"CrossIcon",props:{color:{required:!0,tsType:{name:"string"},description:""}}};const b=({hasError:s=!1,size:o="M",label:u,value:t,onChange:I,palette:S,saveLabel:M})=>{const m=i.useRef(null),[a,l]=i.useState(""),{inFocus:T,handleFocus:q,handleBlur:A}=G(),j=i.useId(),g=i.useRef(null),_=w("pureInput"),h=w("tagsInput",S),{paddingBottom:E,paddingTop:$}=Z[o],d=()=>{m.current&&clearInterval(m.current)},f=e=>{I(t!=null&&t.includes(e)?t:[...t||[],e]),l("")},y=e=>{m.current=setTimeout(()=>{f(e)},3e3)},F=e=>{l(e.target.value),d(),e.target.value&&y(e.target.value)},W=e=>{if(e.key==="Backspace"&&a===""&&(t!=null&&t.length)){e.preventDefault();const n=t[t.length-1];l(n),x(n),y(n)}},x=e=>{const n=t==null?void 0:t.filter(z=>z!==e);I(n!=null&&n.length?n:void 0)},V=e=>{const n=e.relatedTarget;e.currentTarget.contains(n)||(A(e),d(),e.target.value&&f(e.target.value))},N=e=>{var n;q(e),(n=g.current)==null||n.focus()},D=e=>{d(),l(e),x(e),y(e)},v=()=>{var e;d(),f(a),(e=g.current)==null||e.focus()};return r.jsx(K,{label:u,htmlFor:j,children:r.jsx(J,{$palette:_,$hasBorder:!0,$paddingLeft:18,$paddingRight:18,$borderRadius:10,$paddingTop:$,$paddingBottom:E,$hasError:s,$inFocus:T,onBlur:V,onFocus:N,tabIndex:-1,children:r.jsxs(Q,{children:[t==null?void 0:t.map((e,n)=>r.jsx(O,{label:r.jsxs(ee,{children:[r.jsx(C,{variant:"labelsHintsBold",onClick:()=>D(e),children:e}),r.jsx(te,{type:"button",onClick:()=>x(e),children:r.jsx(R,{color:h.chipColor})})]}),color:h.chipColor,bgColor:h.chipBg},e+n)),r.jsxs(U,{children:[r.jsx(X,{id:j,ref:g,hasBorder:T,paddingBottom:0,paddingRight:0,paddingTop:0,paddingLeft:4,borderRadius:6,value:a,onChange:F,onKeyDown:W}),!!a.length&&(t!=null&&t.length?!t.includes(a):!0)&&r.jsx(Y,{type:"button",onClick:v,children:r.jsx(C,{variant:"captionRegular",children:M})})]})]})})})};b.__docgenInfo={description:"",methods:[],displayName:"TagsInput",props:{hasError:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},saveLabel:{required:!0,tsType:{name:"string"},description:""},value:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"Array<string>"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value?: Array<string>) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"string"}],raw:"Array<string>"},name:"value"}],return:{name:"void"}}},description:""},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:"",defaultValue:{value:"'M'",computed:!1}},palette:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
    chipColor: string;
    chipBg: string;
}`,signature:{properties:[{key:"chipColor",value:{name:"string",required:!0}},{key:"chipBg",value:{name:"string",required:!0}}]}}],raw:"Partial<TTagsInputPalette>"},description:""}}};const xe={title:"form/TagsInput",component:b,tags:["autodocs"]},re=s=>{const[o,u]=i.useState();return r.jsx(b,{...s,value:o,onChange:u})},c={args:{size:"M",label:"Label",hasError:!1,saveLabel:"Сохранить"},render:re};var B,L,k;c.parameters={...c.parameters,docs:{...(B=c.parameters)==null?void 0:B.docs,source:{originalSource:`{
  args: {
    size: 'M',
    label: 'Label',
    hasError: false,
    saveLabel: 'Сохранить'
  },
  render: Component
}`,...(k=(L=c.parameters)==null?void 0:L.docs)==null?void 0:k.source}}};const be=["Default"];export{c as Default,be as __namedExportsOrder,xe as default};
