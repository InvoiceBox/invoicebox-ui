import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{l as p,d as m}from"./dark-Cys9ZWBu.js";import"./index-yBjzXJbu.js";import"./alias-CFCl6DXc.js";const f={title:"theme/Palette"},c=(l,t="")=>Object.entries(l).flatMap(([s,r])=>r&&typeof r=="object"?c(r,`${t}${s}.`):[[`${t}${s}`,String(r)]]),o=({title:l,palette:t})=>e.jsxs("div",{style:{background:t.surface.bgPage,color:t.text.default,padding:16,flex:1},children:[e.jsx("h3",{children:l}),c(t).map(([s,r])=>e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12,fontSize:13,marginBottom:6},children:[e.jsx("span",{style:{width:28,height:20,background:r,border:"1px solid rgba(128,128,128,.3)"}}),e.jsx("code",{children:s}),e.jsx("span",{style:{color:t.text.tertiary},children:r})]},s))]}),a={render:()=>e.jsxs("div",{style:{display:"flex"},children:[e.jsx(o,{title:"Светлая",palette:p}),e.jsx(o,{title:"Тёмная",palette:m})]})};var i,d,n;a.parameters={...a.parameters,docs:{...(i=a.parameters)==null?void 0:i.docs,source:{originalSource:`{
  render: () => <div style={{
    display: 'flex'
  }}>
            <Column title="Светлая" palette={lightPalette} />
            <Column title="Тёмная" palette={darkPalette} />
        </div>
}`,...(n=(d=a.parameters)==null?void 0:d.docs)==null?void 0:n.source}}};const u=["Mapped"];export{a as Mapped,u as __namedExportsOrder,f as default};
