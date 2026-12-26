import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{r,R as $}from"./index-BioFo8Zg.js";import{a as d}from"./index-44zVqsza.js";import{b as j}from"./styled-components.browser.esm-Bej0aRk6.js";import{I as ee}from"./index-DNzha7dt.js";import{P as te}from"./index-nRroRP29.js";import{u as ne}from"./index-BYldf_Bj.js";import{u as ae}from"./useInputStyles-OWZiQS2t.js";import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./index-CbE3Tmn1.js";import"./index-53DfKgwZ.js";import"./reducedMotion-d68R7A6t.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";import"./styles-CD2TDyID.js";const re=j.div`
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    justify-content: center;
    align-items: center;
`,se=j.div`
    position: relative;
`,oe=()=>{const e=r.useRef(null),[s,o]=r.useState(0);return r.useLayoutEffect(()=>{const t=e.current;if(!t)return;const l=()=>o(t.getBoundingClientRect().width);l();const n=new ResizeObserver(l);return n.observe(t),()=>n.disconnect()},[]),{ref:e,width:s}},le=12,ie=8,m=$.forwardRef(({hasError:e=!1,onFocus:s,onBlur:o,value:t,onChange:l,label:n,name:z,maxLength:f,disabled:h,placeholder:g,paddingRight:x,type:B,children:v,size:P,isOnlyNumbers:V,autoFocus:_,element:b="input",rows:N,required:y=!1,useModernStyles:i=!1,id:A,inputMode:D,readOnly:H,autoComplete:M},O)=>{const{inFocus:p,handleFocus:W,handleBlur:k}=ne({onFocus:s,onBlur:o}),G=r.useId(),I=A??G,{ref:X,width:L}=oe(),Y=L?L+le+ie:x,{inputLabel:F,paddingAndVariantOptions:J,modernPlaceholder:K,fieldSize:Q}=ae({isHaveValue:!!t,useModernStyles:i,size:P,label:n,inFocus:p,placeholder:g,required:y,paddingRight:Y,multiline:b==="textarea"}),U=r.useCallback(Z=>{l(Z.target.value.slice(0,f??1/0))},[l,f]);return a.jsx(ee,{inFocus:p,label:F,disabled:h,required:y,size:Q,useModernStyles:i,htmlFor:I,children:a.jsxs(se,{children:[K,a.jsx(te,{id:I,"aria-label":n&&!F?n:void 0,ref:O,name:z,disabled:h,hasError:e,inFocus:p,onFocus:W,onBlur:k,value:t,onChange:U,placeholder:i?void 0:g,paddingRight:x,type:B,isOnlyNumbers:V,autoFocus:_,element:b,rows:N,useModernStyles:i,inputMode:D,readOnly:H,autoComplete:M,...J}),v&&a.jsx(re,{ref:X,children:v})]})})});m.displayName="TextInput";m.__docgenInfo={description:"",methods:[],displayName:"TextInput",props:{value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},maxLength:{required:!1,tsType:{name:"number"},description:""},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},element:{required:!1,tsType:{name:"union",raw:"'input' | 'textarea'",elements:[{name:"literal",value:"'input'"},{name:"literal",value:"'textarea'"}]},description:"",defaultValue:{value:"'input'",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},hasError:{defaultValue:{value:"false",computed:!1},required:!1},useModernStyles:{defaultValue:{value:"false",computed:!1},required:!1}}};const Ee={title:"form/TextInput",component:m,tags:["autodocs"]},q=e=>{const[s,o]=r.useState("");return a.jsx(m,{...e,value:s,onChange:o})},u={args:{hasError:!1,label:"Label",name:"name",onBlur:d("blur"),onFocus:d("focus"),maxLength:30,placeholder:"Placeholder",disabled:!1,children:a.jsx("div",{children:"Children"}),size:"L",autoFocus:!1,useModernStyles:!0},render:q},c={args:{hasError:!1,label:"Комментарий",name:"comment",onBlur:d("blur"),onFocus:d("focus"),maxLength:500,placeholder:"Введите комментарий введите комментарий введите комментарий введите комментарий введите комментарий введите комментарий введите комментарий",disabled:!1,size:"L",autoFocus:!1,useModernStyles:!0,element:"textarea",rows:4},render:q};var T,C,E;u.parameters={...u.parameters,docs:{...(T=u.parameters)==null?void 0:T.docs,source:{originalSource:`{
  args: {
    hasError: false,
    label: 'Label',
    name: 'name',
    onBlur: action('blur'),
    onFocus: action('focus'),
    maxLength: 30,
    placeholder: 'Placeholder',
    disabled: false,
    children: <div>Children</div>,
    size: 'L',
    autoFocus: false,
    useModernStyles: true
  },
  render: Component
}`,...(E=(C=u.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var R,S,w;c.parameters={...c.parameters,docs:{...(R=c.parameters)==null?void 0:R.docs,source:{originalSource:`{
  args: {
    hasError: false,
    label: 'Комментарий',
    name: 'comment',
    onBlur: action('blur'),
    onFocus: action('focus'),
    maxLength: 500,
    placeholder: 'Введите комментарий введите комментарий введите комментарий введите комментарий введите комментарий введите комментарий введите комментарий',
    disabled: false,
    size: 'L',
    autoFocus: false,
    useModernStyles: true,
    element: 'textarea',
    rows: 4
  },
  render: Component
}`,...(w=(S=c.parameters)==null?void 0:S.docs)==null?void 0:w.source}}};const Re=["Default","TextArea"];export{u as Default,c as TextArea,Re as __namedExportsOrder,Ee as default};
