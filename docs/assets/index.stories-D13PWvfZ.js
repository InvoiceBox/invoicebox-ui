import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{T as t,t as s}from"./index-CbE3Tmn1.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./index-53DfKgwZ.js";const f={title:"common/Typography",component:t,tags:["autodocs"]},m="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incidid",o={args:{variant:"bodyL",children:m}},a={render:()=>r.jsx(t,{variant:"bodyL",children:Object.keys(s).map(e=>r.jsxs("div",{children:[r.jsx("h3",{children:e}),r.jsx(t,{variant:e,children:m}),r.jsx("pre",{children:r.jsx("code",{children:s[e].join("").replaceAll("        ","").split(`
`).filter(Boolean).join(`
`)})}),r.jsx("hr",{})]},e))})};var p,i,n;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
  args: {
    variant: 'bodyL',
    children: dummyText
  }
}`,...(n=(i=o.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};var d,c,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => <Typography variant="bodyL">
            {Object.keys(typography).map(variant => <div key={variant}>
                    <h3>{variant}</h3>
                    <Typography variant={variant as keyof typeof typography}>{dummyText}</Typography>
                    <pre>
                        <code>
                            {typography[variant as keyof typeof typography].join('').replaceAll('        ', '').split('\\n').filter(Boolean).join('\\n')}
                        </code>
                    </pre>
                    <hr />
                </div>)}
        </Typography>
}`,...(y=(c=a.parameters)==null?void 0:c.docs)==null?void 0:y.source}}};const v=["Default","List"];export{o as Default,a as List,v as __namedExportsOrder,f as default};
