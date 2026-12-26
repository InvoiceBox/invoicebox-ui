import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{r as e}from"./index-BioFo8Zg.js";import{r as B}from"./index-BtV6EOS-.js";import{b as n,g as f}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as j}from"./reducedMotion-d68R7A6t.js";import{T as A}from"./index-CbE3Tmn1.js";import{u as I}from"./index-NWaVJdeN.js";import{E as M}from"./index-qCDuW4Ny.js";import{u as Y}from"./useComponentPalette-Cjn5AXdO.js";const z=n.div`
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: flex;
    align-items: flex-end;
    justify-content: center;
`,H=n.div`
    position: absolute;
    inset: 0;
    background-color: ${({$bgColor:r})=>r};
    opacity: ${({$isVisible:r})=>r?1:0};
    transition: opacity 300ms ease;
    ${j}
`,L=n.div`
    position: relative;
    width: 100%;
    max-height: 90vh;
    display: flex;
    flex-direction: column;
    box-shadow: none;
    border-radius: 10px 10px 0 0;
    will-change: transform;
    transition: transform 300ms cubic-bezier(0.32, 0.72, 0, 1);

    ${({$isDragging:r})=>r&&f`
            transition: none;
        `}

    ${({$isErrorBorder:r,$errorColor:p,$borderColor:i})=>(r||i)&&f`
            border-top: 2px solid ${i||p};
        `}

    ${({$overflow:r})=>r==="visible"?f`
                  overflow: visible;
              `:f`
                  overflow-y: auto;
              `}

    ${j}
`,N=n.div`
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 28px;
    z-index: 1;
    touch-action: none;
    cursor: grab;

    &:active {
        cursor: grabbing;
    }
`,_=n.div`
    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 4px;
    border-radius: 99px;
    background-color: rgba(53, 63, 71, 0.2);
`,F=n.div`
    background-color: ${({$bg:r})=>r};
    padding: 30px;
    position: relative;
    text-align: center;
`,U=n.div`
    ${({$isPadding:r})=>r&&"padding: 32px 16px 36px"};
    background-color: ${({$bgColor:r})=>r};
`,q=300,G=80,tr=({isOpen:r,children:p,title:i,isErrorBorder:k,onClose:g,isPadding:D=!0,borderColor:E,overflow:w,onOpenEnd:m})=>{const l=Y("drawer"),[c,x]=e.useState(!1),[d,b]=e.useState(!1),[u,h]=e.useState(0),s=e.useRef(null),$=e.useRef(null);e.useEffect(()=>{if(r)x(!0);else{b(!1);const t=setTimeout(()=>x(!1),q);return()=>clearTimeout(t)}},[r]),e.useEffect(()=>{if(!c||!r)return;const t=requestAnimationFrame(()=>b(!0));return()=>cancelAnimationFrame(t)},[c,r]),I(c);const C=e.useCallback(t=>{t.target!==$.current||t.propertyName!=="transform"||r&&d&&m&&m()},[r,d,m]),P=e.useCallback(t=>{var a,y;s.current=t.clientY,(y=(a=t.currentTarget).setPointerCapture)==null||y.call(a,t.pointerId)},[]),R=e.useCallback(t=>{if(s.current===null)return;const a=t.clientY-s.current;h(a>0?a:0)},[]),v=e.useCallback(()=>{if(s.current===null)return;const t=u;s.current=null,h(0),t>G&&g()},[u,g]);if(!c)return null;const S=u>0,T=d?`${u}px`:"100%";return B.createPortal(o.jsxs(z,{role:"dialog","aria-modal":"true",children:[o.jsx(H,{$bgColor:l.backdropBg,$isVisible:d,onClick:g}),o.jsxs(L,{ref:$,style:{transform:`translateY(${T})`},$isDragging:S,$isErrorBorder:k,$errorColor:l.error,$borderColor:E,$overflow:w,onTransitionEnd:C,children:[o.jsx(N,{onPointerDown:P,onPointerMove:R,onPointerUp:v,onPointerCancel:v,children:o.jsx(_,{})}),i&&o.jsx(F,{$bg:l.titleBg,children:o.jsx(A,{variant:"headline4",children:i})}),o.jsx(U,{$bgColor:l.bg,$isPadding:D,children:o.jsx(M,{children:p})})]})]}),document.body)};export{tr as D};
