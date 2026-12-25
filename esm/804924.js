// module 804924 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(804924, __out);
  let e = ctx, t = { exports: __out, id: 804924 }, r = __out;
{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"reducer",{enumerable:!0,get:function(){return c}});let n=e.r(388540),a=e.r(754069),l=e.r(891668),u=e.r(73790),i=e.r(269845),o=e.r(745794),c="u"<typeof window?function(e,t){return e}:function(e,t){switch(t.type){case n.ACTION_NAVIGATE:return(0,a.navigateReducer)(e,t);case n.ACTION_SERVER_PATCH:return(0,l.serverPatchReducer)(e,t);case n.ACTION_RESTORE:return(0,u.restoreReducer)(e,t);case n.ACTION_REFRESH:return(0,i.refreshReducer)(e,t);case n.ACTION_HMR_REFRESH:throw Error("hmrRefresh can only be used in development mode. Please use refresh instead.");case n.ACTION_SERVER_ACTION:return(0,o.serverActionReducer)(e,t);default:throw Error("Unknown action")}};("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(804924, (__out) => __factory(__out));
