// module 269845 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(269845, __out);
  let e = ctx, t = { exports: __out, id: 269845 }, r = __out;
{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0});var n={refreshDynamicData:function(){return h},refreshReducer:function(){return d}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(388540),u=e.r(904611),i=e.r(712085),o=e.r(620896),c=e.r(284356),s=e.r(924988),f=e.r(179027);function d(e,t){{let t=e.nextUrl,r=e.root;(0,o.invalidateSegmentCacheEntries)(t,r)}return h(e,s.FreshnessPolicy.RefreshAll,void 0)}function h(e,t,r){(0,f.invalidateBfCache)();let n=e.nextUrl,a=(0,c.hasInterceptionRouteInCurrentTree)(e.tree)?e.previousNextUrl||n:null,d=e.canonicalUrl,h=new URL(d,location.origin),p=e.renderedSearch,y=e.tree,g=l.ScrollBehavior.NoScroll,v=(0,s.getCurrentNavigationLock)(),_=Date.now(),S=(0,i.createNavigationSeed)(_,y,null,null,!0,null,p,null,f.UnknownDynamicStaleTime),m=e.pushRef.pendingPush?"push":"replace";return(0,u.navigateToKnownRoute)(_,e,h,d,S,h,p,e.root,t,a,g,m,v,o.segmentCacheMap,null,null,r)}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(269845, (__out) => __factory(__out));
