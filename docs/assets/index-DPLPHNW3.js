import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{r as i}from"./index-BioFo8Zg.js";import{r as B}from"./index-BtV6EOS-.js";import{i as I}from"./index-C1XDYX3E.js";import{u as W}from"./index-NWaVJdeN.js";import{E as D}from"./index-qCDuW4Ny.js";import{b as u,g as m}from"./styled-components.browser.esm-Bej0aRk6.js";import{b as x}from"./index-53DfKgwZ.js";import{u as R}from"./useComponentPalette-Cjn5AXdO.js";const E=()=>t.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0,children:[t.jsx("path",{d:"M15 3H21V9",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M9 21H3V15",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M21 3L14 10",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M3 21L10 14",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]});E.__docgenInfo={description:"",methods:[],displayName:"ExpandIcon"};const L=()=>t.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":!0,children:[t.jsx("path",{d:"M20 10H14V4",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M4 14H10V20",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M14 10L21 3",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"}),t.jsx("path",{d:"M10 14L3 21",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round"})]});L.__docgenInfo={description:"",methods:[],displayName:"CollapseIcon"};const H=i.createContext({isExpandable:!1,isExpanded:!1});m`
    flex: 1 1 auto;
    min-height: 0;
`;const S=u.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 100;
`,V=u.div`
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    position: relative;
    display: flex;
    justify-content: center;
    overflow: hidden auto;
    align-items: flex-start;
    padding: ${({$isExpanded:e})=>e?"20px":"55px 0"};

    @media ${x.sm} {
        padding: ${({$isExpanded:e})=>e?"20px":"15px 0"};
    }
`,_=u.div`
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: -1;
    background-color: ${({$palette:e})=>e.backdropBg};
`,z=u.div`
    margin: auto;
    max-width: calc(100vw - 10px);
    ${({$width:e})=>e&&`width: ${e}px;`}
    overflow: ${({$overflow:e})=>e};
    position: relative;
    background-color: ${({$palette:e})=>e.bg};
    border-radius: 20px;
    box-shadow: ${({$palette:e})=>e.shadow};
    outline: none;

    /* expandable-модалка не растёт выше экрана — контент скроллится внутри */
    ${({$isExpandable:e})=>e&&m`
            display: flex;
            flex-direction: column;
            align-items: center;
            max-height: 100%;
            overflow: auto;

            @media ${x.md} {
                display: block;
                max-height: none;
            }
        `}

    ${({$isExpanded:e})=>e&&m`
            width: 100%;
            max-width: 100%;
            height: 100%;
        `}

    @media ${x.md} {
        width: 100%;
    }
`,P=u.button`
    position: absolute;
    top: 14px;
    right: 14px;
    z-index: 2;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    border-radius: 8px;
    background-color: transparent;
    cursor: pointer;
    color: ${({$palette:e})=>e.expandButton};

    &:hover {
        background-color: ${({$palette:e})=>e.expandButtonHoverBg};
    }

    @media ${x.md} {
        display: none;
    }
`,A='a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',X=({onClose:e,isOpen:n,children:$,overflow:y="auto",width:C,isDisabledOutsideClick:k,isExpandable:p})=>{const f=R("modal"),l=i.useRef(null),g=i.useRef(null),[d,v]=i.useState(!1),M=i.useMemo(()=>({isExpandable:!!p,isExpanded:d}),[p,d]);return W(n),i.useEffect(()=>{n||v(!1)},[n]),i.useEffect(()=>{var r;if(n)return g.current=document.activeElement,(r=l.current)==null||r.focus(),()=>{var o;(o=g.current)==null||o.focus()}},[n]),i.useEffect(()=>{if(!n||k)return;const r=o=>{const c=l.current,{target:s}=o;if(!c||!(s instanceof Element)||c.contains(s)||I(s))return;const a=s.closest('[role="dialog"]');a&&a!==c||e()};return document.addEventListener("mousedown",r),()=>{document.removeEventListener("mousedown",r)}},[n,k,e]),i.useEffect(()=>{if(!n)return;const r=o=>{var j;const c=(j=document.activeElement)==null?void 0:j.closest('[role="dialog"]');if(c&&c!==l.current)return;if(o.key==="Escape"){e();return}if(o.key!=="Tab")return;const s=l.current;if(!s)return;const a=Array.from(s.querySelectorAll(A));if(!a.length){o.preventDefault();return}const b=a[0],w=a[a.length-1],h=document.activeElement;o.shiftKey&&h===b?(o.preventDefault(),w.focus()):!o.shiftKey&&(h===w||!s.contains(h))&&(o.preventDefault(),b.focus())};return document.addEventListener("keydown",r),()=>{document.removeEventListener("keydown",r)}},[n,e]),n?B.createPortal(t.jsx(S,{children:t.jsxs(V,{$isExpanded:d,children:[t.jsx(_,{$palette:f}),t.jsxs(z,{$palette:f,$overflow:y,$width:C,$isExpandable:p,$isExpanded:d,ref:l,role:"dialog","aria-modal":"true",tabIndex:-1,children:[p&&t.jsx(P,{type:"button",$palette:f,onClick:()=>v(r=>!r),"aria-label":d?"Свернуть окно":"Развернуть окно на весь экран",title:d?"Свернуть":"Развернуть на весь экран",children:d?t.jsx(L,{}):t.jsx(E,{})}),t.jsx(H.Provider,{value:M,children:t.jsx(D,{children:$})})]})]})}),document.body):null};export{X as M};
