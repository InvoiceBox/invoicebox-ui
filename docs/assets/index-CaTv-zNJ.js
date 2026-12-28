import{j as e}from"./jsx-runtime-Cf8x2fCZ.js";import{r as v}from"./index-BioFo8Zg.js";import{b as c}from"./styled-components.browser.esm-Bej0aRk6.js";import{I as q}from"./index-DNzha7dt.js";import{P as H}from"./index-nRroRP29.js";import{A}from"./index-CiFCyd49.js";import{R as N}from"./index-CeaqXQde.js";import{u as B}from"./useInputStyles-OWZiQS2t.js";import{g as E}from"./getLabelText-Cr0zvsX0.js";const j=c.div`
    position: absolute;
    right: 14px;
    height: 100%;
    top: 0;
    display: flex;
    align-items: center;
    pointer-events: ${({$pointerEvents:n})=>n};
`,O=c.div`
    position: relative;
`,b=v.forwardRef(({hasError:n,inFocus:r=!1,placeholder:l,onFocus:y,onBlur:f,value:t,renderedValue:i,name:g,label:o,isOpen:h,onReset:u,size:T,onClick:x,required:s,useModernStyles:a=!1,id:R,comboboxProps:k},I)=>{const w=v.useId(),m=R??w,{inputLabel:d,paddingAndVariantOptions:L,modernPlaceholder:M,fieldSize:P}=B({isHaveValue:!!t,useModernStyles:a,size:T,label:o,inFocus:r,placeholder:l,required:s,paddingRight:52}),p=!!t&&!!u;return e.jsx(q,{inFocus:r,label:d,required:s,useModernStyles:a,size:P,htmlFor:m,children:e.jsxs(O,{children:[M,e.jsx(H,{id:m,"aria-label":d?void 0:E(o),ref:I,hasError:n,inFocus:r,name:g,placeholder:a?void 0:l,onFocus:y,onBlur:f,value:t,renderedValue:i,readOnly:!0,paddingRight:52,onClick:x,useModernStyles:a,tabIndex:i?0:void 0,...k,...L}),e.jsx(j,{$pointerEvents:p?"default":"none",children:p?e.jsx(N,{onClick:u}):e.jsx(A,{isOpen:h})})]})})});b.displayName="Input";b.__docgenInfo={description:"",methods:[],displayName:"Input",props:{onReset:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""},renderedValue:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},useModernStyles:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},comboboxProps:{required:!1,tsType:{name:"Pick",elements:[{name:"intersection",raw:`Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onBlur' | 'onChange' | 'onFocus'> &
InputHTMLAttributes<HTMLInputElement> &
Partial<Pick<TInputWithTypographyProps, 'variant'>> & {
    paddingLeft?: number;
    paddingRight?: number;
    paddingTop?: number;
    paddingBottom?: number;
    borderRadius?: number;
    hasError?: boolean;
    inFocus?: boolean;
    hasBorder?: boolean;
    isOnlyNumbers?: boolean;
    className?: never;
    element?: 'input' | 'textarea';
    renderedValue?: React.ReactNode;
    useModernStyles?: boolean;
}`,elements:[{name:"Omit",elements:[{name:"TextareaHTMLAttributes",elements:[{name:"HTMLTextAreaElement"}],raw:"TextareaHTMLAttributes<HTMLTextAreaElement>"},{name:"union",raw:"'onBlur' | 'onChange' | 'onFocus'",elements:[{name:"literal",value:"'onBlur'"},{name:"literal",value:"'onChange'"},{name:"literal",value:"'onFocus'"}]}],raw:"Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onBlur' | 'onChange' | 'onFocus'>"},{name:"InputHTMLAttributes",elements:[{name:"HTMLInputElement"}],raw:"InputHTMLAttributes<HTMLInputElement>"},{name:"Partial",elements:[{name:"Pick",elements:[{name:"intersection",raw:"TGeneralProps & (TInputProps | TTextAreaProps)",elements:[{name:"signature",type:"object",raw:`{
    variant: keyof typeof typography;
}`,signature:{properties:[{key:"variant",value:{name:"union",raw:"keyof typeof typography",elements:[{name:"literal",value:"headline1"},{name:"literal",value:"headline2"},{name:"literal",value:"headline3"},{name:"literal",value:"headline4"},{name:"literal",value:"headline5Desktop"},{name:"literal",value:"headline5"},{name:"literal",value:"headline6"},{name:"literal",value:"headerText"},{name:"literal",value:"buttonL"},{name:"literal",value:"bodyL"},{name:"literal",value:"bodyLUnderlined"},{name:"literal",value:"buttonM"},{name:"literal",value:"bodyMRegular"},{name:"literal",value:"bodyMBold"},{name:"literal",value:"bodyMUnderlined"},{name:"literal",value:"captionRegular"},{name:"literal",value:"labelsHintsRegular"},{name:"literal",value:"labelsHintsBold"},{name:"literal",value:"captionSRegular"},{name:"literal",value:"captionUnderlined"},{name:"literal",value:"smallMedium"},{name:"literal",value:"labelsAndHints"}],required:!0}}]}},{name:"unknown"}]},{name:"literal",value:"'variant'"}],raw:"Pick<TInputWithTypographyProps, 'variant'>"}],raw:"Partial<Pick<TInputWithTypographyProps, 'variant'>>"},{name:"signature",type:"object",raw:`{
    paddingLeft?: number;
    paddingRight?: number;
    paddingTop?: number;
    paddingBottom?: number;
    borderRadius?: number;
    hasError?: boolean;
    inFocus?: boolean;
    hasBorder?: boolean;
    isOnlyNumbers?: boolean;
    className?: never;
    element?: 'input' | 'textarea';
    renderedValue?: React.ReactNode;
    useModernStyles?: boolean;
}`,signature:{properties:[{key:"paddingLeft",value:{name:"number",required:!1}},{key:"paddingRight",value:{name:"number",required:!1}},{key:"paddingTop",value:{name:"number",required:!1}},{key:"paddingBottom",value:{name:"number",required:!1}},{key:"borderRadius",value:{name:"number",required:!1}},{key:"hasError",value:{name:"boolean",required:!1}},{key:"inFocus",value:{name:"boolean",required:!1}},{key:"hasBorder",value:{name:"boolean",required:!1}},{key:"isOnlyNumbers",value:{name:"boolean",required:!1}},{key:"className",value:{name:"never",required:!1}},{key:"element",value:{name:"union",raw:"'input' | 'textarea'",elements:[{name:"literal",value:"'input'"},{name:"literal",value:"'textarea'"}],required:!1}},{key:"renderedValue",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"useModernStyles",value:{name:"boolean",required:!1}}]}}]},{name:"union",raw:`| 'role'
| 'aria-expanded'
| 'aria-haspopup'
| 'aria-controls'
| 'aria-activedescendant'
| 'onKeyDown'`,elements:[{name:"literal",value:"'role'"},{name:"literal",value:"'aria-expanded'"},{name:"literal",value:"'aria-haspopup'"},{name:"literal",value:"'aria-controls'"},{name:"literal",value:"'aria-activedescendant'"},{name:"literal",value:"'onKeyDown'"}]}],raw:`Pick<
    TPureInputProps,
    | 'role'
    | 'aria-expanded'
    | 'aria-haspopup'
    | 'aria-controls'
    | 'aria-activedescendant'
    | 'onKeyDown'
>`},description:""},inFocus:{defaultValue:{value:"false",computed:!1},required:!1}}};export{b as I};
