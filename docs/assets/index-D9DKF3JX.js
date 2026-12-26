import{j as n}from"./jsx-runtime-Cf8x2fCZ.js";import{g as p,b as s,_ as o}from"./styled-components.browser.esm-Bej0aRk6.js";import{r as m}from"./reducedMotion-d68R7A6t.js";import{u as c}from"./useComponentPalette-Cjn5AXdO.js";const f=o`
    from {
        background-position: -200px 0;
    }
    to {
        background-position: calc(200px + 100%) 0;
    }
`,g=o`
    to {
        visibility: visible;
    }
`,b=s.div`
    width: ${({$width:e})=>e};
    height: ${({$height:e})=>e};
    border-radius: ${({$borderRadius:e})=>e};
    overflow: hidden;
    position: relative;
    flex-shrink: 0;
    background: ${({$palette:e})=>e.bg};

    /* Задержка показа — не движение: при «Уменьшении движения» она остаётся, иначе плашка не появится */
    ${({$showDelay:e})=>e>0&&p`
            visibility: hidden;
            animation: ${g} 0s linear ${e}ms forwards;
        `}
`,$=s.div`
    position: absolute;
    inset: 0;
    background-image: linear-gradient(
        90deg,
        ${({$palette:e})=>e.bg},
        ${({$palette:e})=>e.flicker},
        ${({$palette:e})=>e.bg}
    );
    background-size: 200px 100%;
    background-repeat: no-repeat;
    animation: ${f} 1.2s ease-in-out infinite;
    ${m}
`,i=e=>typeof e=="number"?`${e}px`:e,k=({width:e="100%",height:t="100%",borderRadius:l=10,circle:r=!1,showDelay:d=0,palette:u})=>{const a=c("skeleton",u);return n.jsx(b,{"aria-hidden":!0,$width:i(r&&e==="100%"?t:e),$height:i(t),$borderRadius:r?"50%":`${l}px`,$showDelay:d,$palette:a,children:n.jsx($,{$palette:a})})};k.__docgenInfo={description:"Плашка скелетона. Сама по себе декорация (`aria-hidden`): факт загрузки объявляет\nодин статус рядом с группой плашек",methods:[],displayName:"Skeleton",props:{width:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"число — пиксели, строка — как есть: `'100%'`, `'72px'`",defaultValue:{value:"'100%'",computed:!1}},height:{required:!1,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"",defaultValue:{value:"'100%'",computed:!1}},borderRadius:{required:!1,tsType:{name:"number"},description:"скругление в пикселях: 4 у строк текста, 10 у полей, 20 у кнопок и карточек",defaultValue:{value:"10",computed:!1}},circle:{required:!1,tsType:{name:"boolean"},description:"круг: аватар, значок строки; ширина берётся из высоты",defaultValue:{value:"false",computed:!1}},showDelay:{required:!1,tsType:{name:"number"},description:`Через сколько миллисекунд плашка становится видимой. Место под ней занято сразу.
В личном кабинете 180: на быстром ответе плашек не видно вовсе`,defaultValue:{value:"0",computed:!1}},palette:{required:!1,tsType:{name:"Partial",elements:[{name:"signature",type:"object",raw:`{
    bg: string;
    flicker: string;
}`,signature:{properties:[{key:"bg",value:{name:"string",required:!0}},{key:"flicker",value:{name:"string",required:!0}}]}}],raw:"Partial<TSkeletonPalette>"},description:""}}};export{k as S};
