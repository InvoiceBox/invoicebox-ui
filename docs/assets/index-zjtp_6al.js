import{j as y}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-BioFo8Zg.js";import{r as G}from"./index-BtV6EOS-.js";import{b as R,g as w}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as H}from"./reducedMotion-d68R7A6t.js";import{D as J}from"./index-C1XDYX3E.js";import{S as K}from"./index-POm48AoB.js";import{u as Q}from"./useComponentPalette-Cjn5AXdO.js";const U=R.span`
    display: none;
`,X=R.div`
    position: fixed;
    z-index: 1000;
    pointer-events: none;
`,Y=w`
    visibility: hidden;
    opacity: 0;
    transition:
        visibility 0ms 200ms,
        opacity 200ms 0ms ease;
`,Z=w`
    visibility: visible;
    opacity: 1;
    transition:
        visibility 0ms 0ms,
        opacity 200ms 0ms ease;
`,ee=R.div`
    pointer-events: auto;
    padding: ${({$usePadding:e})=>e?"8px 0;":"none"};
    overflow: hidden;
    border-radius: 20px;
    box-shadow: 0 4px 50px 0 ${({$palette:e})=>e.shadow};
    background: ${({$palette:e})=>e.bg};
    outline: 1px solid ${({$palette:e})=>e.bg};

    min-width: ${({$minWidth:e})=>e};
    width: ${({$width:e})=>e};

    position: absolute;

    left: ${({$positionLeft:e})=>e};
    right: ${({$positionRight:e})=>e};

    z-index: ${({$zIndex:e})=>e??5};

    ${({$isAutoPosition:e})=>e&&w`
            box-sizing: border-box;
            overflow-y: auto;
        `};

    ${({$fitScrollbar:e})=>e&&w`
            display: flex;
            flex-direction: column;
        `};

    ${({$isVisible:e})=>e?Z:Y};
    ${({$isAnchorVisible:e})=>!e&&w`
            visibility: hidden;
            pointer-events: none;
        `};

    ${H}
`,C=(e,o)=>e.top===o.top&&e.left===o.left&&e.width===o.width&&e.height===o.height,D=e=>{const o=i.Children.toArray(e);if(o.length!==1||!i.isValidElement(o[0]))return!1;const[n]=o;return n.type===i.Fragment?D(n.props.children):n.type===K},te=(e,o,n,c)=>{const f=Math.min(o,c),x=c-e.bottom,$=e.top,E=e.height+n;return x>=f+n?{isAbove:!1,offset:E}:$>=f+n?{isAbove:!0,offset:E}:x>=$?{isAbove:!1,offset:c-e.top-f}:{isAbove:!0,offset:e.bottom-f}},P=i.forwardRef(({children:e,isOpen:o,isAutoPosition:n=!1,positionVertical:c=5,positionLeft:f="0px",positionRight:x="auto",minWidth:$="auto",width:E="auto",zIndex:N,onCloseTransitionEnd:L,onAnchorHidden:T,isTopPosition:V=!1,usePadding:j=!1,role:k},h)=>{const W=Q("dropdown"),b=i.useRef(null),[m,B]=i.useState(null),[r,O]=i.useState(null),[I,F]=i.useState(!0),q=i.useRef(null),A=i.useCallback((t=(p=>(p=(s=>(s=b.current)==null?void 0:s.parentElement)())==null?void 0:p.getBoundingClientRect())())=>{if(!t)return;const l=window.innerHeight,d=t.bottom>0&&t.top<l&&t.right>0&&t.left<window.innerWidth,a=n?l:void 0,{isAbove:v,offset:g}=n&&m?te(t,m.getBoundingClientRect().height,c,l):{isAbove:V,offset:t.height+c},u=q.current;if(u&&C(u,t)&&u.isAnchorInViewport===d&&u.maxHeight===a&&u.isAbove===v&&u.offset===g)return;const S={top:t.top,left:t.left,width:t.width,height:t.height,isAnchorInViewport:d,maxHeight:a,isAbove:v,offset:g};q.current=S,O(S)},[n,V,m,c]);i.useLayoutEffect(()=>{var t;(o||!r)&&A(),o&&(((t=q.current)==null?void 0:t.isAnchorInViewport)===!1||!I)&&(T==null||T())});const z=o||!!T;i.useLayoutEffect(()=>{var p;const t=(p=b.current)==null?void 0:p.parentElement;if(!z||!t||typeof IntersectionObserver>"u"){F(!0);return}const s=new IntersectionObserver(l=>{const{intersectionRect:d}=l[l.length-1];F(d.width>0&&d.height>0)},{threshold:Number.EPSILON});return s.observe(t),()=>{s.disconnect(),s.takeRecords()}},[z]),i.useLayoutEffect(()=>{var d;if(!o)return;const t=()=>A();window.addEventListener("scroll",t,!0),window.addEventListener("resize",t);const s=typeof ResizeObserver>"u"?null:new ResizeObserver(t);if(s){m&&s.observe(m,{box:"border-box"});for(let a=(d=b.current)==null?void 0:d.parentElement;a;a=a.parentElement)s.observe(a,{box:"border-box"})}const p=()=>{var g,u;const a=(u=(g=b.current)==null?void 0:g.parentElement)==null?void 0:u.getBoundingClientRect(),v=q.current;a&&(!v||!C(v,a))&&A(a),l=window.requestAnimationFrame(p)};let l=window.requestAnimationFrame(p);return()=>{window.cancelAnimationFrame(l),window.removeEventListener("scroll",t,!0),window.removeEventListener("resize",t),s==null||s.disconnect()}},[o,m,A]);const _=i.useCallback(t=>{t.propertyName==="opacity"&&(o||L&&L())},[o,L]),M=i.useCallback(t=>{B(t),typeof h=="function"?h(t):h&&(h.current=t)},[h]);return y.jsxs(y.Fragment,{children:[y.jsx(U,{ref:b}),r&&G.createPortal(y.jsx(X,{[J]:"",style:{top:r.top,left:r.left,width:r.width,height:r.height},children:y.jsx(ee,{ref:M,role:k,$isVisible:o,$isAnchorVisible:r.isAnchorInViewport&&I,$isAutoPosition:n,$fitScrollbar:n&&D(e),style:{...r.isAbove?{bottom:r.offset}:{top:r.offset},maxHeight:r.maxHeight},$positionLeft:f,$positionRight:x,$minWidth:$,$width:E,$zIndex:N,onTransitionEnd:_,$palette:W,$usePadding:j,children:e})}),document.body)]})});P.displayName="Dropdown";P.__docgenInfo={description:"",methods:[],displayName:"Dropdown",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},isOpen:{required:!0,tsType:{name:"boolean"},description:""},isAutoPosition:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},positionVertical:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"5",computed:!1}},positionLeft:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'0px'",computed:!1}},positionRight:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'auto'",computed:!1}},minWidth:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'auto'",computed:!1}},width:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'auto'",computed:!1}},zIndex:{required:!1,tsType:{name:"number"},description:""},onCloseTransitionEnd:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onAnchorHidden:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:"Позволяет закрыть список, когда поле целиком ушло из видимой области."},isTopPosition:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},usePadding:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},role:{required:!1,tsType:{name:"string"},description:""}}};export{P as D};
