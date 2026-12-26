import{j as u}from"./jsx-runtime-Cf8x2fCZ.js";import{r as j}from"./index-BioFo8Zg.js";import{b as y}from"./styled-components.browser.esm-Bej0aRk6.js";import{b as q}from"./index-53DfKgwZ.js";import{u as D}from"./useComponentPalette-Cjn5AXdO.js";import"./index-yBjzXJbu.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";const S=y.input`
    border: 1px solid
        ${({$defaultBorder:a,$hasError:n,$errorBorder:o})=>n?o:a};
    border-radius: 8px;
    text-align: center;
    outline: none;

    &:disabled {
        opacity: 0.7;
    }
`,B=y.div`
    display: flex;
    gap: ${({$isLarge:a})=>a?16:12}px;

    ${S} {
        width: ${({$isLarge:a})=>a?45:39}px;
        height: ${({$isLarge:a})=>a?54:48}px;
    }

    @media ${q.sm} {
        gap: 8px;
    }
`,g=/^[0-9]+$/,l=({hasError:a,onChange:n,codeLength:o,value:d,isLarge:$=!0,disabled:T,autoFocus:E})=>{const m=D("codeInput"),p=((e="")=>[...e.split(""),...Array(o).fill("")].slice(0,o))(d),c=(e,t)=>{const r=p.map((O,R)=>t===R?e:O);n(r.join("").slice(0,o))},_=e=>{const t=Number(e.target.dataset.index),r=e.target.value;g.test(r)&&(c(r.length>1?r.replace(p[t],""):r,t),e.target.nextSibling&&e.target.nextSibling.focus())},A=e=>{if(e.key==="Backspace"){e.preventDefault();const t=e.target,r=Number(t.dataset.index);t.value?c("",r):t.previousSibling&&(c("",r-1),t.previousSibling.focus())}},M=e=>{const r=e.target.previousSibling;r&&r.value===""&&r.focus()},N=e=>{e.preventDefault();const t=e.clipboardData.getData("Text").trim();g.test(t)&&n(t.slice(0,o))};return u.jsx(B,{$isLarge:$,children:p.map((e,t)=>u.jsx(S,{$defaultBorder:m.defaultBorder,$errorBorder:m.errorBorder,"data-index":String(t),onChange:_,value:e,inputMode:"numeric",onKeyDown:A,onPaste:N,onFocus:M,placeholder:"-",$hasError:a,disabled:!!T,autoFocus:E,autoComplete:"one-time-code",type:"text"},t))})};l.__docgenInfo={description:"",methods:[],displayName:"CodeInput",props:{value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},codeLength:{required:!0,tsType:{name:"number"},description:""},hasError:{required:!1,tsType:{name:"boolean"},description:""},isLarge:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},disabled:{required:!1,tsType:{name:"boolean"},description:""},autoFocus:{required:!1,tsType:{name:"boolean"},description:""}}};const U={title:"common/CodeInput",component:l,tags:["autodocs"],argTypes:{onChange:{action:"onChange"}}},I={hasError:!1,codeLength:4,value:"12",disabled:!1,autoFocus:!0},s={args:I},i={args:I,render:function(n){const[o,d]=j.useState("");return u.jsx("div",{children:u.jsx(l,{...n,value:o,onChange:d})})}};var f,x,b;s.parameters={...s.parameters,docs:{...(f=s.parameters)==null?void 0:f.docs,source:{originalSource:`{
  args: COMMON_ARGS
}`,...(b=(x=s.parameters)==null?void 0:x.docs)==null?void 0:b.source}}};var v,C,h;i.parameters={...i.parameters,docs:{...(v=i.parameters)==null?void 0:v.docs,source:{originalSource:`{
  args: COMMON_ARGS,
  render: function Render(args) {
    const [value, setValue] = useState('');
    return <div>
                <CodeInput {...args} value={value} onChange={setValue} />
            </div>;
  }
}`,...(h=(C=i.parameters)==null?void 0:C.docs)==null?void 0:h.source}}};const W=["Default","Live"];export{s as Default,i as Live,W as __namedExportsOrder,U as default};
