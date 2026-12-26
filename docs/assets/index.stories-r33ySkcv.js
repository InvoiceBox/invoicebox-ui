import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{r as n}from"./index-BioFo8Zg.js";import{a as he}from"./index-44zVqsza.js";import{u as be}from"./index-C1XDYX3E.js";import{u as ve}from"./index-BYldf_Bj.js";import{l as o}from"./logic-PZ8iGZzI.js";import{b}from"./styled-components.browser.esm-Bej0aRk6.js";import{b as xe}from"./index-53DfKgwZ.js";import{I as Ce}from"./index-DNzha7dt.js";import{P as Te}from"./index-nRroRP29.js";import{C as ke}from"./index-Cn1ROqnJ.js";import{D as ye}from"./index-zjtp_6al.js";import{C as De}from"./index-BPj1cA6T.js";import{T as Me}from"./index-CYbclEXe.js";import{M as Se}from"./index-DSEqWxYg.js";import{u as we}from"./useInputStyles-OWZiQS2t.js";import{u as je}from"./useComponentPalette-Cjn5AXdO.js";import{u as Ae}from"./index-C8ri01RD.js";import{T as N}from"./index-CbE3Tmn1.js";/* empty css                 */import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./reducedMotion-d68R7A6t.js";import"./styles-CD2TDyID.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./index-POm48AoB.js";import"./warning-C20GYw-A.js";import"./index-BXaK3yzr.js";import"./index-BVunWtoY.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./index-C6Uoqf36.js";import"./index-DPGXufSl.js";import"./index-D619EAaP.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const qe=b.div`
    position: relative;
`,Re=b.div`
    position: relative;
`,He=b.div`
    position: absolute;
    right: 12px;
    top: 0;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    cursor: pointer;
    color: ${({$color:e})=>e};
`,Ie=b.div`
    display: flex;
    align-items: flex-start;
    border-bottom: 1px solid ${({$dividerColor:e})=>e};
`,Ve=b.div`
    padding: 16px;

    border-right: 1px solid ${({$dividerColor:e})=>e};

    @media ${xe.sm} {
        padding: 15px;
    }
`,$e=b.div`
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
`,Be=e=>{const a=n.useRef(null),[u,C]=n.useState(0),h=()=>{var v;(v=a.current)!=null&&v.offsetHeight&&setTimeout(()=>{var d;return C(((d=a.current)==null?void 0:d.offsetHeight)||0)},0)};return n.useEffect(()=>{h()},[e]),{calendarRef:a,timePickerHeight:u,handleTimePickerSetHeight:h}},Le=null,Fe=e=>{const[a,u]=n.useState(o.valueToString(e,!0));return n.useEffect(()=>{a&&e===Le&&u("")},[e]),[a,u]},q=({onChange:e,value:a,hasError:u,name:C,onBlur:h,onFocus:v,label:d,minDate:T,maxDate:k,size:Q,dropdownProps:U,placeholder:R,saveLabel:Z,cancelLabel:ee,required:H=!1,useModernStyles:M=!1,id:te})=>{const c=je("dateTimeInput"),ne=n.useRef(null),p=n.useMemo(()=>a?o.dropSeconds(a):null,[a==null?void 0:a.getTime()]),r=n.useMemo(()=>T?o.dropSeconds(T):void 0,[T==null?void 0:T.getTime()]),s=n.useMemo(()=>k?o.dropSeconds(k):void 0,[k==null?void 0:k.getTime()]),ie=n.useId(),I=te??ie,V=Ae(),g=!0,[x,$]=n.useState(!1),[t,S]=n.useState(p),[w,f]=Fe(p),y=n.useCallback(()=>$(!1),[]),D=n.useCallback(()=>{S(p),y()},[y,p]),B=n.useCallback(()=>x?D():$(!0),[D,x]),L=n.useRef(null),oe=be(D,[L]),{calendarRef:ae,handleTimePickerSetHeight:re,timePickerHeight:se}=Be(x),{inFocus:A,handleFocus:le,handleBlur:F}=ve({onFocus:v,onBlur:h}),{inputLabel:O,paddingAndVariantOptions:ue,modernPlaceholder:de,fieldSize:ce}=we({isHaveValue:!!w,useModernStyles:M,size:Q,label:d,inFocus:A,placeholder:R,conditionHideModernPlaceholder:x,required:H,paddingRight:44}),me=n.useCallback(l=>{f(l.target.value)},[f]),pe=n.useCallback(l=>{F(l);const m=o.stringToDate(w,g);if(!o.isValid(m)||!o.isBetweenMinAndMax(m,r,s)){f(o.valueToString(p,g));return}f(o.valueToString(m,g)),e(m),S(m)},[F,s,r,e,f,w,p,g]),P=n.useCallback(l=>{const[m,ge]=t?o.getHoursAndMinutesFromDate(t):[0,0],fe=o.addHoursAndMinutesToDate(l,m,ge);S(fe)},[t]),E=n.useCallback(l=>{if(t){const m=o.addHoursAndMinutesToDate(t,l[0],l[1]);S(m)}},[t]),W=n.useCallback(()=>{const l=t;if(!o.isValid(l)||!o.isBetweenMinAndMax(l,r,s)){f(o.valueToString(p,g));return}f(o.valueToString(l,g)),e(l),y()},[t,y,s,r,e,f,p,g]),_=t&&s&&t.getFullYear()===s.getFullYear()&&t.getMonth()===s.getMonth()&&t.getDate()===s.getDate()?[s.getHours(),s.getMinutes()]:void 0,z=t&&r&&t.getFullYear()===r.getFullYear()&&t.getMonth()===r.getMonth()&&t.getDate()===r.getDate()?[r.getHours(),r.getMinutes()]:void 0;return i.jsxs(qe,{ref:V?void 0:oe,children:[i.jsx(Ce,{inFocus:A,label:O,required:H,useModernStyles:M,size:ce,htmlFor:I,children:i.jsxs(Re,{children:[de,i.jsx(Te,{id:I,"aria-label":d&&!O?d:void 0,onClick:B,ref:ne,hasError:u,inFocus:A,name:C,placeholder:M?void 0:R||o.getPlaceholder(g),onFocus:le,onBlur:pe,value:w,onChange:me,paddingRight:44,useModernStyles:M,...ue}),i.jsx(He,{onClick:B,$color:c.icon,children:i.jsx(ke,{})})]})}),V?i.jsx(Se,{isOpen:x,onClose:D,calendarDropdownValue:t,onCalendarChange:P,onSubmit:W,afterSubmit:y,maxDate:s,minDate:r,onTimeChange:E,maxTime:_,minTime:z}):i.jsxs(ye,{ref:L,isOpen:x,isAutoPosition:!0,role:"dialog",...U,children:[i.jsxs(Ie,{$dividerColor:c.divider,children:[i.jsx(Ve,{ref:ae,$dividerColor:c.divider,children:i.jsx(De,{value:t,onChange:P,minDate:r,maxDate:s,onActiveStartDateChange:re})}),i.jsx(Me,{value:[(t==null?void 0:t.getHours())||0,(t==null?void 0:t.getMinutes())||0],onChange:E,height:se,maxTime:_,minTime:z})]}),i.jsxs($e,{children:[i.jsx(Y,{type:"button",$bgColor:c.cancelButton,$disabledBgColor:c.disabledButton,$color:c.buttonLabel,onClick:D,children:i.jsx(N,{variant:"buttonM",children:ee||"Закрыть"})}),i.jsx(Y,{type:"button",$bgColor:c.applyButton,$disabledBgColor:c.disabledButton,$color:c.buttonLabel,onClick:W,disabled:!t||!o.isBetweenMinAndMax(t,r,s),children:i.jsx(N,{variant:"buttonM",children:Z||"Сохранить"})})]})]})]})};q.__docgenInfo={description:"",methods:[],displayName:"DateTimeInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: Date) => void",signature:{arguments:[{type:{name:"Date"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},dropdownProps:{required:!1,tsType:{name:"Pick",elements:[{name:"signature",type:"object",raw:`{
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
>`},description:""},saveLabel:{required:!1,tsType:{name:"string"},description:""},cancelLabel:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},useModernStyles:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""}}};const Mt={title:"form/DateTimeInput",component:q,tags:["autodocs"]},Oe=e=>{const{minDate:a,maxDate:u}=e,[C,h]=n.useState(null),v=n.useCallback(d=>{h(d),he("change")(d)},[]);return i.jsxs(i.Fragment,{children:[i.jsx(q,{...e,maxDate:u?new Date(u):void 0,minDate:a?new Date(a):void 0,value:C,onChange:v}),i.jsx("button",{type:"button",onClick:()=>h(null),children:"Reset"})]})},G=new Date,Pe=G.setDate(G.getDate()+29),Ee={hasError:!1,label:"Label",minDate:new Date,maxDate:Pe,useModernStyles:!0},j={args:Ee,render:Oe};var X,J,K;j.parameters={...j.parameters,docs:{...(X=j.parameters)==null?void 0:X.docs,source:{originalSource:`{
  args: COMMON_ARGS,
  render: Component
}`,...(K=(J=j.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};const St=["Default"];export{j as Default,St as __namedExportsOrder,Mt as default};
