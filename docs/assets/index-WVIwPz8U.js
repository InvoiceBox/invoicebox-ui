import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{g as a,b as r}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as b}from"./index-CbE3Tmn1.js";import{r as m}from"./reducedMotion-d68R7A6t.js";import{I as x}from"./index-VlHti978.js";import{u as g}from"./useComponentPalette-Cjn5AXdO.js";const n=r(b)`
    visibility: ${({$isLoading:e})=>e?"hidden":"visible"};
`,v=r.button`
    appearance: none;
    display: inline-block;
    text-decoration: none;
    text-align: center;
    position: relative;
    border: none;
    border-radius: ${({$borderRadius:e})=>e};
    cursor: pointer;
    padding: ${({$padding:e})=>e};
    color: ${({$palette:e})=>e.text};
    background-color: ${({$palette:e})=>e.bg};
    transition: background-color 0.2s ease-in-out 0s;
    box-sizing: border-box;

    ${({$fullWidth:e})=>e&&a`
            width: 100%;
        `}

    &:hover {
        ${({$disabled:e,$palette:t})=>!e&&a`
                background-color: ${t.bgHover};
            `}
    }

    &:active {
        ${({$disabled:e,$palette:t})=>!e&&a`
                background-color: ${t.bgActive};
            `}
    }

    ${({$disabled:e})=>e&&a`
            pointer-events: none;

            ${n} {
                opacity: 0.5;
            }
        `}

    ${m}
`,$=r.div`
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
`,y=({element:e="button",isLoading:t=!1,fullWidth:i=!1,disabled:l=!1,borderRadius:d="10px",padding:p="13px 24px",className:h,children:u,...c})=>{const f=g("secondaryButton"),s=l||t;return o.jsxs(v,{as:e,$disabled:s,disabled:e==="button"?s:void 0,$palette:f,$fullWidth:i,$borderRadius:d,$padding:p,...c,children:[t&&o.jsx($,{children:o.jsx(x,{width:"32px"})}),o.jsx(n,{element:"span",variant:"buttonM",$isLoading:t,children:u})]})};y.__docgenInfo={description:"",methods:[],displayName:"SecondaryButton",props:{isLoading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},fullWidth:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},className:{required:!1,tsType:{name:"never"},description:""},borderRadius:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'10px'",computed:!1}},padding:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'13px 24px'",computed:!1}},element:{defaultValue:{value:"'button'",computed:!1},required:!1}}};export{y as S};
