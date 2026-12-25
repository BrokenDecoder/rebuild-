// module 548919 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(548919, __out);
  let e = ctx, t = { exports: __out, id: 548919 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"isNavigatingToNewRootLayout",{enumerable:!0,get:function(){return function e(t,r){let a=(t.prefetchHints&n.PrefetchHint.IsRootLayoutOrAbove)!=0,l=(r.prefetchHints&n.PrefetchHint.IsRootLayoutOrAbove)!=0;if(!a&&!l)return!1;if(a!==l)return!0;let u=t.segment,i=r.segment;if(Array.isArray(u)&&Array.isArray(i)){if(u[0]!==i[0]||u[2]!==i[2])return!0}else if(u!==i)return!0;let o=r.slots,c=t.slots;if(null!==o)for(let[t,r]of o){let n=c?.get(t);if(void 0===n||e(n,r))return!0}return!1}}});let n=e.r(522744);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(548919, (__out) => __factory(__out));
