// module 912354 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(912354, __out);
  let e = ctx, r = { exports: __out, id: 912354 }, t = __out;
{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"handleISRError",{enumerable:!0,get:function(){return o}});let n=e.r(901425);function o({error:e}){if(!n.workUnitAsyncStorage)return;let r=n.workUnitAsyncStorage.getStore();switch(r?.type){case"prerender":case"prerender-client":case"prerender-legacy":throw e&&console.error(e),e;case"request":case"prerender-runtime":case"validation-client":case"cache":case"private-cache":case"unstable-cache":case"build-time-generator":case void 0:return}}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),r.exports=t.default)}
  if (r && r.exports !== undefined && r.exports !== __out) {
    __out.__moduleExport = r.exports;
  }
};

registerFactory(912354, (__out) => __factory(__out));
