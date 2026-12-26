import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as l}from"./index-BioFo8Zg.js";import{B as f,S as R,G as Y,C as y,a as B}from"./constants-DPMDGwZh.js";import{g as I,b as P,_ as p}from"./styled-components.browser.esm-Bej0aRk6.js";import"./index-yBjzXJbu.js";let k;const D=()=>{var s,a;if(k===void 0){const t=document.querySelector(R),i=(a=(s=t==null?void 0:t.getAnimations)==null?void 0:s.call(t)[0])==null?void 0:a.startTime;k=typeof i=="number"?i:0}return k},G=()=>{if(typeof document>"u"||typeof performance>"u")return 0;const s=performance.now()-D();return Math.round((s%f+f)%f)},V=s=>{if(!s)return 0;const[,a]=/^matrix\((.+)\)$/.exec(window.getComputedStyle(s).transform)??[];return Number(a==null?void 0:a.split(",")[5])||0},W=p`
    from { opacity: 0; }
    to { opacity: 1; }
`,z=p`
    0%, 44%, 100% { transform: translateY(0); }
    22% { transform: translateY(-85px); }
`,H=p`
    from { transform: translateY(var(--from)); }
    to { transform: translateY(0); }
`,U=p`
    0%, 100% { transform: none; }
    40% { transform: translateY(-70px); }
    75% { transform: scale(1.03, 0.95); }
`,S="cubic-bezier(0.3, 1.35, 0.5, 1)",K=P.svg`
    display: block;
    flex: none;
    overflow: visible;
    ${({$appearDelay:s})=>s>0&&I`
            animation: ${W} 0.2s ease-out ${s}ms both;
        `}

    .face,
    .shape {
        transform-box: fill-box;
        transform-origin: center;
    }

    .check {
        stroke-dasharray: 1 1;
        stroke-dashoffset: 1;
        opacity: 0;
    }

    &[data-state='loading'] {
        .left {
            transform: translate(84px, 50px) scale(0.42);
        }
        .right {
            transform: translate(-47.5px, 62px) scale(0.32);
        }
        .smile {
            transform: scale(0.45, 0.7);
            opacity: 0;
        }
    }

    &:not([data-state='loading']) {
        .middle {
            transform: translate(-44px, 88px) scale(2, 0.7);
            opacity: 0;
        }
        .core {
            transform: scale(0);
        }
    }

    &[data-state='success'] {
        .smile {
            transform: scale(1.12, 1.22);
        }
        .check {
            stroke-dashoffset: 0;
            opacity: 1;
        }
    }

    @media (prefers-reduced-motion: no-preference) {
        .left,
        .right {
            transition: transform ${Y}ms ${S};
        }
        .core {
            transition: transform 260ms ease-out 120ms;
        }
        .middle {
            transition:
                transform 260ms ease-out,
                opacity 60ms linear 200ms;
        }
        .smile {
            transition:
                transform 340ms ${S} 190ms,
                opacity 120ms linear 190ms;
        }

        &[data-state='loading'] .bounce {
            animation: ${z} ${f}ms ease-in-out infinite;
        }

        &[data-animated]:not([data-state='loading']) .bounce {
            animation: ${H} 260ms ease-out both;
        }

        &[data-animated][data-state='success'] {
            .check {
                transition:
                    stroke-dashoffset 260ms ease-out ${y+80}ms,
                    opacity 1ms linear ${y+80}ms;
            }
            .face {
                animation: ${U} 420ms ease-out ${y}ms;
            }
        }
    }
`,Z=[0,1,2],F="M78.8 26.1C50.5 46.5 15.3 54.9-16.7 50.8-48.9 47.1-78.3 30.9-97.7 8-104.7-.4-103.7-13-95.3-20.1-88.4-25.9-78.6-26.2-71.4-21.4L-70.6-20.9C-53.6-9.3-33.4-5.4-15.6-8.5 2.5-11.4 17.5-21 27-33.6 40.4-51.4 65.6-54.9 83.4-41.6 101.2-28.2 104.7-2.9 91.4 14.8 88.9 18.1 86 20.9 82.8 23.2Z",q=({size:s=120,state:a="loading",label:t,appearDelay:i=0,palette:r})=>{const b=l.useRef([]),[A]=l.useState(G),[c,M]=l.useState({state:a,isAnimated:!1,shifts:[0,0,0]});l.useLayoutEffect(()=>{M(o=>o.state===a?o:{state:a,isAnimated:!0,shifts:Z.map(x=>V(b.current[x]))})},[a]);const g=(r==null?void 0:r.dark)??"#22232f",m=(r==null?void 0:r.accent)??"#fcd505",h=o=>({className:"bounce",ref:x=>{b.current[o]=x},style:{"--from":`${c.shifts[o]}px`,animationDelay:c.state==="loading"?`${o*B-A}ms`:void 0}});return e.jsx(K,{width:s,height:s,viewBox:"0 0 1000 1000",fill:"none","data-state":c.state,"data-animated":c.isAnimated||void 0,$appearDelay:i,...t?{role:"status","aria-label":t}:{"aria-hidden":!0},children:e.jsx("g",{className:"face",children:e.jsxs("g",{transform:"translate(-170 -170) scale(1.34)",children:[e.jsx("g",{...h(0),children:e.jsxs("g",{className:"shape left",children:[e.jsx("circle",{cx:"254.7",cy:"489.5",r:"89",stroke:g,strokeWidth:"63.3"}),e.jsx("circle",{className:"shape core",cx:"254.7",cy:"489.5",r:"62",fill:g})]})}),e.jsx("g",{transform:"translate(456.2 628)",children:e.jsx("path",{className:"shape smile",fill:m,d:F})}),e.jsx("g",{...h(1),children:e.jsx("circle",{className:"shape middle",cx:"500",cy:"540",r:"50.5",fill:m})}),e.jsx("g",{...h(2),children:e.jsxs("g",{className:"shape right",children:[e.jsx("circle",{cx:"708.5",cy:"477.6",r:"120",stroke:m,strokeWidth:"75"}),e.jsx("circle",{className:"shape core",cx:"708.5",cy:"477.6",r:"86",fill:m}),e.jsx("path",{className:"check",d:"M640 482 690 532 782 430",pathLength:1,stroke:g,strokeWidth:"36",strokeLinecap:"round",strokeLinejoin:"round"})]})})]})})})};q.__docgenInfo={description:"Загрузчик Инвойсбокс: три точки ждут, собираются в логотип, а после оплаты в глазу появляется галочка.\nСмонтированный сразу в `logo` или `success` стоит неподвижно — движение бывает только при смене `state`.",methods:[],displayName:"LogoLoader",props:{size:{required:!1,tsType:{name:"number"},description:"Сторона квадрата в px: 120 — весь экран, 72 — окно, 48 — блок. В кнопке — `InvoiceboxSpinner`",defaultValue:{value:"120",computed:!1}},state:{required:!1,tsType:{name:"union",raw:"'loading' | 'logo' | 'success'",elements:[{name:"literal",value:"'loading'"},{name:"literal",value:"'logo'"},{name:"literal",value:"'success'"}]},description:"`loading` — прыгают точки, `logo` — собрались в логотип, `success` — логотип с галочкой",defaultValue:{value:"'loading'",computed:!1}},label:{required:!1,tsType:{name:"string"},description:"Что прочитает скринридер. Без подписи загрузчик от него скрыт"},appearDelay:{required:!1,tsType:{name:"number"},description:"Не показывать первые N мс: на быстром ответе загрузчика не видно",defaultValue:{value:"0",computed:!1}},palette:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:"{ dark: string; accent: string }",signature:{properties:[{key:"dark",value:{name:"string",required:!0}},{key:"accent",value:{name:"string",required:!0}}]}}],raw:"Partial<{ dark: string; accent: string }>"},description:""}}};const ae={title:"common/LogoLoader",component:q,tags:["autodocs"],args:{size:120,state:"loading",label:"Загрузка"}},n={},d={args:{state:"logo"}},u={args:{state:"success"}};var j,L,v,$,_;n.parameters={...n.parameters,docs:{...(j=n.parameters)==null?void 0:j.docs,source:{originalSource:"{}",...(v=(L=n.parameters)==null?void 0:L.docs)==null?void 0:v.source},description:{story:"Поменяйте `state` в панели Controls — точки соберутся в логотип",...(_=($=n.parameters)==null?void 0:$.docs)==null?void 0:_.description}}};var E,N,T;d.parameters={...d.parameters,docs:{...(E=d.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    state: 'logo'
  }
}`,...(T=(N=d.parameters)==null?void 0:N.docs)==null?void 0:T.source}}};var C,w,O;u.parameters={...u.parameters,docs:{...(C=u.parameters)==null?void 0:C.docs,source:{originalSource:`{
  args: {
    state: 'success'
  }
}`,...(O=(w=u.parameters)==null?void 0:w.docs)==null?void 0:O.source}}};const te=["Loading","Logo","Success"];export{n as Loading,d as Logo,u as Success,te as __namedExportsOrder,ae as default};
