import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{b as a,_ as s}from"./styled-components.browser.esm-Bej0aRk6.js";import{B as o,a as t}from"./constants-DPMDGwZh.js";import{u as l}from"./useComponentPalette-Cjn5AXdO.js";const c=s`
    0%, 44%, 100% { transform: translateY(0); }
    22% { transform: translateY(-15px); }
`,d=a.div`
    width: ${({$width:r})=>r};

    @media (prefers-reduced-motion: no-preference) {
        circle {
            animation: ${c} ${o}ms ease-in-out infinite;
        }
        circle:nth-child(2) {
            animation-delay: ${t}ms;
        }
        circle:nth-child(3) {
            animation-delay: ${t*2}ms;
        }
    }
`,m=({palette:r,width:n="100%"})=>{const i=l("invoiceboxSpinner",r);return e.jsx(d,{$width:n,children:e.jsxs("svg",{width:"100%",viewBox:"0 0 99 51",fill:"none","aria-hidden":"true",children:[e.jsx("circle",{cx:"20",cy:"33",r:"9",fill:i.leftEye}),e.jsx("circle",{cx:"49.5",cy:"33",r:"9",fill:i.rightEye}),e.jsx("circle",{cx:"79",cy:"33",r:"9",fill:i.rightEye})]})})};m.__docgenInfo={description:"Точки `LogoLoader` для кнопки: логотип в таком размере не читается, поэтому они просто прыгают",methods:[],displayName:"InvoiceboxSpinner",props:{width:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'100%'",computed:!1}},palette:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
    leftEye: string;
    rightEye: string;
}`,signature:{properties:[{key:"leftEye",value:{name:"string",required:!0}},{key:"rightEye",value:{name:"string",required:!0}}]}}],raw:"Partial<TInvoiceboxSpinnerPalette>"},description:""}}};export{m as I};
