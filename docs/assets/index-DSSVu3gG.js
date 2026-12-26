import{j as l}from"./jsx-runtime-Cf8x2fCZ.js";import{r as o}from"./index-BioFo8Zg.js";import{r as g}from"./index-BtV6EOS-.js";import{T as h}from"./index-CbE3Tmn1.js";import{b as m}from"./styled-components.browser.esm-Bej0aRk6.js";import{u as y}from"./useComponentPalette-Cjn5AXdO.js";const $=m.span`
    display: inline-flex;
`,T=m.div`
    position: fixed;
    z-index: 9999;
    top: ${({$top:e})=>e}px;
    left: ${({$left:e})=>e}px;
    transform: ${({$placement:e})=>e==="top"?"translate(-50%, -100%)":"translate(-50%, 0)"};
    box-sizing: border-box;
    min-height: 28px;
    padding: 4px 6px;
    border-radius: 10px;
    background-color: ${({$palette:e})=>e.bg};
    color: ${({$palette:e})=>e.color};
    box-shadow: ${({$palette:e})=>e.shadow};
    pointer-events: none;
    max-width: 240px;
`,w=({overlay:e,placement:a="top",gap:i=8,children:f})=>{const x=y("tooltip"),p=o.useRef(null),[t,d]=o.useState(null),c=o.useId(),u=o.useCallback(()=>{const n=p.current;if(!n||!e)return;const s=n.getBoundingClientRect();d({top:a==="top"?s.top-i:s.bottom+i,left:s.left+s.width/2})},[e,a,i]),r=o.useCallback(()=>d(null),[]),b=o.useCallback(n=>{n.key==="Escape"&&r()},[r]);return l.jsxs($,{ref:p,onMouseEnter:u,onMouseLeave:r,onFocus:u,onBlur:r,onKeyDown:b,"aria-describedby":t?c:void 0,children:[f,t&&g.createPortal(l.jsx(T,{id:c,role:"tooltip",$palette:x,$top:t.top,$left:t.left,$placement:a,children:typeof e=="string"?l.jsx(h,{variant:"captionRegular",children:e}):e}),document.body)]})};w.__docgenInfo={description:"",methods:[],displayName:"Tooltip",props:{overlay:{required:!0,tsType:{name:"ReactNode"},description:""},placement:{required:!1,tsType:{name:"union",raw:"'top' | 'bottom'",elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'bottom'"}]},description:"",defaultValue:{value:"'top'",computed:!1}},gap:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"8",computed:!1}}}};export{w as T};
