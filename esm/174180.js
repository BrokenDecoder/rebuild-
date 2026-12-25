// module 174180 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(174180, __out);
  let e = ctx, t = { exports: __out, id: 174180 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={compareAppPaths:function(){return o},normalizeAppPath:function(){return i},normalizeRscURL:function(){return f},selectAppPageEntry:function(){return s}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(203372),u=e.r(813258);function i(e){return(0,l.ensureLeadingSlash)(e.split("/").reduce((e,t,r,n)=>!t||(0,u.isGroupSegment)(t)||"@"===t[0]||("page"===t||"route"===t)&&r===n.length-1?e:`${e}/${t}`,""))}function o(e,t){let r=e.includes("/@"),n=t.includes("/@");return r&&!n?-1:!r&&n?1:e.localeCompare(t)}function c(e){return i(e).replace(/%5F/g,"_")}function s(e,t,r=c){let n;for(let a of t)r(a)===e&&(void 0===n||0>o(n,a))&&(n=a);if(void 0===n)throw Error(`Invariant: no direct app page entry found for ${e}`);return n}function f(e){return e.replace(/\.rsc($|\?)/,"$1")}}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(174180, (__out) => __factory(__out));
