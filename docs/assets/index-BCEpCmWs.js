import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{r as g}from"./index-BioFo8Zg.js";import{b as t}from"./styled-components.browser.esm-Bej0aRk6.js";import{F as m}from"./index-Btr2PhUJ.js";import{T as i}from"./index-CbE3Tmn1.js";const c=t.div`
    display: flex;
    align-items: center;
    gap: 10px;
    color: ${({$palette:e})=>e.title};
    opacity: ${({$isSelected:e})=>e?.5:1};
`,v=t.div`
    text-align: left;
`,x=t.div`
    color: ${({$palette:e})=>e.countryDescription};
`,b=t.button`
    padding: 15px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    border: none;
    cursor: pointer;
    background-color: ${({$palette:e})=>e.countryBg};
    color: ${({$palette:e})=>e.countryDescription};

    &:hover {
        background-color: ${({$palette:e})=>e.countryHoverBg};

        ${c} {
            opacity: 0.5;
        }
    }
`,T=({isSelected:e,flag:o,onSelect:s,description:p,value:a,countryLabel:l,selectedLabel:d,palette:n,hint:u})=>{const y=g.useCallback(()=>s(a),[s,a]);return r.jsxs(b,{$palette:n,onClick:y,type:"button",role:"option","aria-selected":e,children:[r.jsxs(c,{$isSelected:e,$palette:n,children:[o&&r.jsx(m,{flag:o,isSmall:!0}),r.jsxs(v,{children:[r.jsxs(i,{variant:"captionRegular",children:[l," ",e&&d]}),u&&r.jsx(x,{$palette:n,children:r.jsx(i,{variant:"captionSRegular",children:u})})]})]}),r.jsx(i,{variant:"captionRegular",children:p})]})};T.__docgenInfo={description:"",methods:[],displayName:"CountryItem",props:{countryLabel:{required:!0,tsType:{name:"string"},description:""},onSelect:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: TValue) => void",signature:{arguments:[{type:{name:"TValue"},name:"value"}],return:{name:"void"}}},description:""},value:{required:!0,tsType:{name:"TValue"},description:""},isSelected:{required:!0,tsType:{name:"boolean"},description:""},description:{required:!0,tsType:{name:"string"},description:""},selectedLabel:{required:!0,tsType:{name:"string"},description:""},palette:{required:!0,tsType:{name:"signature",type:"object",raw:`{
    title: string;
    border: string;
    countryBg: string;
    countryHoverBg: string;
    countryDescription: string;
}`,signature:{properties:[{key:"title",value:{name:"string",required:!0}},{key:"border",value:{name:"string",required:!0}},{key:"countryBg",value:{name:"string",required:!0}},{key:"countryHoverBg",value:{name:"string",required:!0}},{key:"countryDescription",value:{name:"string",required:!0}}]}},description:""},flag:{required:!1,tsType:{name:"unknown[number]",raw:"(typeof flagKeys)[number]"},description:""},hint:{required:!1,tsType:{name:"string"},description:""}}};export{T as C};
