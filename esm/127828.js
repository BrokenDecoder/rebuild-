// module 127828 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(127828, __out);
  let e = ctx, r = { exports: __out, id: 127828 }, t = __out;
{"use strict";Object.defineProperty(t,"__esModule",{value:!0});var n={createHeadKey:function(){return i},createSegmentKey:function(){return a.createRouterCacheKey}};for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:n[o]});let a=e.r(270725);function i(e){let r=[e.value],t=e.parent;for(;null!==t;){let e=t.value;"string"==typeof e&&r.push(e),t=t.parent}return JSON.stringify(r)}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),r.exports=t.default)}
  if (r && r.exports !== undefined && r.exports !== __out) {
    __out.__moduleExport = r.exports;
  }
};

registerFactory(127828, (__out) => __factory(__out));
