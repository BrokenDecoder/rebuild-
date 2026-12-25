// module 30030 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(30030, __out);
  let e = ctx;
{"use strict";var t=e.i(271645),r=e.i(843476),n=Object.defineProperty,l=(e,t)=>n(e,"name",{value:t,configurable:!0});function o(e,n=[]){let a=[];function s(n,o){let i=t.createContext(o);i.displayName=n+"Context";let s=a.length;a=[...a,o];let c=l(n=>{let{scope:l,children:o,...a}=n,c=l?.[e]?.[s]||i,u=t.useMemo(()=>a,Object.values(a));return(0,r.jsx)(c.Provider,{value:u,children:o})},"Provider");function u(r,l,a={}){let{optional:c=!1}=a,f=l?.[e]?.[s]||i,d=t.useContext(f);if(d)return d;if(void 0!==o)return o;if(!c)throw Error(`\`${r}\` must be used within \`${n}\``)}return c.displayName=n+"Provider",l(u,"useContext"),[c,u]}l(s,"createContext");let c=l(()=>{let r=a.map(e=>t.createContext(e));return l(function(n){let l=n?.[e]||r;return t.useMemo(()=>({[`__scope${e}`]:{...n,[e]:l}}),[n,l])},"useScope")},"createScope");return c.scopeName=e,[s,i(c,...n)]}function i(...e){let r=e[0];if(1===e.length)return r;let n=l(()=>{let n=e.map(e=>({useScope:e(),scopeName:e.scopeName}));return l(function(e){let l=n.reduce((t,{useScope:r,scopeName:n})=>{let l=r(e)[`__scope${n}`];return{...t,...l}},{});return t.useMemo(()=>({[`__scope${r.scopeName}`]:l}),[l])},"useComposedScopes")},"createScope");return n.scopeName=r.scopeName,n}l(function(e,n){let o=t.createContext(n);o.displayName=e+"Context";let i=l(e=>{let{children:n,...l}=e,i=t.useMemo(()=>l,Object.values(l));return(0,r.jsx)(o.Provider,{value:i,children:n})},"Provider");function a(r,l={}){let{optional:i=!1}=l,s=t.useContext(o);if(s)return s;if(void 0!==n)return n;if(!i)throw Error(`\`${r}\` must be used within \`${e}\``)}return i.displayName=e+"Provider",l(a,"useContext"),[i,a]},"createContext"),l(o,"createContextScope"),l(i,"composeContextScopes"),e.s(["f",0,o])}
};

registerFactory(30030, (__out) => __factory(__out));
