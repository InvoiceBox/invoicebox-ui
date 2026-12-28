import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{r as n}from"./index-BioFo8Zg.js";import{a as he}from"./index-44zVqsza.js";import{u as be}from"./index-C1XDYX3E.js";import{u as ve}from"./index-BYldf_Bj.js";import{l as o}from"./logic-PZ8iGZzI.js";import{b}from"./styled-components.browser.esm-Bej0aRk6.js";import{b as xe}from"./index-53DfKgwZ.js";import{I as Ce}from"./index-DNzha7dt.js";import{P as Te}from"./index-nRroRP29.js";import{C as ke}from"./index-Cn1ROqnJ.js";import{D as ye}from"./index-zjtp_6al.js";import{C as De}from"./index-BPj1cA6T.js";import{T as Me}from"./index-CYbclEXe.js";import{M as Se}from"./index-DSEqWxYg.js";import{u as we}from"./useInputStyles-OWZiQS2t.js";import{g as je}from"./getLabelText-Cr0zvsX0.js";import{u as Ae}from"./useComponentPalette-Cjn5AXdO.js";import{u as qe}from"./index-C8ri01RD.js";import{T as N}from"./index-CbE3Tmn1.js";/* empty css                 */import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./reducedMotion-d68R7A6t.js";import"./styles-CD2TDyID.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./index-POm48AoB.js";import"./warning-C20GYw-A.js";import"./index-BXaK3yzr.js";import"./index-BVunWtoY.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./index-C6Uoqf36.js";import"./index-DPGXufSl.js";import"./index-D619EAaP.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const Re=b.div`
    position: relative;
`,He=b.div`
    position: relative;
`,Ie=b.div`
    position: absolute;
    right: 12px;
    top: 0;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    cursor: pointer;
    color: ${({$color:e})=>e};
`,Ve=b.div`
    display: flex;
    align-items: flex-start;
    border-bottom: 1px solid ${({$dividerColor:e})=>e};
`,$e=b.div`
    padding: 16px;

    border-right: 1px solid ${({$dividerColor:e})=>e};

    @media ${xe.sm} {
        padding: 15px;
    }
`,Le=b.div`
    display: flex;
    justify-content: flex-end;
    padding: 12px 16px;
    gap: 8px;
`,Y=b.button`
    height: 36px;
    padding: 8px 16px;
    border-radius: 50px;
    display: flex;
    justify-content: center;
    align-items: center;
    border: none;
    cursor: pointer;
    outline: none;
    color: ${({$color:e})=>e};
    background-color: ${({$bgColor:e})=>e};

    &:hover {
        opacity: ${({disabled:e})=>e?1:.8};
    }

    &:disabled {
        background-color: ${({$disabledBgColor:e})=>e};
        cursor: not-allowed;
    }
`,Be=e=>{const a=n.useRef(null),[u,C]=n.useState(0),h=()=>{var v;(v=a.current)!=null&&v.offsetHeight&&setTimeout(()=>{var m;return C(((m=a.current)==null?void 0:m.offsetHeight)||0)},0)};return n.useEffect(()=>{h()},[e]),{calendarRef:a,timePickerHeight:u,handleTimePickerSetHeight:h}},Fe=null,Oe=e=>{const[a,u]=n.useState(o.valueToString(e,!0));return n.useEffect(()=>{a&&e===Fe&&u("")},[e]),[a,u]},q=({onChange:e,value:a,hasError:u,name:C,onBlur:h,onFocus:v,label:m,minDate:T,maxDate:k,size:Q,dropdownProps:U,placeholder:R,saveLabel:Z,cancelLabel:ee,required:H=!1,useModernStyles:M=!1,id:te})=>{const d=Ae("dateTimeInput"),ne=n.useRef(null),p=n.useMemo(()=>a?o.dropSeconds(a):null,[a==null?void 0:a.getTime()]),r=n.useMemo(()=>T?o.dropSeconds(T):void 0,[T==null?void 0:T.getTime()]),s=n.useMemo(()=>k?o.dropSeconds(k):void 0,[k==null?void 0:k.getTime()]),ie=n.useId(),I=te??ie,V=qe(),g=!0,[x,$]=n.useState(!1),[t,S]=n.useState(p),[w,f]=Oe(p),y=n.useCallback(()=>$(!1),[]),D=n.useCallback(()=>{S(p),y()},[y,p]),L=n.useCallback(()=>x?D():$(!0),[D,x]),B=n.useRef(null),oe=be(D,[B]),{calendarRef:ae,handleTimePickerSetHeight:re,timePickerHeight:se}=Be(x),{inFocus:A,handleFocus:le,handleBlur:F}=ve({onFocus:v,onBlur:h}),{inputLabel:O,paddingAndVariantOptions:ue,modernPlaceholder:de,fieldSize:ce}=we({isHaveValue:!!w,useModernStyles:M,size:Q,label:m,inFocus:A,placeholder:R,conditionHideModernPlaceholder:x,required:H,paddingRight:44}),me=n.useCallback(l=>{f(l.target.value)},[f]),pe=n.useCallback(l=>{F(l);const c=o.stringToDate(w,g);if(!o.isValid(c)||!o.isBetweenMinAndMax(c,r,s)){f(o.valueToString(p,g));return}f(o.valueToString(c,g)),e(c),S(c)},[F,s,r,e,f,w,p,g]),P=n.useCallback(l=>{const[c,ge]=t?o.getHoursAndMinutesFromDate(t):[0,0],fe=o.addHoursAndMinutesToDate(l,c,ge);S(fe)},[t]),E=n.useCallback(l=>{if(t){const c=o.addHoursAndMinutesToDate(t,l[0],l[1]);S(c)}},[t]),W=n.useCallback(()=>{const l=t;if(!o.isValid(l)||!o.isBetweenMinAndMax(l,r,s)){f(o.valueToString(p,g));return}f(o.valueToString(l,g)),e(l),y()},[t,y,s,r,e,f,p,g]),_=t&&s&&t.getFullYear()===s.getFullYear()&&t.getMonth()===s.getMonth()&&t.getDate()===s.getDate()?[s.getHours(),s.getMinutes()]:void 0,z=t&&r&&t.getFullYear()===r.getFullYear()&&t.getMonth()===r.getMonth()&&t.getDate()===r.getDate()?[r.getHours(),r.getMinutes()]:void 0;return i.jsxs(Re,{ref:V?void 0:oe,children:[i.jsx(Ce,{inFocus:A,label:O,required:H,useModernStyles:M,size:ce,htmlFor:I,children:i.jsxs(He,{children:[de,i.jsx(Te,{id:I,"aria-label":O?void 0:je(m),onClick:L,ref:ne,hasError:u,inFocus:A,name:C,placeholder:M?void 0:R||o.getPlaceholder(g),onFocus:le,onBlur:pe,value:w,onChange:me,paddingRight:44,useModernStyles:M,...ue}),i.jsx(Ie,{onClick:L,$color:d.icon,children:i.jsx(ke,{})})]})}),V?i.jsx(Se,{isOpen:x,onClose:D,calendarDropdownValue:t,onCalendarChange:P,onSubmit:W,afterSubmit:y,maxDate:s,minDate:r,onTimeChange:E,maxTime:_,minTime:z}):i.jsxs(ye,{ref:B,isOpen:x,isAutoPosition:!0,role:"dialog",...U,children:[i.jsxs(Ve,{$dividerColor:d.divider,children:[i.jsx($e,{ref:ae,$dividerColor:d.divider,children:i.jsx(De,{value:t,onChange:P,minDate:r,maxDate:s,onActiveStartDateChange:re})}),i.jsx(Me,{value:[(t==null?void 0:t.getHours())||0,(t==null?void 0:t.getMinutes())||0],onChange:E,height:se,maxTime:_,minTime:z})]}),i.jsxs(Le,{children:[i.jsx(Y,{type:"button",$bgColor:d.cancelButton,$disabledBgColor:d.disabledButton,$color:d.buttonLabel,onClick:D,children:i.jsx(N,{variant:"buttonM",children:ee||"Закрыть"})}),i.jsx(Y,{type:"button",$bgColor:d.applyButton,$disabledBgColor:d.disabledButton,$color:d.buttonLabel,onClick:W,disabled:!t||!o.isBetweenMinAndMax(t,r,s),children:i.jsx(N,{variant:"buttonM",children:Z||"Сохранить"})})]})]})]})};q.__docgenInfo={description:"",methods:[],displayName:"DateTimeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: Date) => void",signature:{arguments:[{type:{name:"Date"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},dropdownProps:{required:!1,tsType:{name:"Pick",elements:[{name:"signature",type:"object",raw:`{
    children: ReactNode;
    isOpen: boolean;
    isAutoPosition?: boolean;
    positionVertical?: number;
    positionLeft?: string;
    positionRight?: string;
    minWidth?: string;
    width?: string;
    zIndex?: number;
    onCloseTransitionEnd?: () => void;
    /** Позволяет закрыть список, когда поле целиком ушло из видимой области. */
    onAnchorHidden?: () => void;
    isTopPosition?: boolean;
    usePadding?: boolean;
    // ARIA-роль контейнера поповера: задаётся местом использования
    // (например, "dialog" для календаря; "listbox" требует ролей на опциях)
    role?: string;
}`,signature:{properties:[{key:"children",value:{name:"ReactNode",required:!0}},{key:"isOpen",value:{name:"boolean",required:!0}},{key:"isAutoPosition",value:{name:"boolean",required:!1}},{key:"positionVertical",value:{name:"number",required:!1}},{key:"positionLeft",value:{name:"string",required:!1}},{key:"positionRight",value:{name:"string",required:!1}},{key:"minWidth",value:{name:"string",required:!1}},{key:"width",value:{name:"string",required:!1}},{key:"zIndex",value:{name:"number",required:!1}},{key:"onCloseTransitionEnd",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}},{key:"onAnchorHidden",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1},description:"Позволяет закрыть список, когда поле целиком ушло из видимой области."},{key:"isTopPosition",value:{name:"boolean",required:!1}},{key:"usePadding",value:{name:"boolean",required:!1}},{key:"role",value:{name:"string",required:!1}}]}},{name:"union",raw:"'isAutoPosition' | 'positionLeft' | 'positionRight' | 'positionVertical'",elements:[{name:"literal",value:"'isAutoPosition'"},{name:"literal",value:"'positionLeft'"},{name:"literal",value:"'positionRight'"},{name:"literal",value:"'positionVertical'"}]}],raw:`Pick<
    TDropdownProps,
    'isAutoPosition' | 'positionLeft' | 'positionRight' | 'positionVertical'
>`},description:""},saveLabel:{required:!1,tsType:{name:"string"},description:""},cancelLabel:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},useModernStyles:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""}}};const wt={title:"form/DateTimeInput",component:q,tags:["autodocs"]},Pe=e=>{const{minDate:a,maxDate:u}=e,[C,h]=n.useState(null),v=n.useCallback(m=>{h(m),he("change")(m)},[]);return i.jsxs(i.Fragment,{children:[i.jsx(q,{...e,maxDate:u?new Date(u):void 0,minDate:a?new Date(a):void 0,value:C,onChange:v}),i.jsx("button",{type:"button",onClick:()=>h(null),children:"Reset"})]})},G=new Date,Ee=G.setDate(G.getDate()+29),We={hasError:!1,label:"Label",minDate:new Date,maxDate:Ee,useModernStyles:!0},j={args:We,render:Pe};var X,J,K;j.parameters={...j.parameters,docs:{...(X=j.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: COMMON_ARGS,
  render: Component
}`,...(K=(J=j.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};const jt=["Default"];export{j as Default,jt as __namedExportsOrder,wt as default};
