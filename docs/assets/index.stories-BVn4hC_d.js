import{j as r}from"./jsx-runtime-Cf8x2fCZ.js";import{r as t}from"./index-BioFo8Zg.js";import{a as pn}from"./index-44zVqsza.js";import{b as c,g as F}from"./styled-components.browser.esm-Bej0aRk6.js";import{T as le}from"./index-CbE3Tmn1.js";import{r as Tn}from"./reducedMotion-d68R7A6t.js";import{I as $n}from"./index-CaTv-zNJ.js";import{u as Dn}from"./index-BYldf_Bj.js";import{D as _n}from"./index-zjtp_6al.js";import{S as Te}from"./index-POm48AoB.js";import{u as Wn}from"./index-C1XDYX3E.js";import{D as En}from"./index-BVunWtoY.js";import{S as An}from"./index-D9DKF3JX.js";import{C as $e}from"./index-C8LZUiYv.js";import{u as mn}from"./useComponentPalette-Cjn5AXdO.js";import{C as Hn}from"./index-CBijgohb.js";import{E as Nn}from"./index-qCDuW4Ny.js";import"./index-yBjzXJbu.js";import"./v4-C6aID195.js";import"./index-53DfKgwZ.js";import"./index-DNzha7dt.js";import"./index-nRroRP29.js";import"./styles-CD2TDyID.js";import"./index-CiFCyd49.js";import"./index-laXg9kQ2.js";import"./index-DVZecQqy.js";import"./index-CeaqXQde.js";import"./index-CrZ1ZVml.js";import"./useInputStyles-OWZiQS2t.js";import"./getLabelText-Cr0zvsX0.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./index-NWaVJdeN.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";import"./index-DSSVu3gG.js";const Vn=c.div`
    position: relative;
    width: 100%;
`,Bn=c.div`
    cursor: pointer;

    input {
        cursor: pointer;
    }
`,Fn=c.div`
    padding: ${({$usePadding:n})=>n?"0 8px":"none"};
`,zn=c(le)`
    overflow: hidden;
    width: 100%;
    text-align: left;
    transition: all 0.2s ease-in-out 0s;
    box-sizing: border-box;
    cursor: pointer;
    border-radius: ${({$usePadding:n})=>n?"12px":"none"};

    ${({$isSelected:n,$palette:d})=>n&&F`
            background-color: ${d.bgHover};
            border-radius: 8px;
        `}

    ${({$isActive:n,$palette:d})=>n&&F`
            background-color: ${d.bgHover};
        `}

    &:hover {
        background-color: ${({$palette:n})=>n.bgHover};
    }

    ${({$isGrouped:n})=>n&&F`
            padding-left: 30px;
        `}

    ${Tn}
`,qn=c(le)`
    padding: 12px 20px;
`,be=c.div`
    padding: ${({$usePadding:n})=>n?"12px":"12px 20px"};
    padding-left: ${({$isMultiple:n,$usePadding:d})=>n&&!d?"6px":void 0};
`,Ln=c.div`
    padding-top: 36px;
`,Pn=c.div`
    height: 36px;
`,Jn=c(le)`
    color: ${({$color:n})=>n};
`,Kn=c.div``,Un=c.div`
    display: flex;
    align-items: center;
    gap: 8px;
    padding-left: 16px;
`,Xn=c.div`
    flex: 0 0 auto;
    pointer-events: none;
`,Yn=(n,d)=>t.useMemo(()=>{const u=new Map;n.forEach(s=>{const p=u.get(s.groupId);p?p.push(s):u.set(s.groupId,[s])});const l=d.map(s=>({group:s,options:u.get(s.id)||[]}));return l.push({group:null,options:u.get(void 0)||[]}),l.filter(s=>s.options.length>0)},[d,n]),ve=6,Zn=c.div`
    display: flex;
    align-items: center;
    gap: ${ve}px;
    width: 100%;
    min-width: 0;

    ${({$collapse:n})=>n?F`
                  flex-wrap: nowrap;
                  overflow: hidden;
              `:F`
                  flex-wrap: wrap;
              `}
`,De=c.div`
    display: inline-flex;
    flex: 0 0 auto;
    max-width: 100%;
`,Qn=c(le)`
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
`,er=c.button`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    width: 14px;
    height: 14px;
    padding: 0;
    border: none;
    background: none;
    color: inherit;
    font-size: 16px;
    line-height: 1;
    cursor: pointer;
`,nr="xs",gn=({selectedOptions:n,onRemove:d,collapse:u=!1,chipProps:l})=>{const s=mn("select"),p=(l==null?void 0:l.color)??s.tagColor,G=(l==null?void 0:l.bgColor)??s.tagBg,E=(l==null?void 0:l.size)??nr,w=t.useRef(null),z=t.useRef([]),q=t.useRef(null),[L,I]=t.useState(n.length),A=t.useCallback((g,M)=>{g.preventDefault(),g.stopPropagation(),d(M)},[d]);t.useLayoutEffect(()=>{if(!u){I(n.length);return}const g=w.current;if(!g)return;const M=()=>{var B;const V=n.length,ue=g.clientWidth,T=z.current.slice(0,V).map(S=>(S==null?void 0:S.offsetWidth)||0),ce=((B=q.current)==null?void 0:B.offsetWidth)||0,$=S=>{let j=0,v=0;for(let D=0;D<V;D+=1){const P=T[D]+(v>0?ve:0);if(j+P<=ue-S)j+=P,v+=1;else break}return v};let o=$(0);o<V&&(o=Math.max($(ce+ve),1)),I(o)};M();const f=new ResizeObserver(M);return f.observe(g),()=>f.disconnect()},[u,n]);const O=u?L:n.length,H=n.length-O,N={position:"absolute",visibility:"hidden",pointerEvents:"none"};return r.jsxs(Zn,{ref:w,$collapse:u,children:[n.map((g,M)=>r.jsx(De,{ref:f=>{z.current[M]=f},style:u&&M>=O?N:void 0,children:r.jsx($e,{size:E,color:p,bgColor:G,label:r.jsxs(r.Fragment,{children:[r.jsx(Qn,{variant:"smallMedium",children:g.label}),r.jsx(er,{type:"button",onMouseDown:f=>f.preventDefault(),onClick:f=>A(f,g.value),children:"×"})]})})},g.value)),u&&r.jsx(De,{ref:q,style:H>0?void 0:N,children:r.jsx($e,{size:E,color:p,bgColor:G,label:`+${H}`})})]})};gn.__docgenInfo={description:"",methods:[],displayName:"MultipleValue",props:{selectedOptions:{required:!0,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ label: string; value: TValue; groupId?: string; entity?: unknown }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"value",value:{name:"TValue",required:!0}},{key:"groupId",value:{name:"string",required:!1}},{key:"entity",value:{name:"unknown",required:!1}}]}}],raw:"TOption<TValue>[]"},description:""},onRemove:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: TValue) => void",signature:{arguments:[{type:{name:"TValue"},name:"value"}],return:{name:"void"}}},description:""},collapse:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},chipProps:{required:!1,tsType:{name:"Partial",elements:[{name:"Omit",elements:[{name:"signature",type:"object",raw:`{
    label: string | ReactNode;
    color: string;
    bgColor: string;
    size?: TChipSize;
}`,signature:{properties:[{key:"label",value:{name:"union",raw:"string | ReactNode",elements:[{name:"string"},{name:"ReactNode"}],required:!0}},{key:"color",value:{name:"string",required:!0}},{key:"bgColor",value:{name:"string",required:!0}},{key:"size",value:{name:"union",raw:"'xxs' | 'xs'",elements:[{name:"literal",value:"'xxs'"},{name:"literal",value:"'xs'"}],required:!1}}]}},{name:"literal",value:"'label'"}],raw:"Omit<TChipProps, 'label'>"}],raw:"Partial<Omit<TChipProps, 'label'>>"},description:""}}};const rr=294,_e="option-identifier",tr=n=>{const{label:d,hasError:u,placeholder:l,name:s,value:p,renderValue:G,onChange:E,options:w,groups:z=[],isResetButtonEnabled:q=!1,size:L,renderOption:I,dropdownHeader:A,isDrawerOptions:O=!1,renderGroup:H,scrollbarMaxHeight:N=rr,scrollbarHeader:g,emptyOptionsLabel:M,isLoading:f,onBlur:V,required:ue,usePadding:T=!1,dropdownWidth:ce,useModernStyles:$=!1}=n,o=n.isMultiple===!0,B=o?n.collapseTags??!1:!1,S=o?n.chipProps:void 0,j=E,v=E,D=mn("select"),{inFocus:P,handleFocus:bn,handleBlur:pe}=Dn({onBlur:V}),[m,xe]=t.useState(!1),vn=$&&!L?"L":L||"M",J=t.useRef(null),Ce=t.useRef(null),x=t.useMemo(()=>o?p??[]:[],[o,p]),h=t.useMemo(()=>o?void 0:w.find(e=>e.value===p),[o,w,p]),K=t.useMemo(()=>o?w.filter(e=>x.includes(e.value)):[],[o,w,x]),ye=t.useMemo(()=>new Set(x),[x]),_=Yn(w,z),k=t.useMemo(()=>_.reduce((e,a)=>e.concat(a.options),[]),[_]),xn=t.useMemo(()=>new Map(k.map((e,a)=>[e.value,a])),[k]),U=t.useId(),Oe=`${U}-listbox`,Me=e=>`${U}-option-${e}`,[C,me]=t.useState(-1),W=t.useCallback(()=>{xe(!0),me(o?-1:k.findIndex(e=>e.value===p))},[k,o,p]),b=t.useCallback(()=>xe(!1),[]);t.useEffect(()=>{var e;C<0||(e=document.getElementById(`${U}-option-${C}`))==null||e.scrollIntoView({block:"nearest"})},[C,U]);const ge=t.useRef(null),fe=Wn(b,[ge]),Cn=bn,yn=t.useCallback(e=>{var Y,Ie;const a=e.relatedTarget,i=(a==null?void 0:a.dataset.optionIdentifier)===_e;if(!!a&&!((Y=fe.current)!=null&&Y.contains(a))&&!((Ie=ge.current)!=null&&Ie.contains(a))&&b(),!i){pe(e);return}J.current=()=>pe(e)},[pe,b,fe]),X=t.useCallback(e=>{if(o){const a=x.includes(e)?x.filter(i=>i!==e):[...x,e];v(a);return}j(e),b(),J.current&&(J.current(),J.current=null)},[b,o,x,v,j]),On=t.useCallback(e=>{X(JSON.parse(e.currentTarget.dataset.value))},[X]),Mn=t.useCallback(e=>{const a=k.length;switch(e.key){case"ArrowDown":e.preventDefault(),m?a&&me(i=>(i+1)%a):W();break;case"ArrowUp":e.preventDefault(),m?a&&me(i=>i<=0?a-1:i-1):W();break;case"Enter":case" ":e.preventDefault(),m?C>=0&&C<a&&X(k[C].value):W();break;case"Escape":m&&(e.preventDefault(),b());break;case"Tab":m&&b();break}},[C,k,b,W,m,X]),we=t.useCallback(e=>v(x.filter(a=>a!==e)),[x,v]),wn=t.useCallback(()=>o?v([]):j(null),[o,v,j]),Sn=()=>{var e;(e=Ce.current)==null||e.blur(),W()},Rn=()=>{m?b():W()},Se=e=>{if(I){if(!e.entity){console.error("option.entity not found");return}return I(e.entity)}return r.jsx(be,{$usePadding:T,$isMultiple:o,children:e.label})},jn=e=>{if(e){if(H){if(!e.entity){console.error("group.entity not found");return}return H(e.entity)}return r.jsx(qn,{variant:"headerText",children:e.label})}return null},Re=r.jsxs(Kn,{role:"listbox",id:Oe,"aria-multiselectable":o||void 0,children:[g,_.map(({group:e,options:a})=>r.jsxs(t.Fragment,{children:[jn(e),a.map(i=>{const he=xn.get(i.value),Y=o?ye.has(i.value):i.value===p;return r.jsx(Fn,{$usePadding:T,children:r.jsx(zn,{id:Me(he),role:"option","aria-selected":Y,$palette:D,variant:"bodyMRegular",onClick:On,"data-value":JSON.stringify(i.value),"data-option-identifier":_e,$isGrouped:!!e&&!I,$usePadding:T,$isSelected:!o&&i.value===p,$isActive:he===C,children:o?r.jsxs(Un,{children:[r.jsx(Xn,{children:r.jsx(Hn,{checked:ye.has(i.value),readOnly:!0,tabIndex:-1,"aria-hidden":!0})}),Se(i)]}):Se(i)},i.value)},i.value)})]},(e==null?void 0:e.id)||null))]}),je=r.jsx(be,{children:r.jsx(Jn,{variant:"bodyMRegular",$color:D.empty,children:M||"Нет значений"})}),ke=r.jsx(r.Fragment,{children:[0,1,2].map(e=>r.jsx(be,{children:r.jsx(An,{height:20,borderRadius:4})},e))}),kn=()=>f?ke:_.length?r.jsx(Te,{maxHeight:N,children:Re}):je,Gn=()=>f?ke:_.length?r.jsxs(r.Fragment,{children:[A,r.jsxs(Te,{maxHeight:N,children:[Re,r.jsx(Pn,{})]})]}):r.jsxs(r.Fragment,{children:[A," ",je]}),Ge=t.useMemo(()=>{if(o)return K.length?r.jsx(gn,{selectedOptions:K,onRemove:we,collapse:B,chipProps:S}):void 0;if(!(!G||!(h!=null&&h.entity)))return G(h==null?void 0:h.entity)},[o,K,we,B,S,G,h==null?void 0:h.entity]),In=o?K.map(e=>e.label).join(", "):(h==null?void 0:h.label)||"";return r.jsxs(Vn,{ref:O?void 0:fe,children:[r.jsx(Bn,{children:r.jsx($n,{ref:Ce,label:d,hasError:u,inFocus:o?m:P,placeholder:l,onFocus:O?void 0:Cn,onBlur:O?void 0:yn,value:In,renderedValue:Ge,name:s,isOpen:m,onReset:q?wn:void 0,size:vn,onClick:O||Ge?Sn:Rn,required:ue,useModernStyles:$,comboboxProps:{role:"combobox","aria-expanded":m,"aria-haspopup":"listbox","aria-controls":m&&_.length?Oe:void 0,"aria-activedescendant":m&&C>=0?Me(C):void 0,onKeyDown:O?void 0:Mn}})}),O?r.jsx(En,{onClose:b,isOpen:m,isPadding:!1,children:r.jsx(Ln,{children:Gn()})}):r.jsxs(_n,{ref:ge,isOpen:m,onAnchorHidden:b,isAutoPosition:!0,width:ce||"100%",usePadding:T,positionVertical:$?-1:void 0,children:[!f&&A,kn()]})]})},de=n=>r.jsx(Nn,{children:r.jsx(tr,{...n})});de.__docgenInfo={description:"",methods:[],displayName:"Select"};const zr={title:"form/Select",component:de,tags:["autodocs"]},R=n=>{const[d,u]=t.useState(null),l=t.useCallback(s=>{u(s),pn("onChange")(s)},[]);return r.jsx(de,{...n,value:d,onChange:l})},y={hasError:!1,label:"Label",name:"name",placeholder:"Placeholder",isResetButtonEnabled:!1,size:"L",isLoading:!1,options:[{label:"Option 1",value:"option-1",groupId:"1",entity:{id:1,name:"name option 1"}},{label:"Option 2",value:"option-2",groupId:"1",entity:{id:2,name:"name option 2"}},{label:"Option 3",value:"option-3",groupId:"2",entity:{id:3,name:"name option 3"}},{label:"Option 4",value:"option-4",groupId:"2",entity:{id:4,name:"name option 4"}},{label:"Option 5",value:"option-5",entity:{id:5,name:"name option 5"}},{label:"Option 6",value:"option-6",entity:{id:6,name:"name option 6"}},{label:"Option 7",value:"option-7",entity:{id:7,name:"name option 7"}},{label:"Option 8",value:"option-8",entity:{id:8,name:"name option 8"}},{label:"Option 9",value:"option-9",entity:{id:9,name:"name option 9"}},{label:"Option 10",value:"option-10",entity:{id:10,name:"name option 10"}},{label:"Option 11",value:"option-11",entity:{id:11,name:"name option 11"}},{label:"Option 12",value:"option-12",entity:{id:12,name:"name option 12"}}],useModernStyles:!0},or={1:"red",2:"blue",3:"green",4:"red",5:"blue",6:"green",7:"red",8:"blue",9:"green"},fn=n=>r.jsxs("div",{children:["Hello ",n.name," "]}),ar=n=>r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[r.jsx("div",{style:{width:40,height:40,backgroundColor:or[n.id],borderRadius:10,border:"1px solid lightgrey"}}),"Selected color: ",n.name," "]}),sr=n=>r.jsxs("div",{children:["Group name is: ",n.name," "]}),Z={args:{...y},render:R},Q={args:{...y,options:[]},render:R},ee={args:{...y,dropdownHeader:r.jsx("div",{children:"Dropdown header"}),options:[]},render:R},ne={args:{...y,renderOption:fn},render:R},re={args:{...y,groups:[{label:"Group 1",id:"1"},{label:"Group 2",id:"2"}]},render:R},te={args:{...y,groups:[{label:"Group 1",id:"1"},{label:"Group 2",id:"2"}],renderOption:fn},render:R},oe={args:{...y,groups:[{label:"Group 1",id:"1",entity:{name:"name group 1"}},{label:"Group 2",id:"2",entity:{name:"name group 2"}}],renderGroup:sr},render:R},ae={args:{...y,renderValue:ar},render:R},hn=n=>{const[d,u]=t.useState([]),l=t.useCallback(s=>{u(s),pn("onChange")(s)},[]);return r.jsx("div",{style:{maxWidth:360},children:r.jsx(de,{...n,value:d,onChange:l})})},se={args:{...y,isMultiple:!0},render:hn},ie={args:{...y,isMultiple:!0,collapseTags:!0},render:hn};var We,Ee,Ae;Z.parameters={...Z.parameters,docs:{...(We=Z.parameters)==null?void 0:We.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS
  },
  render: Component
}`,...(Ae=(Ee=Z.parameters)==null?void 0:Ee.docs)==null?void 0:Ae.source}}};var He,Ne,Ve;Q.parameters={...Q.parameters,docs:{...(He=Q.parameters)==null?void 0:He.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    options: []
  },
  render: Component
}`,...(Ve=(Ne=Q.parameters)==null?void 0:Ne.docs)==null?void 0:Ve.source}}};var Be,Fe,ze;ee.parameters={...ee.parameters,docs:{...(Be=ee.parameters)==null?void 0:Be.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    dropdownHeader: <div>Dropdown header</div>,
    options: []
  },
  render: Component
}`,...(ze=(Fe=ee.parameters)==null?void 0:Fe.docs)==null?void 0:ze.source}}};var qe,Le,Pe;ne.parameters={...ne.parameters,docs:{...(qe=ne.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    renderOption
  },
  render: Component
}`,...(Pe=(Le=ne.parameters)==null?void 0:Le.docs)==null?void 0:Pe.source}}};var Je,Ke,Ue;re.parameters={...re.parameters,docs:{...(Je=re.parameters)==null?void 0:Je.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    groups: [{
      label: 'Group 1',
      id: '1'
    }, {
      label: 'Group 2',
      id: '2'
    }]
  },
  render: Component
}`,...(Ue=(Ke=re.parameters)==null?void 0:Ke.docs)==null?void 0:Ue.source}}};var Xe,Ye,Ze;te.parameters={...te.parameters,docs:{...(Xe=te.parameters)==null?void 0:Xe.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    groups: [{
      label: 'Group 1',
      id: '1'
    }, {
      label: 'Group 2',
      id: '2'
    }],
    renderOption
  },
  render: Component
}`,...(Ze=(Ye=te.parameters)==null?void 0:Ye.docs)==null?void 0:Ze.source}}};var Qe,en,nn;oe.parameters={...oe.parameters,docs:{...(Qe=oe.parameters)==null?void 0:Qe.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    groups: [{
      label: 'Group 1',
      id: '1',
      entity: {
        name: 'name group 1'
      }
    }, {
      label: 'Group 2',
      id: '2',
      entity: {
        name: 'name group 2'
      }
    }],
    renderGroup
  },
  render: Component
}`,...(nn=(en=oe.parameters)==null?void 0:en.docs)==null?void 0:nn.source}}};var rn,tn,on;ae.parameters={...ae.parameters,docs:{...(rn=ae.parameters)==null?void 0:rn.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    renderValue
  },
  render: Component
}`,...(on=(tn=ae.parameters)==null?void 0:tn.docs)==null?void 0:on.source}}};var an,sn,ln;se.parameters={...se.parameters,docs:{...(an=se.parameters)==null?void 0:an.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    isMultiple: true
  },
  render: MultipleComponent
}`,...(ln=(sn=se.parameters)==null?void 0:sn.docs)==null?void 0:ln.source}}};var dn,un,cn;ie.parameters={...ie.parameters,docs:{...(dn=ie.parameters)==null?void 0:dn.docs,source:{originalSource:`{
  args: {
    ...COMMON_ARGS,
    isMultiple: true,
    collapseTags: true
  },
  render: MultipleComponent
}`,...(cn=(un=ie.parameters)==null?void 0:un.docs)==null?void 0:cn.source}}};const qr=["Default","EmptyOptions","WithDropdownHeader","RenderOption","WithGroups","RenderOptionWithGroups","WithCustomGroups","WithRenderedValue","Multiple","MultipleCollapsed"];export{Z as Default,Q as EmptyOptions,se as Multiple,ie as MultipleCollapsed,ne as RenderOption,te as RenderOptionWithGroups,oe as WithCustomGroups,ee as WithDropdownHeader,re as WithGroups,ae as WithRenderedValue,qr as __namedExportsOrder,zr as default};
