import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{g as r,b as d,_ as f}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as $}from"./index-CbE3Tmn1.js";import{r as b}from"./reducedMotion-d68R7A6t.js";import{u as T}from"./useComponentPalette-Cjn5AXdO.js";const _={L:{paddingTop:16,paddingBottom:16,variant:"bodyMRegular"},M:{paddingTop:13,paddingBottom:13,variant:"bodyMRegular"},XS:{paddingTop:10,paddingBottom:10,variant:"labelsHintsRegular"}},l={L:{paddingTop:24,paddingBottom:8,variant:"headline5Desktop",$labelVariant:"labelsHintsRegular",$labelPaddingTop:8,$placeholderPaddingTop:16},M:{paddingTop:20,paddingBottom:4,variant:"bodyL",$labelVariant:"labelsHintsRegular",$labelPaddingTop:4,$placeholderPaddingTop:12},XS:{paddingTop:6,paddingBottom:6,variant:"headline5Desktop",$labelVariant:"labelsHintsRegular",$labelPaddingTop:-18,$placeholderPaddingTop:6}},v=10,h=f`
    from {
        opacity: 0;
        transform: translateY(4px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
`,p=d($)`
    border-radius: 10px;
    position: absolute;
    top: ${({$top:e})=>e?`${e}px`:0};
    left: ${({$left:e})=>typeof e=="number"?`${e}px`:"10px"};
    background-color: ${({$palette:e,$useModernStyles:a})=>a?"none":e.bg};
    padding: 0 ${v}px;
    z-index: 2;
    transition: color 0.2s ease-in-out 0s;
    animation: ${h} 0.15s ease;
    color: ${({$inFocus:e,$palette:a})=>e?a.textHighlight:a.text};
    ${b}

    ${({$required:e,$palette:a})=>e&&r`
      &::after {
        content: " *";
        color: ${()=>a.error};
    `}
`,x=d.div`
    position: relative;
    width: 100%;
    opacity: ${({$disabled:e})=>e?.5:1};
    margin-top: ${({$marginTop:e})=>e||0}px;
    padding-top: ${({$paddingTop:e})=>e}px;

    &:hover ${p} {
        ${({$disabled:e,$palette:a})=>!e&&r`
                color: ${a.textHighlight};
            `};
    }
`,y=({disabled:e=!1,label:a,inFocus:s=!1,children:u,required:m=!1,useModernStyles:t=!1,size:o="M",left:c,htmlFor:g})=>{const i=T("inputLabel");return n.jsxs(x,{$palette:i,$disabled:e,$isLabel:!!a,$useModernStyles:t,$marginTop:t&&l[o].$labelPaddingTop<0&&a?-l[o].$labelPaddingTop:void 0,$paddingTop:t?0:10,children:[a&&n.jsx(p,{element:"label",htmlFor:g,$palette:i,$inFocus:s,variant:o&&t?l[o].$labelVariant:"captionRegular",$required:m,$useModernStyles:t,$top:t?l[o].$labelPaddingTop:0,$left:c,children:a}),u]})};y.__docgenInfo={description:"",methods:[],displayName:"InputLabel",props:{disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},label:{required:!1,tsType:{name:"string"},description:""},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},inFocus:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:""},useModernStyles:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:"",defaultValue:{value:"'M'",computed:!1}},left:{required:!1,tsType:{name:"number"},description:""},htmlFor:{required:!1,tsType:{name:"string"},description:""}}};export{y as I,v as L,l as M,_ as S};
