// module 396517 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(396517, __out);
  let e = ctx, t = { exports: __out, id: 396517 }, n = __out;
{"use strict";e.i(247167),Object.defineProperty(n,"__esModule",{value:!0}),Object.defineProperty(n,"appBootstrap",{enumerable:!0,get:function(){return l}});let r=e.r(922737);function l(e){var t,n;t=self.__next_s,n=()=>{e()},t&&t.length?t.reduce((e,[t,n])=>e.then(()=>new Promise((e,l)=>{let a=document.createElement("script");n&&(0,r.setAttributesFromProps)(a,n),t?(a.src=t,a.onload=()=>e(),a.onerror=l):n&&(a.innerHTML=n.children,setTimeout(e)),document.head.appendChild(a)})),Promise.resolve()).catch(e=>{console.error(e)}).then(()=>{n()}):n()}window.next={version:"16.4.6",appDir:!0},("function"==typeof n.default||"object"==typeof n.default&&null!==n.default)&&void 0===n.default.__esModule&&(Object.defineProperty(n.default,"__esModule",{value:!0}),Object.assign(n.default,n),t.exports=n.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(396517, (__out) => __factory(__out));
