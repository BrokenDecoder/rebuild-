// module 878133 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(878133, __out);
  let e = ctx;
{"use strict";var t=e.i(843476),r=e.i(271645),n=e.i(363178),i=e.i(174080),o=e.i(108164);e.s(["AnimatedThemeToggler",0,function({className:e}){let{resolvedTheme:a,setTheme:l}=(0,n.i)(),[u,s]=(0,r.useState)(!1);(0,r.useEffect)(()=>s(!0),[]);let c=u&&"dark"===a,d=(0,r.useRef)(null),f=(0,r.useRef)(!1),p=(0,r.useRef)(null),m=(0,r.useCallback)(()=>{p.current?.cancel(),p.current=null},[]);(0,r.useEffect)(()=>()=>{m(),delete document.documentElement.dataset.magicuiThemeVt},[m]);let g=(0,r.useCallback)(()=>{var e,t,r,n;let o,a,u=d.current;if(!u||f.current||"active"===document.documentElement.dataset.magicuiThemeVt)return;let s=()=>{document.documentElement.classList.toggle("dark"),l(c?"light":"dark")},g="reduced"===document.documentElement.dataset.motion||window.matchMedia("(prefers-reduced-motion: reduce)").matches;if("function"!=typeof document.startViewTransition||g)return void s();let{top:h,left:y,width:b,height:v}=u.getBoundingClientRect(),w=(e=y+b/2,t=h+v/2,r=window.innerWidth,n=window.innerHeight,o=`${e/r*100}% ${t/n*100}%`,a=Math.hypot(Math.max(e,r-e),Math.max(t,n-t))/(Math.hypot(r,n)/Math.SQRT2)*100,[`circle(0% at ${o})`,`circle(${a}% at ${o})`]),_=document.documentElement;_.dataset.magicuiThemeVt="active";let P=()=>{f.current=!1,delete _.dataset.magicuiThemeVt,m()};f.current=!0;let j=document.startViewTransition(()=>{(0,i.flushSync)(s)});"function"==typeof j?.finished?.finally?j.finished.finally(P).catch(()=>{}):P();let S=j?.ready;S&&"function"==typeof S.then&&S.then(()=>{p.current=_.animate({clipPath:w},{duration:500,easing:"ease-in-out",fill:"forwards",pseudoElement:"::view-transition-new(root)"})}).catch(()=>{})},[c,l,m]);return(0,t.jsxs)("button",{type:"button",ref:d,onClick:g,className:e,"aria-label":"Toggle light and dark",children:[c?(0,t.jsx)(o.bJ,{}):(0,t.jsx)(o.LH,{}),(0,t.jsx)("span",{className:"sr-only",children:"Toggle theme"})]})}])}
};

registerFactory(878133, (__out) => __factory(__out));
