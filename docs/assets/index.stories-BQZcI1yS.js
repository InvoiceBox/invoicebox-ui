import{j as M}from"./jsx-runtime-Cf8x2fCZ.js";import{g as Fe,r as P}from"./index-BioFo8Zg.js";import{r as Ue}from"./index-yBjzXJbu.js";import{r as Oe}from"./warning-C20GYw-A.js";import{b as Pe}from"./styled-components.browser.esm-Bej0aRk6.js";import{u as je}from"./index-BYldf_Bj.js";import{I as He,M as De}from"./index-DNzha7dt.js";import{P as $e}from"./index-nRroRP29.js";import{C as Ke}from"./index--rVRowMV.js";import{u as We}from"./index-C8ri01RD.js";import{u as Ze,M as _e}from"./useInputStyles-OWZiQS2t.js";import{g as Ge}from"./getLabelText-Cr0zvsX0.js";import"./index-CbE3Tmn1.js";import"./index-53DfKgwZ.js";import"./reducedMotion-d68R7A6t.js";import"./useComponentPalette-Cjn5AXdO.js";import"./constants-Cg2zIfhO.js";import"./alias-CFCl6DXc.js";import"./styles-CD2TDyID.js";import"./index-BCEpCmWs.js";import"./index-Btr2PhUJ.js";import"./index-4uQqJD5T.js";import"./index-BFHkyj9O.js";import"./index-B2ckbkXy.js";import"./index-CUK5LFQk.js";import"./index-CayQDTeW.js";import"./index-BvqUXtcb.js";import"./index-EC0S4NWy.js";import"./index-CI1tVUZJ.js";import"./index-iKZoCY4-.js";import"./index-wiFsOVp_.js";import"./index-BtfAM6qY.js";import"./index-BAyW_Nvl.js";import"./index-D54kEWcR.js";import"./index-CVq6jWT5.js";import"./index-DeaB-Zai.js";import"./index-BsOkGjeb.js";import"./index-djs4UetP.js";import"./index-CidXa_Yx.js";import"./index-Dwsw7pAJ.js";import"./index-CsGSXzZk.js";import"./index-PNOl-EF1.js";import"./index-rlYQk72o.js";import"./index-7LB0SVL1.js";import"./index-BfLg7cvP.js";import"./index-DiPFecWv.js";import"./index-Bsvrtk2p.js";import"./index-DwmWT_at.js";import"./index--57qILNB.js";import"./index-CeaqXQde.js";import"./index-CrZ1ZVml.js";import"./index-C1XDYX3E.js";import"./index-CiFCyd49.js";import"./index-laXg9kQ2.js";import"./index-DVZecQqy.js";import"./index-zjtp_6al.js";import"./index-BtV6EOS-.js";import"./index-B6ujFmsw.js";import"./index-POm48AoB.js";var Xe={exports:{}},ke={exports:{}},Ce,Te;function ze(){if(Te)return Ce;Te=1;var m=function(r,o,p,x,I,F,$,N){if(!r){var B;if(o===void 0)B=new Error("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");else{var U=[p,x,I,F,$,N],O=0;B=new Error(o.replace(/%s/g,function(){return U[O++]})),B.name="Invariant Violation"}throw B.framesToPop=1,B}};return Ce=m,Ce}var xe;function Ye(){if(xe)return ke.exports;xe=1;var m=Ue(),r=ze();function o(){return o=Object.assign?Object.assign.bind():function(l){for(var t=1;t<arguments.length;t++){var e=arguments[t];for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(l[n]=e[n])}return l},o.apply(this,arguments)}function p(l){return requestAnimationFrame(l)}function x(l){cancelAnimationFrame(l)}function I(l){var t=l.ownerDocument;return t.hasFocus()&&t.activeElement===l}function F(l){return l==null?void 0:l.ownerDocument}function $(l){var t=(function(e){var n;return(n=F(e))==null?void 0:n.defaultView})(l);return!!t&&l instanceof t.HTMLElement}function N(l){return m.useCallback((function(){var t=l.current,e=typeof window<"u"&&$(t);if(!t||!e)return null;if(t.nodeName!=="INPUT"&&(t=t.querySelector("input")),!t)throw new Error("react-input-mask: inputComponent doesn't contain input node");return t}),[l])}function B(l,t){var e,n,a,u,d=m.useRef({start:null,end:null}),c=N(l),v=m.useCallback((function(){return(function(S){var g=S.selectionStart,V=S.selectionEnd;return{start:g,end:V,length:V-g}})(c())}),[c]),C=m.useCallback((function(){return d.current}),[]),i=m.useCallback((function(S){var g=c();g&&I(g)&&((function(V,L,E){E===void 0&&(E=L),V.setSelectionRange(L,E)})(g,S.start,S.end),d.current=v())}),[c,v]),s=m.useCallback((function(){d.current=v()}),[v]),f=(e=s,n=m.useRef(null),a=m.useCallback((function(){n.current===null&&(function S(){e(),n.current=p(S)})()}),[e]),u=m.useCallback((function(){x(n.current),n.current=null}),[]),m.useEffect((function(){n.current&&(u(),a())}),[a,u]),m.useEffect(x,[]),[a,u]),y=f[0],A=f[1];return m.useLayoutEffect((function(){if(t){var S=c();return S.addEventListener("focus",y),S.addEventListener("blur",A),I(S)&&y(),function(){S.removeEventListener("focus",y),S.removeEventListener("blur",A),A()}}})),{getSelection:v,getLastSelection:C,setSelection:i}}function U(l,t){var e=m.useRef(),n=B(e,t),a=n.getSelection,u=n.getLastSelection,d=n.setSelection,c=(function(s,f){var y=N(s),A=m.useRef(f);return{getValue:m.useCallback((function(){return y().value}),[y]),getLastValue:m.useCallback((function(){return A.current}),[]),setValue:m.useCallback((function(S){A.current=S;var g=y();g&&(g.value=S)}),[y])}})(e,l),v=c.getValue,C=c.getLastValue,i=c.setValue;return{inputRef:e,getInputState:function(){return{value:v(),selection:a()}},getLastInputState:function(){return{value:C(),selection:u()}},setInputState:function(s){var f=s.value,y=s.selection;i(f),d(y)}}}Oe();var O=["disabled","onBlur","onChange","onFocus","onMouseDown","readOnly","value"],Z={9:/[0-9]/,a:/[A-Za-z]/,"*":/[A-Za-z0-9]/},ae=function(l){var t=this;this.isCharacterAllowedAtPosition=function(e,n){var a=t.maskOptions.maskPlaceholder;return!!t.isCharacterFillingPosition(e,n)||!!a&&a[n]===e},this.isCharacterFillingPosition=function(e,n){var a=t.maskOptions.mask;if(!e||n>=a.length)return!1;if(!t.isPositionEditable(n))return a[n]===e;var u=a[n];return new RegExp(u).test(e)},this.isPositionEditable=function(e){var n=t.maskOptions,a=n.mask,u=n.permanents;return e<a.length&&u.indexOf(e)===-1},this.isValueEmpty=function(e){return e.split("").every((function(n,a){return!t.isPositionEditable(a)||!t.isCharacterFillingPosition(n,a)}))},this.isValueFilled=function(e){return t.getFilledLength(e)===t.maskOptions.lastEditablePosition+1},this.getDefaultSelectionForValue=function(e){var n=t.getFilledLength(e),a=t.getRightEditablePosition(n);return{start:a,end:a}},this.getFilledLength=function(e){return(function(n,a){for(var u=n.length-1;u>=0;u--)if(a(n[u],u))return u;return-1})(e.split(""),(function(n,a){return t.isPositionEditable(a)&&t.isCharacterFillingPosition(n,a)}))+1},this.getStringFillingLengthAtPosition=function(e,n){return e.split("").reduce((function(a,u){return t.insertCharacterAtPosition(a,u,a.length)}),(function(a,u){u===void 0&&(u=1);for(var d="",c=0;c<u;c++)d+=a;return d})(" ",n)).length-n},this.getLeftEditablePosition=function(e){for(var n=e;n>=0;n--)if(t.isPositionEditable(n))return n;return null},this.getRightEditablePosition=function(e){for(var n=t.maskOptions.mask,a=e;a<n.length;a++)if(t.isPositionEditable(a))return a;return null},this.formatValue=function(e){var n=t.maskOptions,a=n.maskPlaceholder,u=n.mask;if(!a){for(e=t.insertStringAtPosition("",e,0);e.length<u.length&&!t.isPositionEditable(e.length);)e+=u[e.length];return e}return t.insertStringAtPosition(a,e,0)},this.clearRange=function(e,n,a){if(!a)return e;var u=n+a,d=t.maskOptions,c=d.maskPlaceholder,v=d.mask,C=e.split("").map((function(i,s){var f=t.isPositionEditable(s);return!c&&s>=u&&!f?"":s<n||s>=u?i:f?c?c[s]:"":v[s]})).join("");return t.formatValue(C)},this.insertCharacterAtPosition=function(e,n,a){var u=t.maskOptions,d=u.mask,c=u.maskPlaceholder;if(a>=d.length)return e;var v=t.isCharacterAllowedAtPosition(n,a),C=t.isPositionEditable(a),i=t.getRightEditablePosition(a),s=c&&i?n===c[i]:null,f=e.slice(0,a);return!v&&C||(e=f+(v?n:d[a])),v||C||s||(e=t.insertCharacterAtPosition(e,n,a+1)),e},this.insertStringAtPosition=function(e,n,a){var u=t.maskOptions,d=u.mask,c=u.maskPlaceholder;if(!n||a>=d.length)return e;var v=n.split(""),C=t.isValueFilled(e)||!!c,i=e.slice(a);return e=v.reduce((function(s,f){return t.insertCharacterAtPosition(s,f,s.length)}),e.slice(0,a)),C?e+=i.slice(e.length-a):t.isValueFilled(e)?e+=d.slice(e.length).join(""):e=i.split("").filter((function(s,f){return t.isPositionEditable(a+f)})).reduce((function(s,f){var y=t.getRightEditablePosition(s.length);return y===null?s:(t.isPositionEditable(s.length)||(s+=d.slice(s.length,y).join("")),t.insertCharacterAtPosition(s,f,s.length))}),e),e},this.processChange=function(e,n){var a=t.maskOptions,u=a.mask,d=a.prefix,c=a.lastEditablePosition,v=e.value,C=e.selection,i=n.value,s=n.selection,f=v,y="",A=0,S=0,g=Math.min(s.start,C.start);return C.end>s.start?(y=f.slice(s.start,C.end),S=(A=t.getStringFillingLengthAtPosition(y,g))?s.length:0):f.length<i.length&&(S=i.length-f.length),f=i,S&&(S===1&&!s.length&&(g=s.start===C.start?t.getRightEditablePosition(C.start):t.getLeftEditablePosition(C.start)),f=t.clearRange(f,g,S)),f=t.insertStringAtPosition(f,y,g),(g+=A)>=u.length?g=u.length:g<d.length&&!A?g=d.length:g>=d.length&&g<c&&A&&(g=t.getRightEditablePosition(g)),{value:f=t.formatValue(f),enteredString:y,selection:{start:g,end:g}}},this.maskOptions=(function(e){var n=e.mask,a=e.maskPlaceholder,u=[];if(!n)return{maskPlaceholder:null,mask:null,prefix:null,lastEditablePosition:null,permanents:[]};if(typeof n=="string"){var d=!1,c="";n.split("").forEach((function(i){d||i!=="\\"?(!d&&Z[i]||u.push(c.length),c+=i,d=!1):d=!0})),n=c.split("").map((function(i,s){return u.indexOf(s)===-1?Z[i]:i}))}else n.forEach((function(i,s){typeof i=="string"&&u.push(s)}));a&&(a=a.length===1?n.map((function(i,s){return u.indexOf(s)!==-1?i:a})):a.split(""),u.forEach((function(i){a[i]=n[i]})),a=a.join(""));for(var v=u.filter((function(i,s){return i===s})).map((function(i){return n[i]})).join(""),C=n.length-1;u.indexOf(C)!==-1;)C--;return{maskPlaceholder:a,prefix:v,mask:n,lastEditablePosition:C,permanents:u}})(l)},Q=["alwaysShowMask","children","mask","maskPlaceholder","beforeMaskedStateChange"],z=m.forwardRef((function(l,t){var e=l.alwaysShowMask,n=l.children,a=l.mask,u=l.maskPlaceholder,d=l.beforeMaskedStateChange,c=(function(h,X){if(h==null)return{};var b,T,R={},K=Object.keys(h);for(T=0;T<K.length;T++)b=K[T],X.indexOf(b)>=0||(R[b]=h[b]);return R})(l,Q);(function(h){var X=h.mask,b=h.maskPlaceholder;X&&b&&b.length!==1&&b.length!==X.length&&r(!1)})(l);var v,C,i=new ae({mask:a,maskPlaceholder:u}),s=!!a,f=!c.disabled&&!c.readOnly,y=l.value!==null&&l.value!==void 0,A=(v=s,C=m.useRef(),m.useEffect((function(){C.current=v})),C.current),S=(function(h){return""+h})((y?l.value:l.defaultValue)||""),g=U(S,s),V=g.inputRef,L=g.getInputState,E=g.setInputState,j=g.getLastInputState,_=N(V);if(s&&y){var G=_(),w=G&&I(G)||e||l.value?i.formatValue(l.value):l.value;d&&(w=d({nextState:{value:w,selection:{start:null,end:null}}}).value),E(o({},j(),{value:w}))}var ee=j(),H=ee.selection,re=ee.value;m.useLayoutEffect((function(){if(s){var h=_();if(h){var X=I(h),b=H,T=L(),R=o({},T);if(!y){var K=T.value,W=i.formatValue(K),Y=i.isValueEmpty(W);!Y||X||e?R.value=W:Y&&!X&&(R.value="")}X&&!A?R.selection=i.getDefaultSelectionForValue(R.value):y&&X&&b&&b.start!==null&&b.end!==null&&(R.selection=b),d&&(R=d({currentState:T,nextState:R})),E(R)}}}));var le=function(h){V.current=h,(function(X){return typeof X=="function"})(t)?t(h):t!==null&&typeof t=="object"&&(t.current=h)},ie=o({},c,{onFocus:function(h){V.current=h.target;var X=L().value;if(s&&!i.isValueFilled(X)){var b=i.formatValue(X),T=i.getDefaultSelectionForValue(b),R={value:b,selection:T};d&&(b=(R=d({currentState:L(),nextState:R})).value,T=R.selection),E(R),b!==X&&l.onChange&&l.onChange(h),p((function(){E(j())}))}l.onFocus&&l.onFocus(h)},onBlur:function(h){var X=L().value,b=j().value;if(s&&!e&&i.isValueEmpty(b)){var T="",R={value:T,selection:{start:null,end:null}};d&&(T=(R=d({currentState:L(),nextState:R})).value),E(R),T!==X&&l.onChange&&l.onChange(h)}l.onBlur&&l.onBlur(h)},onChange:s&&f?function(h){var X=L(),b=j(),T=i.processChange(X,b);d&&(T=d({currentState:X,previousState:b,nextState:T})),E(T),l.onChange&&l.onChange(h)}:l.onChange,onMouseDown:s&&f?function(h){var X=_();if(X){var b=L().value,T=F(X);if(!I(X)&&!i.isValueFilled(b)){var R=h.clientX,K=h.clientY,W=new Date().getTime();T.addEventListener("mouseup",(function Y(se){if(T.removeEventListener("mouseup",Y),I(X)){var ve=Math.abs(se.clientX-R),be=Math.abs(se.clientY-K),oe=Math.max(ve,be),ue=new Date().getTime()-W;if(oe<=10&&ue<=200||oe<=5&&ue<=300){var ce=j(),de=o({},ce,{selection:i.getDefaultSelectionForValue(ce.value)});E(de)}}}))}l.onMouseDown&&l.onMouseDown(h)}}:l.onMouseDown,value:s&&y?re:l.value});if(n){(function(h,X){O.filter((function(b){return X.props[b]!=null&&X.props[b]!==h[b]})).length&&r(!1)})(l,n);var ne=m.Children.only(n);return m.cloneElement(ne,o({},ie,{ref:le}))}return m.createElement("input",o({ref:le},ie))}));return z.displayName="InputMask",z.defaultProps={alwaysShowMask:!1,maskPlaceholder:"_"},ke.exports=z,ke.exports}var Ee;function Je(){return Ee||(Ee=1,Xe.exports=Ye()),Xe.exports}var Qe=Je();const en=Fe(Qe),nn=Pe.div`
    padding-left: 16px;
    width: 100%;
`,tn=Pe.div`
    position: relative;
`,an=Pe.div`
    position: absolute;
    height: 100%;
    width: 100%;
    pointer-events: none;
    display: flex;
    align-items: center;
`,me="RUS",rn="UNKNOWN",ln="9",sn=m=>({BLR:{placeholder:"+375 XX XXX-XX-XX",mask:"+999 99 999-99-99",startSubsequence:"375",regexp:/^(\+?375)?(24|25|29|33|44)\d{7}$/,flag:"BLR"},AZE:{placeholder:"+994 (XX) XXX-XXXX",mask:"+999 (99) 999-9999",startSubsequence:"994",regexp:/^\+?994\d{9}$/,flag:"AZE"},ARM:{placeholder:"+374 (XX) XXX-XXX",mask:"+999 (99) 999-999",startSubsequence:"374",regexp:/\+?374\d{8}/,flag:"ARM"},KAZ:{placeholder:"+7 (XXX) XXX-XX-XX",mask:"+9 (999) 999-99-99",startSubsequence:"77",regexp:/^77\d{9}$/,flag:"KAZ"},RUS:{placeholder:"+7 (XXX) XXX-XX-XX",mask:"+9 (999) 999-99-99",startSubsequence:"7",regexp:m?/^7\d{10}$/:/^\+?7(9\d{9})$/,flag:"RUS"},KGZ:{placeholder:"+996 XXX-XX-XX-XX",mask:"+999 999-99-99-99",startSubsequence:"996",regexp:/\+?996\d{9}/,flag:"KGZ"},TJK:{placeholder:"+992-XX-XXX-XXXX",mask:"+999-99-999-9999",startSubsequence:"992",regexp:/^\+?992\d{9}$/,flag:"TJK"},UZB:{placeholder:"+998 XX XXXXXXX",mask:"+999 99 9999999",startSubsequence:"998",regexp:/\+?998\d{9}/,flag:"UZB"},CHN:{placeholder:"+86 XXX XXXX XXXX",mask:"+99 999 9999 9999",startSubsequence:"86",regexp:/^\+?861[3-9]\d{9}$/,flag:"CHN"},ESP:{placeholder:"+34 XXX XXX XXX",mask:"+99 999 999 999",startSubsequence:"34",regexp:/^\+?34\d{9}$/,flag:"ESP"},GBR:{placeholder:"+44 XXXX XXXXXX",mask:"+99 9999 999999",startSubsequence:"44",regexp:/^\+?44\d{10}$/,flag:"ENG"},ARE:{placeholder:"+971 XX XXX XXXX",mask:"+999 99 999 9999",startSubsequence:"971",regexp:/^\+?971\d{8,9}$/,flag:"ARE"},FRA:{placeholder:"+33 X XX XX XX XX",mask:"+99 9 99 99 99 99",startSubsequence:"33",regexp:/^\+?33\d{9}$/,flag:"FRA"},SRB:{placeholder:"+381 XX XXX XXXX",mask:"+999 99 999 9999",startSubsequence:"381",regexp:/^\+?381\d{8,9}$/,flag:"SRB"},IND:{placeholder:"+91 XXXXX XXXXX",mask:"+99 99999 99999",startSubsequence:"91",regexp:/^\+?91\d{10}$/,flag:"IND"},TUR:{placeholder:"+90 XXX XXX XX XX",mask:"+99 999 999 99 99",startSubsequence:"90",regexp:/^\+?90\d{10}$/,flag:"TUR"},SVN:{placeholder:"+386 XX XXX XXX",mask:"+999 99 999 999",startSubsequence:"386",regexp:/^\+?386\d{8}$/,flag:"SVN"},SVK:{placeholder:"+421 XXX XXX XXX",mask:"+999 999 999 999",startSubsequence:"421",regexp:/^\+?421\d{9}$/,flag:"SVK"},ECU:{placeholder:"+593 XX XXX XXXX",mask:"+999 99 999 9999",startSubsequence:"593",regexp:/^\+?593\d{8,9}$/,flag:"ECU"},DEU:{placeholder:"+49 XXX XXXXXXXX",mask:"+99 999 99999999",startSubsequence:"49",regexp:/^\+?49\d{10,11}$/,flag:"DEU"},AUS:{placeholder:"+61 XXX XXX XXX",mask:"+99 999 999 999",startSubsequence:"61",regexp:/^\+?61\d{9}$/,flag:"AUS"},SAU:{placeholder:"+966 XX XXX XXXX",mask:"+999 99 999 9999",startSubsequence:"966",regexp:/^\+?966\d{9}$/,flag:"SAU"},USA:{placeholder:"+1 (XXX) XXX-XXXX",mask:"+9 (999) 999-9999",startSubsequence:"1",regexp:/^\+?1[2-9]\d{2}[2-9]\d{6}$/,flag:"USA"},CAN:{placeholder:"+1 (XXX) XXX-XXXX",mask:"+9 (999) 999-9999",startSubsequence:"1",regexp:/^\+?1[2-9]\d{2}[2-9]\d{6}$/,flag:"CAN"},UNKNOWN:{placeholder:"",mask:"+999999999999999999",startSubsequence:"",regexp:/^\d{7,}$/,flag:"UNKNOWN"}});class on{constructor(r){this.isSupportCityRusPhoneNumber=r,this.allCountriesPhoneRules=sn(r)}getRusCountry(){return this.allCountriesPhoneRules.RUS}getCaretPositionByRusValue(r){const o=this.getRusCountry().mask.split("");let p=0,x=0;return o.forEach((I,F)=>{I===ln&&(p+=1,p===r.length&&(x=F+1))}),x}getIsValidPhoneInputByCountry(r,o){return!!r.match(o.regexp)}getSupportedCountriesByCountryNames(r){return r==null?void 0:r.filter(o=>this.allCountriesPhoneRules[o])}getCountriesSelectOptions(r){const o=r==null?void 0:r.filter(p=>this.allCountriesPhoneRules[p.value]);return o==null?void 0:o.map(p=>{const x=this.allCountriesPhoneRules[p.value];return{...p,description:x.startSubsequence?`+${x.startSubsequence}`:"",flag:x.flag}})}getIsHaveCountriesSelectOptions(r){return!!(r!=null&&r.length)}getCountriesPhoneRulesBySelectOptions(r){return this.getIsHaveCountriesSelectOptions(r)?Object.fromEntries(Object.entries(this.allCountriesPhoneRules).filter(o=>r==null?void 0:r.find(p=>p.value===o[0]))):{RUS:this.getRusCountry()}}getCountriesPhoneRulesByCountryNames(r){return this.getIsHaveCountriesSelectOptions(r)?Object.fromEntries(Object.entries(this.allCountriesPhoneRules).filter(o=>r==null?void 0:r.find(p=>p===o[0]))):{RUS:this.getRusCountry()}}getIsHaveStartSequenceInString(r,o){return r.startsWith(o)}formatRusPhoneToUnifiedView(r,o){let p=r;return r[0]==="8"&&(p=`7${r.slice(1)}`,o&&o(this.getCaretPositionByRusValue(p))),r.length===10&&r[0]!=="7"&&(r[0]!=="8"||this.isSupportCityRusPhoneNumber&&r[0]==="8")&&(p=`7${r}`,o&&o(this.getCaretPositionByRusValue(p))),r[0]==="9"&&(p=`79${r.slice(1)}`,o&&o(this.getCaretPositionByRusValue(p))),p}getOnlyNumbersFromString(r){var o;return((o=r.match(/\d/g))==null?void 0:o.join(""))||""}moveCaretByValue(r){return o=>{setTimeout(()=>{"setSelectionRange"in r.target&&r.target.setSelectionRange(o,o)},0)}}getIsNeedChangeCountry(r,o,p){return p&&o.startSubsequence!==p[1].startSubsequence&&r&&(p[0]===rn?!this.getIsHaveStartSequenceInString(r,o.startSubsequence):!0)}}const un=(m,r,o,p,x,I,F,$)=>{const N=P.useRef(!0);P.useEffect(()=>{const B=N.current;if(N.current=!1,!B&&r===x.current)return;if(x.current=r,!r){B||$();return}const U=m.getOnlyNumbersFromString(r),O=Object.entries(o).find(Q=>m.getIsHaveStartSequenceInString(U,Q[1].startSubsequence)),Z=(O==null?void 0:O[0])??p;m.getIsValidPhoneInputByCountry(U,o[Z])?I(U,Z):F(U,Z)},[r])},Se=({onBlur:m,name:r,onFocus:o,countrySelectProps:p,value:x,onChange:I,hasError:F,label:$,disabled:N,id:B,countries:U,onCountryChange:O,pureInputProps:Z,size:ae,autoFocus:Q,isSupportCityRusPhoneNumber:z=!1,isInnerErrorHighlight:l=!0,required:t=!1,useModernStyles:e=!1})=>{var de;const n=P.useRef(),a=We(),u=P.useId(),d=B??u,c=P.useMemo(()=>new on(z),[z]),v=P.useMemo(()=>c.getCountriesSelectOptions(U),[U,c]),C=P.useMemo(()=>c.getIsHaveCountriesSelectOptions(v),[v,c]),i=P.useMemo(()=>c.getCountriesPhoneRulesBySelectOptions(v),[v,c]),s=i[me]?me:((de=v==null?void 0:v[0])==null?void 0:de.value)??me,{inFocus:f,handleFocus:y,handleBlur:A}=je({onFocus:o,onBlur:m}),[S,g]=P.useState(!1),[V,L]=P.useState(!0),[E,j]=P.useState(x),[_,G]=P.useState(s),w=i[_]?_:s;w!==_&&G(w);const ee=P.useRef(x),H=P.useCallback(k=>{ee.current=k,I(k)},[I]),{inputLabel:re,paddingAndVariantOptions:le,isHideModernPlaceholder:ie,fieldSize:ne}=Ze({isHaveValue:!!E,useModernStyles:e,size:ae,label:$,inFocus:f,placeholder:"",required:t}),h=P.useCallback(k=>{G(k),O&&O(k)},[O]),X=P.useCallback((k,q)=>{j(k),H(k),g(!1),G(q)},[H]),b=P.useCallback((k,q)=>{j(k),H(""),g(!0),G(q)},[H]),T=P.useCallback(()=>{j(""),g(!1),L(!0)},[]);un(c,x,i,s,ee,X,b,T);const R=P.useCallback(k=>{const q=i[w],D=Object.entries(i).find(pe=>c.getIsHaveStartSequenceInString(k,pe[1].startSubsequence)),J=c.getIsNeedChangeCountry(k,q,D)&&!!D;return J&&h(D[0]),J?D[1]:q},[w,i,h,c]),K=P.useCallback(k=>{const q=R(k);return c.getIsValidPhoneInputByCountry(k,q)},[R,c]),W=P.useCallback((k,q)=>{const D=c.getOnlyNumbersFromString(k),te=q?c.moveCaretByValue(q):void 0,J=w===me?c.formatRusPhoneToUnifiedView(D,te):D,pe=K(J);g(!pe),H(pe?J:""),j(J)},[w,H,K,c]),Y=P.useCallback(k=>{W(k.target.value,k)},[W]),se=P.useCallback(k=>{A(k),V&&L(!1)},[V,A]),ve=P.useCallback(k=>{h(k);const q=i[k],D=c.getIsValidPhoneInputByCountry(E,q);L(!1),g(!D),H(D?E:""),setTimeout(()=>{var te;(te=n.current)==null||te.focus()},0)},[i,H,h,E,c]),be=P.useCallback(k=>{k.preventDefault();const q=k.clipboardData.getData("Text").trim();W(q,k)},[W]),oe=P.useMemo(()=>F?!0:V?!1:l?S:!1,[F,V,S,l]),ue=P.useMemo(()=>{if(!e)return i[w].placeholder},[w,i,e]),ce=$||i[w].placeholder;return M.jsx(He,{inFocus:f,label:re,disabled:N,required:t,useModernStyles:e,size:ne,left:C&&e?65:void 0,htmlFor:d,children:M.jsxs(tn,{children:[e&&M.jsx(_e,{visible:!ie,paddingLeft:C?75:18,paddingTop:De[ne].$placeholderPaddingTop,size:ne,required:t,children:ce}),!!(v!=null&&v.length)&&M.jsx(an,{children:M.jsx(nn,{children:M.jsx(Ke,{minWidth:a?"100%":"350px",options:v,onChange:ve,value:w,placeholder:(p==null?void 0:p.placeholder)||"",positionVertical:16,positionRight:"0",positionLeft:"-20px",disabled:N,selectedLabel:(p==null?void 0:p.selectedLabel)||"",buttonAriaLabelPrefix:p==null?void 0:p.buttonAriaLabelPrefix})})}),M.jsx(en,{value:E,onFocus:y,onBlur:se,onChange:Y,mask:i[w].mask,maskPlaceholder:null,disabled:N,onPaste:be,placeholder:ue,ref:n,children:M.jsx($e,{id:d,"aria-label":re?void 0:Ge($),hasError:oe,inFocus:f,name:r,paddingLeft:C?75:18,autoComplete:"new-password",inputMode:"numeric",autoFocus:Q,...le,useModernStyles:e,...Z})})]})})};Se.__docgenInfo={description:"",methods:[],displayName:"PhoneInput",props:{label:{required:!0,tsType:{name:"string"},description:""},countrySelectProps:{required:!1,tsType:{name:"Pick",elements:[{name:"intersection",raw:"TFieldProps & TControlProps<string>",elements:[{name:"signature",type:"object",raw:`{
    value: TOption['value'];
    onChange: (value: TOption['value']) => void;
}`,signature:{properties:[{key:"value",value:{name:"string",raw:"TOption['value']",required:!0}},{key:"onChange",value:{name:"signature",type:"function",raw:"(value: TOption['value']) => void",signature:{arguments:[{type:{name:"string",raw:"TOption['value']"},name:"value"}],return:{name:"void"}},required:!0}}]}},{name:"intersection",raw:`Pick<TSearchInputProps, 'placeholder'> &
Pick<TCountryItemProps<T>, 'selectedLabel'> & {
    options: TOption[];
    disabled?: boolean;
    /**
     * Только для скринридеров, на экране не выводится: начало aria-label кнопки выбора страны.
     * Итоговое имя — «<buttonAriaLabelPrefix>: <название выбранной страны>», например
     * «Код страны: Россия». Кнопка показывает только флаг, без имени её не понять (WCAG 4.1.2).
     */
    buttonAriaLabelPrefix?: string;
} & Pick<
    TDropdownProps,
    | 'positionVertical'
    | 'positionLeft'
    | 'positionRight'
    | 'minWidth'
    | 'width'
    | 'isAutoPosition'
    | 'isTopPosition'
>`,elements:[{name:"Pick",elements:[{name:"TProps"},{name:"literal",value:"'placeholder'"}],raw:"Pick<TSearchInputProps, 'placeholder'>"},{name:"Pick",elements:[{name:"TProps"},{name:"literal",value:"'selectedLabel'"}],raw:"Pick<TCountryItemProps<T>, 'selectedLabel'>"},{name:"signature",type:"object",raw:`{
    options: TOption[];
    disabled?: boolean;
    /**
     * Только для скринридеров, на экране не выводится: начало aria-label кнопки выбора страны.
     * Итоговое имя — «<buttonAriaLabelPrefix>: <название выбранной страны>», например
     * «Код страны: Россия». Кнопка показывает только флаг, без имени её не понять (WCAG 4.1.2).
     */
    buttonAriaLabelPrefix?: string;
}`,signature:{properties:[{key:"options",value:{name:"Array",elements:[{name:"signature",type:"object",raw:`{
    value: string;
    label: string;
    description: string;
    flag?: TFlagKey;
    hint?: string;
}`,signature:{properties:[{key:"value",value:{name:"string",required:!0}},{key:"label",value:{name:"string",required:!0}},{key:"description",value:{name:"string",required:!0}},{key:"flag",value:{name:"unknown[number]",raw:"(typeof flagKeys)[number]",required:!1}},{key:"hint",value:{name:"string",required:!1}}]}}],raw:"TOption[]",required:!0}},{key:"disabled",value:{name:"boolean",required:!1}},{key:"buttonAriaLabelPrefix",value:{name:"string",required:!1},description:`Только для скринридеров, на экране не выводится: начало aria-label кнопки выбора страны.
Итоговое имя — «<buttonAriaLabelPrefix>: <название выбранной страны>», например
«Код страны: Россия». Кнопка показывает только флаг, без имени её не понять (WCAG 4.1.2).`}]}},{name:"Pick",elements:[{name:"TProps"},{name:"union",raw:`| 'positionVertical'
| 'positionLeft'
| 'positionRight'
| 'minWidth'
| 'width'
| 'isAutoPosition'
| 'isTopPosition'`,elements:[{name:"literal",value:"'positionVertical'"},{name:"literal",value:"'positionLeft'"},{name:"literal",value:"'positionRight'"},{name:"literal",value:"'minWidth'"},{name:"literal",value:"'width'"},{name:"literal",value:"'isAutoPosition'"},{name:"literal",value:"'isTopPosition'"}]}],raw:`Pick<
    TDropdownProps,
    | 'positionVertical'
    | 'positionLeft'
    | 'positionRight'
    | 'minWidth'
    | 'width'
    | 'isAutoPosition'
    | 'isTopPosition'
>`}]}]},{name:"union",raw:"'selectedLabel' | 'placeholder' | 'buttonAriaLabelPrefix'",elements:[{name:"literal",value:"'selectedLabel'"},{name:"literal",value:"'placeholder'"},{name:"literal",value:"'buttonAriaLabelPrefix'"}]}],raw:"Pick<TCountrySelectProps, 'selectedLabel' | 'placeholder' | 'buttonAriaLabelPrefix'>"},description:""},onCountryChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(countryCode: string) => void",signature:{arguments:[{type:{name:"string"},name:"countryCode"}],return:{name:"void"}}},description:""},countries:{required:!1,tsType:{name:"Array",elements:[{name:"signature",type:"object",raw:"{ label: string; value: TSupportedCountries; hint?: string }",signature:{properties:[{key:"label",value:{name:"string",required:!0}},{key:"value",value:{name:"unknown[number]",raw:"(typeof supportedCountries)[number]",required:!0}},{key:"hint",value:{name:"string",required:!1}}]}}],raw:"Array<{ label: string; value: TSupportedCountries; hint?: string }>"},description:""},pureInputProps:{required:!1,tsType:{name:"Pick",elements:[{name:"intersection",raw:`Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onBlur' | 'onChange' | 'onFocus'> &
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
}`,signature:{properties:[{key:"paddingLeft",value:{name:"number",required:!1}},{key:"paddingRight",value:{name:"number",required:!1}},{key:"paddingTop",value:{name:"number",required:!1}},{key:"paddingBottom",value:{name:"number",required:!1}},{key:"borderRadius",value:{name:"number",required:!1}},{key:"hasError",value:{name:"boolean",required:!1}},{key:"inFocus",value:{name:"boolean",required:!1}},{key:"hasBorder",value:{name:"boolean",required:!1}},{key:"isOnlyNumbers",value:{name:"boolean",required:!1}},{key:"className",value:{name:"never",required:!1}},{key:"element",value:{name:"union",raw:"'input' | 'textarea'",elements:[{name:"literal",value:"'input'"},{name:"literal",value:"'textarea'"}],required:!1}},{key:"renderedValue",value:{name:"ReactReactNode",raw:"React.ReactNode",required:!1}},{key:"useModernStyles",value:{name:"boolean",required:!1}}]}}]},{name:"union",raw:"'paddingTop' | 'paddingBottom' | 'autoFocus'",elements:[{name:"literal",value:"'paddingTop'"},{name:"literal",value:"'paddingBottom'"},{name:"literal",value:"'autoFocus'"}]}],raw:"Pick<TPureInputProps, 'paddingTop' | 'paddingBottom' | 'autoFocus'>"},description:""},size:{required:!1,tsType:{name:"union",raw:"'L' | 'M' | 'XS'",elements:[{name:"literal",value:"'L'"},{name:"literal",value:"'M'"},{name:"literal",value:"'XS'"}]},description:""},isSupportCityRusPhoneNumber:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},isInnerErrorHighlight:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}},required:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},value:{required:!0,tsType:{name:"string"},description:""},onChange:{required:!0,tsType:{name:"signature",type:"function",raw:"(value: string) => void",signature:{arguments:[{type:{name:"string"},name:"value"}],return:{name:"void"}}},description:""},hasError:{required:!1,tsType:{name:"boolean"},description:""},useModernStyles:{defaultValue:{value:"false",computed:!1},required:!1}}};const gt={title:"form/PhoneInput",component:Se,tags:["autodocs"],argTypes:{onBlur:{action:"onBlur"},onFocus:{action:"onFocus"},onCountryChange:{action:"onCountryChange"}}},ye=m=>{const[r,o]=P.useState("37411800000");return M.jsxs("div",{children:[M.jsxs("p",{children:["Значение: ",M.jsx("span",{children:r})]}),M.jsx("div",{style:{width:400},children:M.jsx(Se,{...m,value:r,onChange:o})})]})},Re={disabled:!1,label:"Телефон",size:"L",isSupportCityRusPhoneNumber:!1,useModernStyles:!0},fe={args:{...Re,countries:[{label:"Россия",value:"RUS"},{label:"Армения",value:"ARM"},{label:"Белорусь",value:"BLR"},{label:"Казахстан",value:"KAZ"},{label:"Кыргызстан",value:"KGZ"},{label:"Азербайджан",value:"AZE"},{label:"Такджикистан",value:"TJK"},{label:"Узбекистан",value:"UZB"},{label:"Китай",value:"CHN"},{label:"Испания",value:"ESP"},{label:"Великобритания",value:"GBR"},{label:"ОАЭ",value:"ARE"},{label:"Франция",value:"FRA"},{label:"Сербия",value:"SRB"},{label:"Индия",value:"IND"},{label:"Турция",value:"TUR"},{label:"Словения",value:"SVN"},{label:"Словакия",value:"SVK"},{label:"Эквадор",value:"ECU"},{label:"Германия",value:"DEU"},{label:"Австралия",value:"AUS"},{label:"Саудовская Аравия",value:"SAU"},{label:"США",value:"USA"},{label:"Канада",value:"CAN"}]},render:ye},ge={args:{...Re,countries:[{label:"Россия",value:"RUS"},{label:"Казахстан",value:"KAZ"},{label:"Армения",value:"ARM"},{label:"Белорусь",value:"BLR"},{label:"Другая",value:"UNKNOWN",hint:"Выберите если вашей страны нет в списке"}]},render:ye},he={args:Re,render:ye};var Ae,Ie,we;fe.parameters={...fe.parameters,docs:{...(Ae=fe.parameters)==null?void 0:Ae.docs,source:{originalSource:`{
  args: {
    ...commonProps,
    countries: [{
      label: 'Россия',
      value: 'RUS'
    }, {
      label: 'Армения',
      value: 'ARM'
    }, {
      label: 'Белорусь',
      value: 'BLR'
    }, {
      label: 'Казахстан',
      value: 'KAZ'
    }, {
      label: 'Кыргызстан',
      value: 'KGZ'
    }, {
      label: 'Азербайджан',
      value: 'AZE'
    }, {
      label: 'Такджикистан',
      value: 'TJK'
    }, {
      label: 'Узбекистан',
      value: 'UZB'
    }, {
      label: 'Китай',
      value: 'CHN'
    }, {
      label: 'Испания',
      value: 'ESP'
    }, {
      label: 'Великобритания',
      value: 'GBR'
    }, {
      label: 'ОАЭ',
      value: 'ARE'
    }, {
      label: 'Франция',
      value: 'FRA'
    }, {
      label: 'Сербия',
      value: 'SRB'
    }, {
      label: 'Индия',
      value: 'IND'
    }, {
      label: 'Турция',
      value: 'TUR'
    }, {
      label: 'Словения',
      value: 'SVN'
    }, {
      label: 'Словакия',
      value: 'SVK'
    }, {
      label: 'Эквадор',
      value: 'ECU'
    }, {
      label: 'Германия',
      value: 'DEU'
    }, {
      label: 'Австралия',
      value: 'AUS'
    }, {
      label: 'Саудовская Аравия',
      value: 'SAU'
    }, {
      label: 'США',
      value: 'USA'
    }, {
      label: 'Канада',
      value: 'CAN'
    }]
  },
  render: Component
}`,...(we=(Ie=fe.parameters)==null?void 0:Ie.docs)==null?void 0:we.source}}};var qe,Le,Ve;ge.parameters={...ge.parameters,docs:{...(qe=ge.parameters)==null?void 0:qe.docs,source:{originalSource:`{
  args: {
    ...commonProps,
    countries: [{
      label: 'Россия',
      value: 'RUS'
    }, {
      label: 'Казахстан',
      value: 'KAZ'
    }, {
      label: 'Армения',
      value: 'ARM'
    }, {
      label: 'Белорусь',
      value: 'BLR'
    }, {
      label: 'Другая',
      value: 'UNKNOWN',
      hint: 'Выберите если вашей страны нет в списке'
    }]
  },
  render: Component
}`,...(Ve=(Le=ge.parameters)==null?void 0:Le.docs)==null?void 0:Ve.source}}};var Me,Ne,Be;he.parameters={...he.parameters,docs:{...(Me=he.parameters)==null?void 0:Me.docs,source:{originalSource:`{
  args: commonProps,
  render: Component
}`,...(Be=(Ne=he.parameters)==null?void 0:Ne.docs)==null?void 0:Be.source}}};const ht=["MultiCountry","MultiCountryWithUnknown","DefaultRusCountry"];export{he as DefaultRusCountry,fe as MultiCountry,ge as MultiCountryWithUnknown,ht as __namedExportsOrder,gt as default};
