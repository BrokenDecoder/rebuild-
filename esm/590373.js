// module 590373 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(590373, __out);
  let e = ctx, r = { exports: __out, id: 590373 }, t = __out;
{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"useUntrackedPathname",{enumerable:!0,get:function(){return i}});let n=e.r(271645),o=e.r(261994),a=e.r(901425);function i(){return!function(){if("u"<typeof window){let e=a.workUnitAsyncStorage.getStore();if(!e)return!1;switch(e.type){case"prerender":case"prerender-client":case"validation-client":let r=e.fallbackRouteParams;return!!r&&r.size>0}}return!1}()?(0,n.useContext)(o.PathnameContext):null}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),r.exports=t.default)}
  if (r && r.exports !== undefined && r.exports !== __out) {
    __out.__moduleExport = r.exports;
  }
};

registerFactory(590373, (__out) => __factory(__out));
