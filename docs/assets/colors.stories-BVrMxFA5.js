import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{d as r}from"./constants-Cg2zIfhO.js";import{T as i}from"./index-CbE3Tmn1.js";import"./index-yBjzXJbu.js";import"./alias-CFCl6DXc.js";import"./index-BioFo8Zg.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./index-53DfKgwZ.js";const b={title:"palette/Colors"},a={render:()=>t.jsx("div",{style:{display:"flex",flexDirection:"column",gap:30},children:Object.keys(r).map(e=>t.jsxs("div",{style:{display:"flex",alignItems:"center",gap:20},children:[t.jsx("div",{style:{backgroundColor:r[e],width:40,height:40,borderRadius:"50%"}}),t.jsxs(i,{variant:"bodyL",children:[e," ",r[e]]})]},e))})};var s,o,l;a.parameters={...a.parameters,docs:{...(s=a.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex',
    flexDirection: 'column',
    gap: 30
  }}>
            {Object.keys(defaultAbstractPalette).map(key => <div key={key} style={{
      display: 'flex',
      alignItems: 'center',
      gap: 20
    }}>
                    <div style={{
        backgroundColor: defaultAbstractPalette[key as keyof typeof defaultAbstractPalette],
        width: 40,
        height: 40,
        borderRadius: '50%'
      }} />
                    <Typography variant="bodyL">
                        {key} {defaultAbstractPalette[key as keyof typeof defaultAbstractPalette]}
                    </Typography>
                </div>)}
        </div>
}`,...(l=(o=a.parameters)==null?void 0:o.docs)==null?void 0:l.source}}};const g=["Docs"];export{a as Docs,g as __namedExportsOrder,b as default};
