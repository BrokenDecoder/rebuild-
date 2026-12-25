// module 627198 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(627198, __out);
  let e = ctx, t = { exports: __out, id: 627198 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={prefetch:function(){return h},prefetchRoute:function(){return d}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(388540),u=e.r(657630),i=e.r(699781),o=e.r(948277),c=e.r(477048),s=e.r(777709),f=e.r(509396);function d(e,t){let r;if((0,o.isJavaScriptURLString)(e))throw Error("Next.js has blocked a javascript: URL as a security precaution.");let n=(0,i.getCurrentAppRouterState)();if(null===n)throw Error("Internal Next.js error: Router action dispatched before initialization.");switch(t?.kind??l.PrefetchKind.AUTO){case l.PrefetchKind.AUTO:r=f.FetchStrategy.PPR;break;case l.PrefetchKind.FULL:r=f.FetchStrategy.Full;break;default:r=f.FetchStrategy.PPR}h(e,n.nextUrl,n.root,r,t?.onInvalidate??null)}function h(e,t,r,n,a){let l=(0,u.createPrefetchURL)(e);if(null===l)return;let i=(0,c.createCacheKey)(l.href,t);(0,s.schedulePrefetchTask)(i,r,n,f.PrefetchPriority.Default,a,null)}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(627198, (__out) => __factory(__out));
