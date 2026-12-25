// module 73790 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(73790, __out);
  let e = ctx, t = { exports: __out, id: 73790 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"restoreReducer",{enumerable:!0,get:function(){return c}});let n=e.r(734727),a=e.r(924988),l=e.r(904611),u=e.r(712085),i=e.r(620896),o=e.r(179027);function c(e,t){let r,c,s=t.historyState;s?(r=s.tree,c=s.renderedSearch):(r=e.tree,c=e.renderedSearch);let f=new URL(e.canonicalUrl,location.origin),d=t.url,h=(0,n.extractPathFromFlightRouterState)(r)??d.pathname,p=Date.now(),y={separateRefreshUrls:null,scrollRef:null},g=(0,u.createNavigationSeed)(p,r,null,null,!0,null,c,null,o.UnknownDynamicStaleTime),v=(0,a.startPPRNavigation)(p,f,e.renderedSearch,e.root,g.root,a.FreshnessPolicy.HistoryTraversal,g.dynamicStaleAt,!1,y,i.segmentCacheMap,!1);return null===v?(0,l.completeHardNavigation)(e,d,"replace"):((0,a.spawnDynamicRequests)(v,d,h,a.FreshnessPolicy.HistoryTraversal,y,null,"replace",null,i.segmentCacheMap,void 0),(0,a.resetNavigationLockToPending)(),(0,l.completeTraverseNavigation)(e,d,c,v,h))}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(73790, (__out) => __factory(__out));
