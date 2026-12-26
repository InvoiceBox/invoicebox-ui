import{j as p}from"./jsx-runtime-Cf8x2fCZ.js";import{r as n}from"./index-BioFo8Zg.js";import{b as g}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as Z}from"./reducedMotion-d68R7A6t.js";import{u as H}from"./useComponentPalette-Cjn5AXdO.js";const c=34,G=5,ee=c*G,O=c*((G-1)/2),te=140,re=.94,ne=1e3/60,j=.02,B=4,oe=4,se=80,ae=g.div`
    position: relative;
    height: ${ee}px;
    display: flex;
    justify-content: center;
    gap: 8px;
    box-sizing: border-box;

    font-size: 23px;
    font-weight: 400;
    line-height: ${c}px;

    /* Системный шрифт: барабан должен выглядеть частью ОС, а не формы. */
    font-family: ${({$isIphone:r})=>r?"-apple-system, BlinkMacSystemFont":"'Roboto', sans-serif"};
`,ie=g.div`
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: ${c}px;
    transform: translateY(-50%);
    border-radius: 8px;
    background-color: ${({$bgColor:r})=>r};
    pointer-events: none;
`,D=g.div`
    position: absolute;
    left: 0;
    right: 0;
    height: ${O}px;
    pointer-events: none;
    ${({$isTop:r})=>r?"top: 0;":"bottom: 0;"}
    background: linear-gradient(
        ${({$isTop:r})=>r?"to bottom":"to top"},
        ${({$from:r})=>r},
        ${({$to:r})=>r}
    );
`,ce=g.div`
    height: 100%;
    flex-shrink: 0;
    box-sizing: border-box;
    padding: ${O}px 0;
    overflow-y: scroll;
    overscroll-behavior: contain;
    scroll-snap-type: y mandatory;
    -webkit-overflow-scrolling: touch;
    text-align: ${({$align:r})=>r};

    /* Жест забираем себе (см. WheelColumn): нативный fling живёт только у тач-скролла,
       а барабан должен докручиваться после толчка и мышью тоже. */
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
    cursor: grab;

    &:active {
        cursor: grabbing;
    }

    /* Скрываем скроллбар: барабан управляется жестом, полоса ломает нативный вид. */
    scrollbar-width: none;
    -ms-overflow-style: none;

    &::-webkit-scrollbar {
        display: none;
    }
`,le=g.button`
    display: block;
    width: 100%;
    height: ${c}px;
    padding: 0;
    margin: 0;
    border: none;
    background: transparent;
    cursor: pointer;
    outline: none;
    white-space: nowrap;
    scroll-snap-align: center;
    font: inherit;
    text-align: inherit;
    line-height: ${c}px;

    color: ${({$isActive:r,$color:a,$colorActive:i})=>r?i:a};
    opacity: ${({$opacity:r})=>r};
    transform: rotateX(${({$incline:r})=>r}deg) scale(${({$scale:r})=>r});
    backface-visibility: hidden;
    transition:
        opacity 0.12s ease,
        transform 0.12s ease,
        color 0.12s ease;

    ${Z}
`,N=[1,.75,.45,.28,.18],ue=[0,22,42,58,68],pe=[1,.94,.87,.82,.78],R=(r,a)=>Math.min(Math.max(Math.round(r/c),0),Math.max(a-1,0)),de=r=>Math.min(Math.max(r,-B),B),fe=({options:r,value:a,onChange:i,label:V,align:z="center",width:S})=>{var Y;const k=H("mobileWheelPicker"),l=n.useRef(null),d=n.useRef(null),f=n.useRef(null),v=n.useRef(!1),C=n.useRef(!1),T=n.useRef(null),u=n.useRef(null),M=n.useRef(!1),m=n.useMemo(()=>{const t=r.findIndex(e=>e.value===a);return t===-1?0:t},[r,a]),[$,E]=n.useState(m),h=n.useRef(r),A=n.useRef(a),P=n.useRef(i);n.useEffect(()=>{h.current=r,A.current=a,P.current=i}),n.useEffect(()=>E(m),[m]),n.useEffect(()=>{const t=l.current;if(!t||v.current)return;const e=m*c;Math.abs(t.scrollTop-e)<1||t.scrollTo({top:e,behavior:C.current?"smooth":"auto"})},[m,r.length]),n.useEffect(()=>{C.current=!0},[]),n.useEffect(()=>{const t=l.current;if(!t)return;const e=()=>{v.current=!0,d.current&&cancelAnimationFrame(d.current),d.current=requestAnimationFrame(()=>{E(R(t.scrollTop,h.current.length))}),f.current&&clearTimeout(f.current),f.current=setTimeout(()=>{v.current=!1;const o=R(t.scrollTop,h.current.length);E(o);const s=h.current[o];s&&s.value!==A.current&&P.current(s.value)},te)};return t.addEventListener("scroll",e,{passive:!0}),()=>{t.removeEventListener("scroll",e),d.current&&cancelAnimationFrame(d.current),f.current&&clearTimeout(f.current)}},[]);const y=n.useCallback(()=>{u.current&&(cancelAnimationFrame(u.current),u.current=null)},[]);n.useEffect(()=>y,[y]);const x=n.useCallback(t=>{const e=l.current;e&&(e.style.scrollSnapType=t?"":"none")},[]),I=n.useCallback(()=>{const t=l.current;if(!t)return;x(!0);const e=R(t.scrollTop,h.current.length);t.scrollTo({top:e*c,behavior:"smooth"})},[x]),_=n.useCallback(t=>{const e=l.current;if(!e)return;let o=t,s=performance.now();const b=q=>{const W=Math.min(q-s,50);s=q;const F=o*W,L=e.scrollTop;e.scrollTop=L-F,o*=Math.pow(re,W/ne);const Q=Math.abs(F)>=1&&e.scrollTop===L;if(Math.abs(o)<j||Q){u.current=null,I();return}u.current=requestAnimationFrame(b)};u.current=requestAnimationFrame(b)},[I]),U=n.useCallback(t=>{var e,o;y(),x(!1),M.current=!1,v.current=!0,T.current={pointerId:t.pointerId,startY:t.clientY,lastY:t.clientY,lastTime:t.timeStamp,velocity:0,isMoved:!1},(o=(e=t.currentTarget).setPointerCapture)==null||o.call(e,t.pointerId)},[x,y]),X=n.useCallback(t=>{const e=T.current,o=l.current;if(!e||!o||e.pointerId!==t.pointerId)return;const s=t.clientY-e.lastY,b=t.timeStamp-e.lastTime;o.scrollTop-=s,b>0&&(e.velocity=e.velocity*.7+s/b*.3),Math.abs(t.clientY-e.startY)>oe&&(e.isMoved=!0),e.lastY=t.clientY,e.lastTime=t.timeStamp},[]),w=n.useCallback(t=>{const e=T.current;if(!e||e.pointerId!==t.pointerId)return;T.current=null,M.current=e.isMoved;const s=t.timeStamp-e.lastTime>se?0:de(e.velocity);if(Math.abs(s)<j){I();return}_(s)},[I,_]),J=n.useCallback(t=>{var e;M.current||(e=l.current)==null||e.scrollTo({top:t*c,behavior:"smooth"})},[]),K=(Y=r[$])==null?void 0:Y.value;return p.jsx(ce,{ref:l,$align:z,style:S?{width:S}:void 0,role:"listbox","aria-label":V,tabIndex:-1,onPointerDown:U,onPointerMove:X,onPointerUp:w,onPointerCancel:w,children:r.map((t,e)=>{const o=Math.min(Math.abs(e-$),N.length-1),s=e===$;return p.jsx(le,{type:"button",role:"option","aria-selected":t.value===K,onClick:()=>J(e),$color:k.value,$colorActive:k.valueActive,$isActive:s,$opacity:N[o],$incline:ue[o],$scale:pe[o],children:t.label},t.value)})})};fe.__docgenInfo={description:"",methods:[],displayName:"WheelColumn",props:{options:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    value: number;
    label: string;
}`,signature:{properties:[{key:"value",value:{name:"number",required:!0}},{key:"label",value:{name:"string",required:!0}}]}}],raw:"Array<TWheelOption>"},description:""},value:{required:!0,tsType:{name:"number"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: number) => void",signature:{arguments:[{type:{name:"number"},name:"value"}],return:{name:"void"}}},description:""},label:{required:!0,tsType:{name:"string"},description:""},align:{required:!1,tsType:{name:"union",raw:"'left' | 'center' | 'right'",elements:[{name:"literal",value:"'left'"},{name:"literal",value:"'center'"},{name:"literal",value:"'right'"}]},description:"",defaultValue:{value:"'center'",computed:!1}},width:{required:!1,tsType:{name:"number"},description:""}}};const me=()=>typeof navigator<"u"&&/iPhone/.test(navigator.userAgent),he=({children:r,label:a})=>{const i=H("mobileWheelPicker");return p.jsxs(ae,{$isIphone:me(),role:"group","aria-label":a,children:[p.jsx(ie,{$bgColor:i.selectedBg}),r,p.jsx(D,{$isTop:!0,$from:i.fadeBg,$to:i.fadeBgTransparent}),p.jsx(D,{$isTop:!1,$from:i.fadeBg,$to:i.fadeBgTransparent})]})};he.__docgenInfo={description:`Общая «обвязка» барабанного пикера: подсветка выбранной строки по центру и
затухание к краям. Внутрь кладутся WheelColumn — по одной на каждую часть значения.`,methods:[],displayName:"MobileWheelPicker",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},label:{required:!0,tsType:{name:"string"},description:""}}};export{he as M,fe as W};
