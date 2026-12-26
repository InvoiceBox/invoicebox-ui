import{j as u}from"./jsx-runtime-Cf8x2fCZ.js";import{a as l}from"./index-44zVqsza.js";import{r as e}from"./index-BioFo8Zg.js";import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";const i=a=>{const t=e.useRef(a);return t.current=a,e.useCallback((...n)=>t.current(...n),[])},x={title:"hooks/useUnupdatableHandler",tags:["autodocs"]},r={render:()=>{const[,a]=e.useState(!1),t=e.useCallback(()=>a(p=>!p),[]),s=l("updatable");e.useEffect(()=>{s()},[s]);const n=i(l("unupdatable"));return e.useEffect(()=>{n()},[n]),u.jsx("div",{children:u.jsx("button",{onClick:t,children:"trigger rerander"})})}};var d,o,c;r.parameters={...r.parameters,docs:{...(d=r.parameters)==null?void 0:d.docs,source:{originalSource:`{
  render: () => {
    const [, setFlag] = useState(false);
    const triggerRerander = useCallback(() => setFlag(flag => !flag), []);
    const updatableHandler = action('updatable');
    useEffect(() => {
      // срабатывает при каждом ререндере
      updatableHandler();
    }, [updatableHandler]);
    const unupdatableHandler = useUnupdatableHandler(action('unupdatable'));
    useEffect(() => {
      // срабатывает один раз при первом рендере
      unupdatableHandler();
    }, [unupdatableHandler]);
    return <div>
                <button onClick={triggerRerander}>trigger rerander</button>
            </div>;
  }
}`,...(c=(o=r.parameters)==null?void 0:o.docs)==null?void 0:c.source}}};const E=["Default"];export{r as Default,E as __namedExportsOrder,x as default};
