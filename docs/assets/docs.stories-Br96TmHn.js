import{j as o}from"./jsx-runtime-Cf8x2fCZ.js";import{M as a}from"./index.modern-B756xZz2.js";import{T as i}from"./index-CbE3Tmn1.js";import"./index-yBjzXJbu.js";import"./index-BioFo8Zg.js";import"./styled-components.browser.esm-Bej0aRk6.js";import"./index-53DfKgwZ.js";const y={title:"common/Toast"},t={render:()=>o.jsx(i,{variant:"bodyL",children:o.jsx(a,{children:`
### Установка

Используется библиотека [react-toastify](https://github.com/fkhadra/react-toastify).
Для корректной работы необходимо подключить стили, и добавить компонент ToastContainer в дерево компонентов.

\`\`\`ts
import { ToastContainer, toast } from '@invoicebox/ui';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
    return (
        <div>
            <ToastContainer />
            <button
                onClick={() => {
                    toast.success('Success');
                }}
            >
                Success
            </button>
            <button
                onClick={() => {
                    toast.error('Success');
                }}
            >
                Error
            </button>
        </div>
    );
}
\`\`\`
`})})};var n,r,s;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: () => <Typography variant="bodyL">
            <Markdown>
                {\`
### Установка

Используется библиотека [react-toastify](https://github.com/fkhadra/react-toastify).
Для корректной работы необходимо подключить стили, и добавить компонент ToastContainer в дерево компонентов.

\\\`\\\`\\\`ts
import { ToastContainer, toast } from '@invoicebox/ui';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
    return (
        <div>
            <ToastContainer />
            <button
                onClick={() => {
                    toast.success('Success');
                }}
            >
                Success
            </button>
            <button
                onClick={() => {
                    toast.error('Success');
                }}
            >
                Error
            </button>
        </div>
    );
}
\\\`\\\`\\\`
\`}
            </Markdown>
        </Typography>
}`,...(s=(r=t.parameters)==null?void 0:r.docs)==null?void 0:s.source}}};const b=["Installation"];export{t as Installation,b as __namedExportsOrder,y as default};
