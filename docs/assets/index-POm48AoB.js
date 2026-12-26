import{j as i}from"./jsx-runtime-Cf8x2fCZ.js";import{g as t,b as s}from"./styled-components.browser.esm-Bej0aRk6.js";import{u}from"./useComponentPalette-Cjn5AXdO.js";const n=s.div`
    overflow-y: auto;
    overflow-x: hidden;

    ${({$autoHeight:e,$maxHeight:r})=>e?t`
                  max-height: ${typeof r=="number"?`${r}px`:r};
              `:t`
                  height: 100%;
              `}

    /* Firefox */
    scrollbar-width: thin;
    scrollbar-color: ${({$thumb:e})=>e} transparent;

    /* WebKit/Blink */
    &::-webkit-scrollbar {
        width: ${({$trackWidth:e})=>e}px;
        height: ${({$trackWidth:e})=>e}px;
    }
    &::-webkit-scrollbar-track {
        background: transparent;
    }
    &::-webkit-scrollbar-thumb {
        background-color: ${({$thumb:e})=>e};
        border-radius: 4px;
    }
`,d=({children:e,maxHeight:r="100%",trackWidth:a=4,autoHeight:o=!0})=>{const l=u("scrollbar");return i.jsx(n,{$maxHeight:r,$trackWidth:a,$thumb:l.thumb,$autoHeight:o,children:e})};d.__docgenInfo={description:"",methods:[],displayName:"Scrollbar",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},maxHeight:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"'100%'",computed:!1}},trackWidth:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"4",computed:!1}},autoHeight:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}}}};export{d as S};
