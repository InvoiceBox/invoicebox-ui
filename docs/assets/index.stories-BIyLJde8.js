import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{r as e}from"./index-BioFo8Zg.js";import{a as re}from"./index-44zVqsza.js";import{b}from"./styled-components.browser.esm-Bej0aRk6.js";import{b as se}from"./index-53DfKgwZ.js";import{l as a}from"./logic-PZ8iGZzI.js";import{u as le}from"./index-C1XDYX3E.js";import{u as ue}from"./index-BYldf_Bj.js";import{I as de}from"./index-DNzha7dt.js";import{P as pe}from"./index-nRroRP29.js";import{D as me}from"./index-zjtp_6al.js";import{D as ce}from"./index-BPj1cA6T.js";import{C as fe}from"./index-Cn1ROqnJ.js";import{M as ge}from"./index-B7txLzvz.js";import{u as ve}from"./useInputStyles-OWZiQS2t.js";import{g as he}from"./getLabelText-Cr0zvsX0.js";import{u as be}from"./useComponentPalette-Cjn5AXdO.js";import{u as Ce}from"./index-C8ri01RD.js";/* empty css                 */import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./index-CbE3Tmn1.js";import"./reducedMotion-d68R7A6t.js";import"./styles-CD2TDyID.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./index-POm48AoB.js";import"./warning-C20GYw-A.js";import"./index-DPGXufSl.js";import"./index-D619EAaP.js";import"./index-BVunWtoY.js";import"./index-NWaVJdeN.js";import"./index-qCDuW4Ny.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const ke=b.div`
    position: relative;
`,ye=b.div`
    position: relative;
`,xe=b.div`
    position: absolute;
    right: 12px;
    top: 0;
    height: 100%;
    display: flex;
    justify-content: center;
    flex-direction: column;
    cursor: pointer;
    color: ${({$palette:o})=>o.icon};
`,qe=b.div`
    padding: 16px;

    @media ${se.sm} {
        padding: 15px;
    }
`,P=({onChange:o,value:i,hasError:m,name:C,onBlur:c,onFocus:k,label:s,minDate:f,maxDate:g,size:z,dropdownProps:N,placeholder:T,useModernStyles:v=!1,required:R=!1,id:W,inputMode:B})=>{const $=be("dateInput"),G=e.useRef(null),X=e.useId(),j=W??X,y=Ce(),K=B??(y?"none":void 0),[l,w]=e.useState(!1),[J,Q]=e.useState(0),S=e.useCallback(()=>{Q(n=>n+1),w(!0)},[]),r=e.useCallback(()=>w(!1),[]),U=l?r:S,A=e.useRef(null),Y=le(r,[A]),{inFocus:x,handleFocus:V,handleBlur:M}=ue({onFocus:k,onBlur:c}),Z=e.useCallback(n=>{r(),V(n)},[V,r]),q=a.valueToString(i),[u,d]=e.useState(q),I=e.useCallback(()=>{const n=a.stringToDate(u);return a.isValid(n)&&a.isBetweenMinAndMax(n,f,g)?n:null},[u,f,g]),ee=/^\d{1,2}\.\d{1,2}\.\d{4}$/.test(u.trim()),p=(l&&ee?I():null)??i,O=[J,p==null?void 0:p.getTime()].join(":"),{inputLabel:L,paddingAndVariantOptions:ne,modernPlaceholder:te,fieldSize:oe}=ve({isHaveValue:!!u,useModernStyles:v,size:z,label:s,inFocus:x,placeholder:T,conditionHideModernPlaceholder:l,required:R,paddingRight:44});e.useEffect(()=>{d(q)},[q]);const ae=e.useCallback(n=>{d(n.target.value)},[]),ie=e.useCallback(n=>{M(n);const D=I();if(!D){d(a.valueToString(i));return}d(a.valueToString(D)),o(D)},[M,I,o,i]),F=e.useCallback(n=>{r(),d(a.valueToString(n,!1)),o(n)},[r,o]);return t.jsxs(ke,{ref:y?void 0:Y,children:[t.jsx(de,{inFocus:x,label:L,useModernStyles:v,size:oe,required:R,htmlFor:j,children:t.jsxs(ye,{children:[te,t.jsx(pe,{id:j,"aria-label":L?void 0:he(s),onClick:S,ref:G,hasError:m,inFocus:x,name:C,placeholder:v?void 0:T||a.getPlaceholder(),onFocus:Z,onBlur:ie,value:u,onChange:ae,inputMode:K,paddingRight:44,useModernStyles:v,...ne}),t.jsx(xe,{onClick:U,$palette:$,children:t.jsx(fe,{})})]})}),y?t.jsx(ge,{isOpen:l,onClose:r,calendarKey:O,value:p,onChange:F,minDate:f,maxDate:g}):t.jsx(me,{ref:A,isOpen:l,isAutoPosition:!0,role:"dialog",...N,children:t.jsx(qe,{children:t.jsx(ce,{value:p,onChange:F,minDate:f,maxDate:g},O)})})]})};P.__docgenInfo={description:"",methods:[],displayName:"DateInput",props:{value:{required:!0,tsType:{name:"union",raw:"Date | null",elements:[{name:"Date"},{name:"null"}]},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: Date) => void",signature:{arguments:[{type:{name:"Date"},name:"value"}],return:{name:"void"}}},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},dropdownProps:{required:!1,tsType:{name:"Pick",elements:[{name:"signature",type:"object",raw:`{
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
>`},description:""},useModernStyles:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""}}};const ln={title:"form/DateInput",component:P,tags:["autodocs"]},Ie=o=>{const{minDate:i,maxDate:m}=o,[C,c]=e.useState(null),k=e.useCallback(s=>{c(s),re("change")(s)},[]);return t.jsxs(t.Fragment,{children:[t.jsx(P,{...o,maxDate:m?new Date(m):void 0,minDate:i?new Date(i):void 0,value:C,onChange:k}),t.jsx("button",{type:"button",onClick:()=>c(null),children:"Reset"})]})},De={hasError:!1,label:"Label"},h={args:De,render:Ie};var E,H,_;h.parameters={...h.parameters,docs:{...(E=h.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: COMMON_ARGS,
  render: Component
}`,...(_=(H=h.parameters)==null?void 0:H.docs)==null?void 0:_.source}}};const un=["Default"];export{h as Default,un as __namedExportsOrder,ln as default};
