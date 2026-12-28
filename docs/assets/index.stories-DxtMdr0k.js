import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as a}from"./index-BioFo8Zg.js";import{b as p}from"./styled-components.browser.esm-Bej0aRk6.js";import{A as ve}from"./index-Cyg32g_A.js";import{S as he}from"./index-D9DKF3JX.js";import{u as ye}from"./index-C8ri01RD.js";import{u as ge}from"./index-BYldf_Bj.js";import{u as xe}from"./index-C1XDYX3E.js";import{E as Oe}from"./index-qCDuW4Ny.js";import{I as ke,M as De,L as Te}from"./index-DNzha7dt.js";import{P as je}from"./index-nRroRP29.js";import{D as qe}from"./index-zjtp_6al.js";import{S as V}from"./index-POm48AoB.js";import{u as we,M as Ie}from"./useInputStyles-OWZiQS2t.js";import{g as Ae}from"./getLabelText-Cr0zvsX0.js";import{u as Se}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./index-CbE3Tmn1.js";import"./index-53DfKgwZ.js";import"./reducedMotion-d68R7A6t.js";import"./styles-CD2TDyID.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const Ce=p.div`
    position: relative;
    box-sizing: border-box;
    width: 100%;
`,Re=p.div`
    width: 100%;
    border-radius: ${({$usePadding:t})=>t?"12px":"none"};
    background-color: ${({$active:t,$hoverBg:s})=>t?s:"transparent"};
    &:hover {
        background-color: ${({$hoverBg:t})=>t};
    }
`,Le=p.div`
    padding: ${({$usePadding:t})=>t?"0 8px":"none"};
`,Ee=p.button`
    width: 100%;
    background: transparent;
    border: none;
    cursor: pointer;
    outline: none;
    color: inherit;
    padding: 0;
    &:disabled {
        opacity: 0.7;
        cursor: not-allowed;
    }
`,$e=p.div`
    position: absolute;
    height: 100%;
    width: 100%;
    pointer-events: none;
    display: flex;
    align-items: center;
`,Me=p.div`
    position: relative;
`,Ne=p.div`
    padding: 6px 12px;
`,S=()=>e.jsx(Ne,{children:e.jsx(he,{height:"20px"})}),Pe=294,K=a.forwardRef(({options:t,value:s,onChange:i,name:g,onBlur:x,onFocus:O,label:d,placeholder:C,disabled:k,renderOption:R,children:L,inputPaddingLeft:c,listHeight:E=Pe,hasError:U,isLoading:D,optionsLoader:Y,inputMaxLength:Z,isInputOnlyNumbers:Q=!1,size:ee,autoFocus:te,required:T=!1,readOnly:$,usePadding:v=!1,dropdownWidth:ne,useModernStyles:u=!1,isDropdownDisabled:ae=!1},oe)=>{const re=ye(),[j,M]=a.useState(!1),[r,m]=a.useState(-1),q=a.useId(),N=`${q}-listbox`,P=`${q}-input`,_=a.useRef(null),ie=Se("autocompleteDefaultOption"),{inFocus:w,handleFocus:W,handleBlur:se}=ge({onFocus:O,onBlur:x}),{inputLabel:F,paddingAndVariantOptions:le,isHideModernPlaceholder:pe,modernInputPlaceholder:B,fieldSize:I}=we({isHaveValue:!!s,useModernStyles:u,size:ee,label:d,inFocus:w,placeholder:C,required:T}),A=a.useCallback(()=>M(!0),[]),f=a.useCallback(()=>{M(!1),m(-1)},[]),H=a.useRef(null),de=xe(f,[H]),ue=a.useCallback(n=>{m(-1),i(n.target.value)},[i]),ce=a.useCallback(n=>{const o=JSON.parse(n.currentTarget.dataset.index),l=t[o];i(l.value,l),f()},[f,i,t]),me=a.useCallback(n=>{A(),W(n)},[A,W]),b=!ae&&j&&(!!t.length||!!D),fe=!!D&&t.length===0,z=n=>`${q}-option-${n}`;a.useEffect(()=>{var n;(n=_.current)==null||n.scrollIntoView({block:"nearest"})},[r]);const be=n=>{if(k||$)return;const o=t.length;switch(n.key){case"ArrowDown":n.preventDefault(),j?o&&m(l=>(l+1)%o):A();break;case"ArrowUp":n.preventDefault(),o&&m(l=>l<=0?o-1:l-1);break;case"Enter":b&&r>=0&&r<o&&!t[r].isDisabled&&(n.preventDefault(),i(t[r].value,t[r]),f());break;case"Escape":b&&(n.preventDefault(),f());break}};return e.jsxs(Ce,{ref:de,children:[e.jsx(ke,{inFocus:w,label:F,disabled:k,required:T,useModernStyles:u,size:I,left:u&&typeof c=="number"?c-Te:void 0,htmlFor:P,children:e.jsxs(Me,{children:[L?e.jsx($e,{children:L}):null,u&&B&&e.jsx(Ie,{visible:!pe,paddingLeft:typeof c=="number"?c:20,paddingTop:De[I].$placeholderPaddingTop,size:I,required:T,children:B}),e.jsx(je,{id:P,"aria-label":F?void 0:Ae(d),ref:oe,hasError:U,inFocus:w,value:s,onChange:ue,onFocus:me,onBlur:se,name:g,placeholder:u?void 0:C,disabled:k,paddingLeft:c,maxLength:Z,isOnlyNumbers:Q,autoFocus:te,readOnly:$,useModernStyles:u,onKeyDown:be,role:"combobox","aria-expanded":b,"aria-controls":b?N:void 0,"aria-autocomplete":"list","aria-activedescendant":b&&r>=0?z(r):void 0,...le})]})}),e.jsx(qe,{ref:H,isOpen:j&&(!!t.length||!!D),isAutoPosition:!0,width:ne||"100%",minWidth:re?"100%":"340px",usePadding:v,children:fe?e.jsx(V,{maxHeight:E,children:Y||e.jsxs(e.Fragment,{children:[e.jsx(S,{}),e.jsx(S,{}),e.jsx(S,{})]})}):e.jsx(V,{maxHeight:E,children:e.jsx("div",{role:"listbox",id:N,children:t.map((n,o)=>e.jsx(Le,{$usePadding:v,children:e.jsx(Re,{$hoverBg:ie.hoverBg,$usePadding:v,$active:o===r,children:e.jsx(Ee,{ref:o===r?_:void 0,id:z(o),role:"option","aria-selected":o===r,tabIndex:-1,type:"button",disabled:n.isDisabled,onClick:ce,onMouseEnter:()=>m(o),"data-index":JSON.stringify(o),children:R?R(n):e.jsx(ve,{usePadding:v,children:n.value})})})},`${n.value}${o}`))})})})]})});K.displayName="AutocompleteInner";const y=a.forwardRef((t,s)=>e.jsx(Oe,{children:e.jsx(K,{...t,ref:s})}));y.displayName="Autocomplete";y.__docgenInfo={description:"",methods:[],displayName:"Autocomplete",props:{value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string, option?: TOption) => void",signature:{arguments:[{type:{name:"string"},name:"value"},{type:{name:"signature",type:"object",raw:`{
    value: string;
    entity?: any;
    isDisabled?: boolean;
}`,signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"entity",value:{name:"any",required:!1}},{key:"isDisabled",value:{name:"boolean",required:!1}}]}},name:"option"}],return:{name:"void"}}},description:""},options:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    value: string;
    entity?: any;
    isDisabled?: boolean;
}`,signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"entity",value:{name:"any",required:!1}},{key:"isDisabled",value:{name:"boolean",required:!1}}]}}],raw:"TOption[]"},description:""},label:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},renderOption:{required:!1,tsType:{name:"signature",type:"function",raw:"(option: TOption) => ReactNode",signature:{arguments:[{type:{name:"signature",type:"object",raw:`{
    value: string;
    entity?: any;
    isDisabled?: boolean;
}`,signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"entity",value:{name:"any",required:!1}},{key:"isDisabled",value:{name:"boolean",required:!1}}]}},name:"option"}],return:{name:"ReactNode"}}},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},inputPaddingLeft:{required:!1,tsType:{name:"number"},description:""},inputMaxLength:{required:!1,tsType:{name:"number"},description:""},isInputOnlyNumbers:{required:!1,tsType:{name:"boolean"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:""},listHeight:{required:!1,tsType:{name:"number"},description:""},hasError:{required:!1,tsType:{name:"boolean"},description:""},isLoading:{required:!1,tsType:{name:"boolean"},description:""},optionsLoader:{required:!1,tsType:{name:"ReactNode"},description:""},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""},required:{required:!1,tsType:{name:"boolean"},description:""},usePadding:{required:!1,tsType:{name:"boolean"},description:""},dropdownWidth:{required:!1,tsType:{name:"string"},description:""},useModernStyles:{required:!1,tsType:{name:"boolean"},description:""},isDropdownDisabled:{required:!1,tsType:{name:"boolean"},description:""}}};const _e=[{label:"Option 1",value:"option-1"},{label:"Option 2",value:"option-2"},{label:"Option 3",value:"option-3",isDisabled:!0},{label:"Option 4",value:"option-4",isDisabled:!0},{label:"Option 5",value:"option-5"},{label:"Option 6",value:"option-6"},{label:"Option 7",value:"option-7"},{label:"Option 8",value:"option-8"},{label:"Option 9",value:"option-9"},{label:"Option 10",value:"option-10"},{label:"Option 11",value:"option-11"},{label:"Option 12",value:"option-12"}],ct={title:"form/Autocomplete/components/Autocomplete",component:y,tags:["autodocs"]},We=t=>{const{isCustomOptionRender:s}=t,[i,g]=a.useState(""),x=a.useMemo(()=>_e.filter(d=>d.value.includes(i)),[i]),O=a.useCallback(d=>e.jsxs("div",{style:{textAlign:"left",background:"#cfc",padding:5},children:["custom ",d.value]}),[]);return e.jsx(y,{...t,value:i,onChange:g,options:x,renderOption:s?O:void 0})},h={args:{label:"Label",placeholder:"Placeholder",disabled:!1,isCustomOptionRender:!1,children:"children",inputPaddingLeft:60,readOnly:!1,useModernStyles:!0},render:We};var X,G,J;h.parameters={...h.parameters,docs:{...(X=h.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    placeholder: 'Placeholder',
    disabled: false,
    isCustomOptionRender: false,
    children: 'children',
    inputPaddingLeft: 60,
    readOnly: false,
    useModernStyles: true
  },
  render: Component
}`,...(J=(G=h.parameters)==null?void 0:G.docs)==null?void 0:J.source}}};const mt=["Default"];export{h as Default,mt as __namedExportsOrder,ct as default};
