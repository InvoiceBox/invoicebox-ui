import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{S as n}from"./index-D9DKF3JX.js";import{r as s}from"./index-BioFo8Zg.js";import{g as h,a as x,b as k,c as v,d as b,e as m,f as j,h as S,i as y,j as f,k as w,l as E,m as I,n as q,o as U,p as T,q as L,r as D,s as B,t as A,v as M,w as C,x as O,y as W,z as F,A as H,B as R,C as _,D as z,E as N,F as V,G,H as J,I as K,J as Q,P as X}from"./useComponentPalette-Cjn5AXdO.js";import{d as Y}from"./constants-Cg2zIfhO.js";import{T as Z}from"./index-CbE3Tmn1.js";import"./index-yBjzXJbu.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./reducedMotion-d68R7A6t.js";import"./alias-CFCl6DXc.js";import"./index-53DfKgwZ.js";const a=({children:i,abstract:o,skeleton:d})=>{const t=s.useMemo(()=>({...Y,...o}),[o]),c=s.useMemo(()=>({...h(t),...d}),[t,d]),P=s.useMemo(()=>({skeleton:c,invoiceboxSpinner:Q(t),secondaryButton:K(t),arrow:J(t),inputLabel:G(t),pureInput:V(t),searchInput:N(t),dropdown:z(t),scrollbar:_(t),select:R(t),countrySelect:H(t),dateInput:F(t),warningIcon:W(t),divider:O(t),calendar:C(t),bgCard:M(t),toast:A(t),autocompleteDefaultOption:B(t),organizationAutocompleteItem:D(t),drawer:L(t),entityAutocompleteOptionsDrawer:T(t),codeInput:U(t),resetButton:q(t),toggle:I(t),readOnlyLabelValueField:E(t),pointsLoader:w(t),tagsInput:f(t),timePicker:y(t),mobileWheelPicker:S(t),dateTimeInput:j(t),drawerHeader:m(t),checkbox:b(t),tooltip:v(t),modal:k(t),wentWrongModal:x(t)}),[c,t]);return e.jsx(X.Provider,{value:P,children:i})};a.__docgenInfo={description:"",methods:[],displayName:"PaletteProvider",props:{children:{required:!0,tsType:{name:"ReactNode"},description:""},abstract:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
    primary: string;
    secondary: string;
    base: string;
    error: string;
    neutralUsual: string;
    neutralLight: string;
    neutralHeavy: string;
    neutralMassive: string;
    neutralFoggy: string;
    neutralBrutal: string;
}`,signature:{properties:[{key:"primary",value:{name:"string",required:!0}},{key:"secondary",value:{name:"string",required:!0}},{key:"base",value:{name:"string",required:!0}},{key:"error",value:{name:"string",required:!0}},{key:"neutralUsual",value:{name:"string",required:!0}},{key:"neutralLight",value:{name:"string",required:!0}},{key:"neutralHeavy",value:{name:"string",required:!0}},{key:"neutralMassive",value:{name:"string",required:!0}},{key:"neutralFoggy",value:{name:"string",required:!0}},{key:"neutralBrutal",value:{name:"string",required:!0}}]}}],raw:"Partial<TAbstractPalette>"},description:""},skeleton:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
    bg: string;
    flicker: string;
}`,signature:{properties:[{key:"bg",value:{name:"string",required:!0}},{key:"flicker",value:{name:"string",required:!0}}]}}],raw:"Partial<TSkeletonPalette>"},description:""}}};const r=({children:i})=>e.jsx("div",{style:{width:100,height:40},children:i}),ce={title:"palette/Palette"},l={render:()=>e.jsxs(Z,{variant:"bodyL",children:[e.jsx("h1",{children:"Система цветов"}),e.jsxs("div",{children:[e.jsx("h3",{children:"Поведение по умолчанию"}),e.jsx("p",{children:"Можно использовать компоненты без определения цветов, тогда будут использованы цвета по умолчанию."}),e.jsx("pre",{children:e.jsx("code",{children:"<Skeleton />"})}),e.jsx(r,{children:e.jsx(n,{})})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Переопределение цветов на уровне вызова компонента"}),e.jsxs("p",{children:["Можно переопределить цвета на уровне вызова компонента, для этого используйте свойство"," ",e.jsx("code",{children:"palette"}),"."]}),e.jsx("pre",{children:e.jsx("code",{children:"<Skeleton palette={{ bg: '#c9c', flicker: '#5a5' }} />"})}),e.jsx(r,{children:e.jsx(n,{palette:{bg:"#c9c",flicker:"#5a5"}})}),e.jsx("p",{children:e.jsxs("i",{children:["Если у компонента нет свойства ",e.jsx("code",{children:"palette"}),", а вам оно требуется, создайте"," ",e.jsx("a",{href:"https://github.com/InvoiceBox/invoicebox-ui/issues",children:"issue"}),". Или добавьте самостоятельно и откройте pull request, используя в качестве примера, компонент"," ",e.jsx("code",{children:"Skeleton"}),"."]})})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Переопределение цветов конкретного компонента"}),e.jsxs("p",{children:["Можно переопределить поведение по умолчанию конкретного компонента. Для этого используйте"," ",e.jsx("code",{children:"PaletteProvider"})," и его свойство соответствующее компоненту."]}),e.jsx("pre",{children:e.jsxs("code",{children:[`<PaletteProvider skeleton={{ bg: '#39c', flicker: '#5cc' }}>
`,`    <Skeleton />
`,"</PaletteProvider>"]})}),e.jsx(r,{children:e.jsx(a,{skeleton:{bg:"#39c",flicker:"#5cc"},children:e.jsx(n,{})})}),e.jsx("p",{children:e.jsxs("i",{children:["Если у ",e.jsx("code",{children:"PaletteProvider"})," нет свойства соответствующего компоненту, а вам оно требуется, создайте"," ",e.jsx("a",{href:"https://github.com/InvoiceBox/invoicebox-ui/issues",children:"issue"}),". Или добавьте самостоятельно и откройте pull request, используя в качестве примера, компонент"," ",e.jsx("code",{children:"Skeleton"}),"."]})})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Переопределение абстрактных цветов"}),e.jsxs("p",{children:["Все цвета компонентов создаются из абстрактных цветов. Переопределяя абстрактные цвета, можно изменить цветовую палитру всех компонентов разом. Это может быть полезно для темирования. Для переопределения абстрактных цветов используйте"," ",e.jsx("code",{children:"PaletteProvider"})," и его свойство ",e.jsx("code",{children:"abstract"}),"."]}),e.jsx("pre",{children:e.jsxs("code",{children:[`<PaletteProvider abstract={{ neutralUsual: '#c93', neutralLight: '#cc5' }}>
`,`    <Skeleton />
`,"</PaletteProvider>"]})}),e.jsx(r,{children:e.jsx(a,{abstract:{neutralUsual:"#c93",neutralLight:"#cc5"},children:e.jsx(n,{})})})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Приоритет цветов"}),e.jsxs("p",{children:["Самый высокий приоритет имеют цвета на уровне вызова компонента. Затем цвета по умолчанию, назначенные при помощи ",e.jsx("code",{children:"PaletteProvider"})," и соответствующего свойства. Затем абстрактные цвета, назначенные при помощи ",e.jsx("code",{children:"PaletteProvider"})," и свойства"," ",e.jsx("code",{children:"abstract"}),"."]}),e.jsx("pre",{children:e.jsxs("code",{children:[`<PaletteProvider abstract={{ neutralUsual: 'red' }} skeleton={{ bg: 'green' }}>
`,`    <Skeleton palette={{ bg: 'blue' }}/>
`,"</PaletteProvider>"]})}),e.jsx(r,{children:e.jsx(a,{abstract:{neutralUsual:"red"},skeleton:{bg:"green"},children:e.jsx(n,{palette:{bg:"blue"}})})}),e.jsx("pre",{children:e.jsxs("code",{children:[`<PaletteProvider abstract={{ neutralUsual: 'red' }} skeleton={{ bg: 'green' }}>
`,`    <Skeleton />
`,"</PaletteProvider>"]})}),e.jsx(r,{children:e.jsx(a,{abstract:{neutralUsual:"red"},skeleton:{bg:"green"},children:e.jsx(n,{})})}),e.jsx("pre",{children:e.jsxs("code",{children:[`<PaletteProvider abstract={{ neutralUsual: 'red' }}>
`,`    <Skeleton />
`,"</PaletteProvider>"]})}),e.jsx(r,{children:e.jsx(a,{abstract:{neutralUsual:"red"},children:e.jsx(n,{})})})]}),e.jsxs("div",{children:[e.jsx("h3",{children:"Частичное и полное переопределение цветов"}),e.jsx("p",{children:"На любом уровне можно переопределить любое количество цветов."}),e.jsx("pre",{children:e.jsx("code",{children:"<Skeleton palette={{ bg: 'pink' }}/>"})}),e.jsx(r,{children:e.jsx(n,{palette:{bg:"pink"}})}),e.jsx("pre",{children:e.jsx("code",{children:"<Skeleton palette={{ flicker: 'brown' }}/>"})}),e.jsx(r,{children:e.jsx(n,{palette:{flicker:"brown"}})}),e.jsx("pre",{children:e.jsx("code",{children:"<Skeleton palette={{ bg: 'pink', flicker: 'brown' }}/>"})}),e.jsx(r,{children:e.jsx(n,{palette:{bg:"pink",flicker:"brown"}})})]})]})};var p,u,g;l.parameters={...l.parameters,docs:{...(p=l.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => <Typography variant="bodyL">
            <h1>Система цветов</h1>
            <div>
                <h3>Поведение по умолчанию</h3>
                <p>
                    Можно использовать компоненты без определения цветов, тогда будут использованы цвета по
                    умолчанию.
                </p>
                <pre>
                    <code>{'<Skeleton />'}</code>
                </pre>
                <Example>
                    <Skeleton />
                </Example>
            </div>
            <div>
                <h3>Переопределение цветов на уровне вызова компонента</h3>
                <p>
                    Можно переопределить цвета на уровне вызова компонента, для этого используйте свойство{' '}
                    <code>palette</code>.
                </p>
                <pre>
                    <code>{"<Skeleton palette={{ bg: '#c9c', flicker: '#5a5' }} />"}</code>
                </pre>
                <Example>
                    <Skeleton palette={{
          bg: '#c9c',
          flicker: '#5a5'
        }} />
                </Example>
                <p>
                    <i>
                        Если у компонента нет свойства <code>palette</code>, а вам оно требуется, создайте{' '}
                        <a href="https://github.com/InvoiceBox/invoicebox-ui/issues">issue</a>. Или добавьте
                        самостоятельно и откройте pull request, используя в качестве примера, компонент{' '}
                        <code>Skeleton</code>.
                    </i>
                </p>
            </div>
            <div>
                <h3>Переопределение цветов конкретного компонента</h3>
                <p>
                    Можно переопределить поведение по умолчанию конкретного компонента. Для этого используйте{' '}
                    <code>PaletteProvider</code> и его свойство соответствующее компоненту.
                </p>
                <pre>
                    <code>
                        {\`<PaletteProvider skeleton={{ bg: '#39c', flicker: '#5cc' }}>\\n\`}
                        {\`    <Skeleton />\\n\`}
                        {\`</PaletteProvider>\`}
                    </code>
                </pre>
                <Example>
                    <PaletteProvider skeleton={{
          bg: '#39c',
          flicker: '#5cc'
        }}>
                        <Skeleton />
                    </PaletteProvider>
                </Example>
                <p>
                    <i>
                        Если у <code>PaletteProvider</code> нет свойства соответствующего компоненту, а вам
                        оно требуется, создайте{' '}
                        <a href="https://github.com/InvoiceBox/invoicebox-ui/issues">issue</a>. Или добавьте
                        самостоятельно и откройте pull request, используя в качестве примера, компонент{' '}
                        <code>Skeleton</code>.
                    </i>
                </p>
            </div>
            <div>
                <h3>Переопределение абстрактных цветов</h3>
                <p>
                    Все цвета компонентов создаются из абстрактных цветов. Переопределяя абстрактные цвета,
                    можно изменить цветовую палитру всех компонентов разом. Это может быть полезно для
                    темирования. Для переопределения абстрактных цветов используйте{' '}
                    <code>PaletteProvider</code> и его свойство <code>abstract</code>.
                </p>
                <pre>
                    <code>
                        {\`<PaletteProvider abstract={{ neutralUsual: '#c93', neutralLight: '#cc5' }}>\\n\`}
                        {\`    <Skeleton />\\n\`}
                        {\`</PaletteProvider>\`}
                    </code>
                </pre>
                <Example>
                    <PaletteProvider abstract={{
          neutralUsual: '#c93',
          neutralLight: '#cc5'
        }}>
                        <Skeleton />
                    </PaletteProvider>
                </Example>
            </div>
            <div>
                <h3>Приоритет цветов</h3>
                <p>
                    Самый высокий приоритет имеют цвета на уровне вызова компонента. Затем цвета по умолчанию,
                    назначенные при помощи <code>PaletteProvider</code> и соответствующего свойства. Затем
                    абстрактные цвета, назначенные при помощи <code>PaletteProvider</code> и свойства{' '}
                    <code>abstract</code>.
                </p>
                <pre>
                    <code>
                        {\`<PaletteProvider abstract={{ neutralUsual: 'red' }} skeleton={{ bg: 'green' }}>\\n\`}
                        {\`    <Skeleton palette={{ bg: 'blue' }}/>\\n\`}
                        {\`</PaletteProvider>\`}
                    </code>
                </pre>
                <Example>
                    <PaletteProvider abstract={{
          neutralUsual: 'red'
        }} skeleton={{
          bg: 'green'
        }}>
                        <Skeleton palette={{
            bg: 'blue'
          }} />
                    </PaletteProvider>
                </Example>
                <pre>
                    <code>
                        {\`<PaletteProvider abstract={{ neutralUsual: 'red' }} skeleton={{ bg: 'green' }}>\\n\`}
                        {\`    <Skeleton />\\n\`}
                        {\`</PaletteProvider>\`}
                    </code>
                </pre>
                <Example>
                    <PaletteProvider abstract={{
          neutralUsual: 'red'
        }} skeleton={{
          bg: 'green'
        }}>
                        <Skeleton />
                    </PaletteProvider>
                </Example>
                <pre>
                    <code>
                        {\`<PaletteProvider abstract={{ neutralUsual: 'red' }}>\\n\`}
                        {\`    <Skeleton />\\n\`}
                        {\`</PaletteProvider>\`}
                    </code>
                </pre>
                <Example>
                    <PaletteProvider abstract={{
          neutralUsual: 'red'
        }}>
                        <Skeleton />
                    </PaletteProvider>
                </Example>
            </div>
            <div>
                <h3>Частичное и полное переопределение цветов</h3>
                <p>На любом уровне можно переопределить любое количество цветов.</p>
                <pre>
                    <code>{\`<Skeleton palette={{ bg: 'pink' }}/>\`}</code>
                </pre>
                <Example>
                    <Skeleton palette={{
          bg: 'pink'
        }} />
                </Example>
                <pre>
                    <code>{\`<Skeleton palette={{ flicker: 'brown' }}/>\`}</code>
                </pre>
                <Example>
                    <Skeleton palette={{
          flicker: 'brown'
        }} />
                </Example>
                <pre>
                    <code>{\`<Skeleton palette={{ bg: 'pink', flicker: 'brown' }}/>\`}</code>
                </pre>
                <Example>
                    <Skeleton palette={{
          bg: 'pink',
          flicker: 'brown'
        }} />
                </Example>
            </div>
        </Typography>
}`,...(g=(u=l.parameters)==null?void 0:u.docs)==null?void 0:g.source}}};const pe=["Docs"];export{l as Docs,pe as __namedExportsOrder,ce as default};
