// module 76138 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(76138, __out);
  let e = ctx, t = { exports: __out, id: 76138 }, r = __out;
{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0});var n={initializeRouterTransitionModules:function(){return u},startRouterTransition:function(){return i}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});e.r(813258),e.r(734727);let l=[];function u(e){l=e.filter(e=>null!=e)}function i(e,t,r,n){for(let r of l)try{let n;n=r,n.onRouterTransitionStart?.(e,t,null)}catch(e){console.error("An instrumentation-client router transition hook failed",e)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(76138, (__out) => __factory(__out));
