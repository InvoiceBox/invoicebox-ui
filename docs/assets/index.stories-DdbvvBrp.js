import{j as t}from"./jsx-runtime-Cf8x2fCZ.js";import{d as v,l as b}from"./dark-Cys9ZWBu.js";import{r as a}from"./index-BioFo8Zg.js";import{b as j}from"./styled-components.browser.esm-Bej0aRk6.js";import"./index-yBjzXJbu.js";import"./alias-CFCl6DXc.js";const T=a.createContext({mode:"system",setMode:()=>{},dark:!1}),w=()=>a.useContext(T),S="(prefers-color-scheme: dark)",_=e=>e==="system"||e==="light"||e==="dark",$=e=>{try{const r=localStorage.getItem(e);return _(r)?r:null}catch{return null}},D=()=>typeof window<"u"&&window.matchMedia(S).matches,P=({children:e,storageKey:r="theme",defaultMode:u="system"})=>{const[n,l]=a.useState(u),[i,d]=a.useState(null);a.useEffect(()=>{const o=$(r);o&&l(o),d(D());const g=window.matchMedia(S),f=C=>d(C.matches);return g.addEventListener("change",f),()=>g.removeEventListener("change",f)},[r]);const s=n==="dark"||n==="system"&&i===!0,c=i===null?null:s?"dark":"light";a.useEffect(()=>{const{dataset:o}=document.documentElement;c&&o.theme!==c&&(o.theme=c)},[c]);const x=a.useCallback(o=>{l(o);try{localStorage.setItem(r,o)}catch{}},[r]),E=a.useMemo(()=>({mode:n,setMode:x,dark:s}),[n,x,s]);return t.jsx(T.Provider,{value:E,children:e})};P.__docgenInfo={description:"",methods:[],displayName:"ThemeModeProvider",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},storageKey:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'theme'",computed:!1}},defaultMode:{required:!1,tsType:{name:"union",raw:"'system' | 'light' | 'dark'",elements:[{name:"literal",value:"'system'"},{name:"literal",value:"'light'"},{name:"literal",value:"'dark'"}]},description:"Режим до чтения хранилища и для нового пользователя.",defaultValue:{value:"'system'",computed:!1}}}};const L=j.div`
    display: inline-flex;
    flex: none;
    background: ${({$palette:e})=>e.surface.formsSecondary};
    border: 1px solid ${({$palette:e})=>e.border.divider};
    border-radius: 99px;
    padding: 2px;
`,R=j.button`
    display: inline-grid;
    place-items: center;
    width: 30px;
    height: 30px;
    padding: 0;
    background: none;
    border: none;
    border-radius: 99px;
    color: ${({$palette:e})=>e.text.tertiary};
    cursor: pointer;
    transition: all 0.2s ease-in-out;

    &:hover {
        color: ${({$palette:e})=>e.text.default};
    }

    &:focus-visible {
        outline: 2px solid ${({$palette:e})=>e.text.link};
        outline-offset: 1px;
    }

    &[aria-pressed='true'] {
        background: ${({$palette:e})=>e.surface.form};
        color: ${({$palette:e})=>e.text.default};
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`,q={group:"Тема",system:"Как в системе",light:"Светлая",dark:"Тёмная"},p={width:15,height:15,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0},I={system:t.jsxs("svg",{...p,children:[t.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2"}),t.jsx("path",{d:"M8 21h8M12 17v4"})]}),light:t.jsxs("svg",{...p,children:[t.jsx("circle",{cx:"12",cy:"12",r:"4"}),t.jsx("path",{d:"M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"})]}),dark:t.jsx("svg",{...p,children:t.jsx("path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"})})},N=["system","light","dark"],h=({labels:e,className:r})=>{const{mode:u,setMode:n,dark:l}=w(),i=l?v:b,d={...q,...e};return t.jsx(L,{role:"group","aria-label":d.group,className:r,$palette:i,children:N.map(s=>t.jsx(R,{type:"button",onClick:()=>n(s),"aria-pressed":u===s,"aria-label":d[s],title:d[s],$palette:i,children:I[s]},s))})};h.__docgenInfo={description:"Переключатель режима темы. Работает внутри `ThemeModeProvider`, цвета берёт из палитры текущей темы.",methods:[],displayName:"ThemeSwitcher",props:{labels:{required:!1,tsType:{name:"Partial",elements:[{name:"Record",elements:[{name:"union",raw:"TThemeMode | 'group'",elements:[{name:"union",raw:"'system' | 'light' | 'dark'",elements:[{name:"literal",value:"'system'"},{name:"literal",value:"'light'"},{name:"literal",value:"'dark'"}]},{name:"literal",value:"'group'"}]},{name:"string"}],raw:"Record<TThemeMode | 'group', string>"}],raw:"Partial<TThemeSwitcherLabels>"},description:""},className:{required:!1,tsType:{name:"string"},description:""}}};const O=()=>{const{dark:e}=w(),r=e?v:b;return t.jsxs("div",{style:{background:r.surface.bgPage,color:r.text.default,padding:24,borderRadius:16},children:[t.jsx(h,{}),t.jsx("p",{children:"Основной текст"}),t.jsx("p",{style:{color:r.text.secondary},children:"Вторичный текст"}),t.jsx("p",{style:{color:r.text.tertiary},children:"Третичный текст"}),t.jsx("p",{style:{color:r.text.link},children:"Ссылка"})]})},K={title:"theme/ThemeSwitcher",component:h,tags:["autodocs"]},m={render:()=>t.jsx(P,{storageKey:"storybook-theme",children:t.jsx(O,{})})};var y,k,M;m.parameters={...m.parameters,docs:{...(y=m.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => <ThemeModeProvider storageKey="storybook-theme">
            <Page />
        </ThemeModeProvider>
}`,...(M=(k=m.parameters)==null?void 0:k.docs)==null?void 0:M.source}}};const Q=["Default"];export{m as Default,Q as __namedExportsOrder,K as default};
