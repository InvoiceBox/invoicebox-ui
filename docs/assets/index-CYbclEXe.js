import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{b as f}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as h}from"./index-CbE3Tmn1.js";import{S as y}from"./index-POm48AoB.js";import{M as S,W as j}from"./index-BXaK3yzr.js";import{u as V}from"./useComponentPalette-Cjn5AXdO.js";const _=f.div`
    display: flex;
    width: 93px;
    box-sizing: border-box;
    height: ${({$height:r})=>r}px;
`,A=f.div`
    display: flex;
    flex-direction: column;
    width: 46px;

    &:last-child {
        border-left: 1px solid ${({$borderColor:r})=>r};
    }
`,M=f(h)`
    padding: 8px 0;
    color: ${({$color:r})=>r};
    text-align: center;
`,w=f.div`
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 30px;
    padding: 8px 0;
    box-sizing: border-box;
    margin: 0 auto;
`,C=f.button`
    padding: 2px 0;
    display: flex;
    justify-content: center;
    align-items: center;
    color: ${({$isActive:r,$color:i,$colorActive:p})=>r?p:i};
    background: ${({$isActive:r,$bgActive:i})=>r?i:"inherit"};
    border-radius: 5px;
    border: none;
    cursor: pointer;
    outline: none;

    &:disabled {
        cursor: not-allowed;
        color: ${({$colorDisabled:r})=>r};
    }
`,W=70,x=r=>`0${r}`.slice(-2),k=new Array(24).fill(0).map((r,i)=>i),D=new Array(60).fill(0).map((r,i)=>i),m=(r,i,p)=>r>i||r<p,E=({value:r,onChange:i,height:p=230,maxTime:d,minTime:u,isMobile:q=!1})=>{const n=V("timePicker"),[l,b]=r,o=d==null?void 0:d[0],a=d==null?void 0:d[1],s=u==null?void 0:u[0],c=u==null?void 0:u[1],g=e=>e===o&&a&&b>a?i([e,a]):e===s&&c&&b<c?i([e,c]):i([e,b]),v=e=>i([l,e]),$=e=>l===o&&a&&l===s&&c?m(e,a,c):l===o&&a?m(e,a,0):l===s&&c?m(e,59,c):!1,R=k.filter(e=>!m(e,o||23,s||0)),P=D.filter(e=>!$(e));return q?t.jsxs(S,{label:"Время",children:[t.jsx(j,{label:"Часы",options:R.map(e=>({value:e,label:x(e)})),value:l,onChange:g,width:W}),t.jsx(j,{label:"Минуты",options:P.map(e=>({value:e,label:x(e)})),value:b,onChange:v,width:W})]}):t.jsxs(_,{$height:p,children:[t.jsxs(A,{$borderColor:n.divider,children:[t.jsx(M,{$color:n.label,variant:"captionRegular",children:"час"}),t.jsx(y,{trackWidth:3,children:t.jsx(w,{children:k.map(e=>t.jsx(C,{$color:n.tile,$colorActive:n.tileActive,$isActive:l===e,$bgActive:n.tileBgActive,$colorDisabled:n.tileDisabled,type:"button",onClick:()=>g(e),disabled:m(e,o||23,s||0),children:t.jsx(h,{variant:"captionRegular",children:x(e)})},e))})})]}),t.jsxs(A,{$borderColor:n.divider,children:[t.jsx(M,{$color:n.label,variant:"captionRegular",children:"мин"}),t.jsx(y,{trackWidth:3,children:t.jsx(w,{children:D.map(e=>t.jsx(C,{$color:n.tile,$colorActive:n.tileActive,$isActive:b===e,$bgActive:n.tileBgActive,$colorDisabled:n.tileDisabled,type:"button",onClick:()=>v(e),disabled:$(e),children:t.jsx(h,{variant:"captionRegular",children:x(e)})},e))})})]})]})};E.__docgenInfo={description:"",methods:[],displayName:"TimePicker",props:{value:{required:!0,tsType:{name:"tuple",raw:"[number, number]",elements:[{name:"number"},{name:"number"}]},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: [number, number]) => void",signature:{arguments:[{type:{name:"tuple",raw:"[number, number]",elements:[{name:"number"},{name:"number"}]},name:"value"}],return:{name:"void"}}},description:""},height:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"230",computed:!1}},minTime:{required:!1,tsType:{name:"tuple",raw:"[number, number]",elements:[{name:"number"},{name:"number"}]},description:""},maxTime:{required:!1,tsType:{name:"tuple",raw:"[number, number]",elements:[{name:"number"},{name:"number"}]},description:""},isMobile:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}}}};export{E as T};
