import{j as a}from"./jsx-runtime-Cf8x2fCZ.js";import{u as l}from"./index-C8ri01RD.js";import{D as s}from"./index-BVunWtoY.js";import{M as t}from"./index-DPLPHNW3.js";const u=({children:e,isOpen:r,onClose:n,drawerProps:i,modalProps:o})=>l()?a.jsx(s,{onClose:n,isOpen:r,...i,children:e}):a.jsx(t,{onClose:n,isOpen:r,...o,children:e});u.__docgenInfo={description:"Модалка на десктопе и шторка (Drawer) на мобильных. Скролл фона блокируют сами Modal и Drawer.",methods:[],displayName:"AdaptiveModalDrawer",props:{isOpen:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},drawerProps:{required:!1,tsType:{name:"Omit",elements:[{name:"signature",type:"object",raw:`{
    children: ReactNode;
    onClose: () => void;
    title?: string;
    isErrorBorder?: boolean;
    isOpen: boolean;
    isPadding?: boolean;
    borderColor?: string;
    overflow?: string;
    onOpenEnd?: () => void;
}`,signature:{properties:[{key:"children",value:{name:"ReactNode",required:!0}},{key:"onClose",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"title",value:{name:"string",required:!1}},{key:"isErrorBorder",value:{name:"boolean",required:!1}},{key:"isOpen",value:{name:"boolean",required:!0}},{key:"isPadding",value:{name:"boolean",required:!1}},{key:"borderColor",value:{name:"string",required:!1}},{key:"overflow",value:{name:"string",required:!1}},{key:"onOpenEnd",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!1}}]}},{name:"union",raw:"'isOpen' | 'onClose' | 'children'",elements:[{name:"literal",value:"'isOpen'"},{name:"literal",value:"'onClose'"},{name:"literal",value:"'children'"}]}],raw:"Omit<TDrawerProps, 'isOpen' | 'onClose' | 'children'>"},description:""},modalProps:{required:!1,tsType:{name:"Omit",elements:[{name:"signature",type:"object",raw:`{
    onClose: () => void;
    isOpen: boolean;
    overflow?: string;
    width?: number;
    isDisabledOutsideClick?: boolean;
    /** кнопка разворота окна на весь экран (только в десктопной версии) */
    isExpandable?: boolean;
    children?: ReactNode;
}`,signature:{properties:[{key:"onClose",value:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}},required:!0}},{key:"isOpen",value:{name:"boolean",required:!0}},{key:"overflow",value:{name:"string",required:!1}},{key:"width",value:{name:"number",required:!1}},{key:"isDisabledOutsideClick",value:{name:"boolean",required:!1}},{key:"isExpandable",value:{name:"boolean",required:!1},description:"кнопка разворота окна на весь экран (только в десктопной версии)"},{key:"children",value:{name:"ReactNode",required:!1}}]}},{name:"union",raw:"'isOpen' | 'onClose' | 'children'",elements:[{name:"literal",value:"'isOpen'"},{name:"literal",value:"'onClose'"},{name:"literal",value:"'children'"}]}],raw:"Omit<TModalProps, 'isOpen' | 'onClose' | 'children'>"},description:""}}};export{u as A};
