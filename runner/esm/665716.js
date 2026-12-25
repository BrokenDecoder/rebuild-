// module 665716 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(665716, __out);
  let e = ctx, t = { exports: __out, id: 665716 }, n = __out;
{"use strict";Object.defineProperty(n,"__esModule",{value:!0}),Object.defineProperty(n,"createInitialRouterState",{enumerable:!0,get:function(){return d}});let r=e.r(451191),l=e.r(734727),a=e.r(174064),o=e.r(924988),i=e.r(620896),u=e.r(712085),s=e.r(179027),c=e.r(787288),f=e.r(496167);function d({navigatedAt:e,initialRSCPayload:t,initialFlightStreamForCache:n,location:p}){let{c:m,t:h,q:g,i:v,S:y,s:b,l:w,r:k,p:S,d:E}=t,x=m.join("/"),_=(0,a.transportNodeToFlightRouterState)(h.t,g),N=p?(0,r.createHrefFromUrl)(p):x,P=(0,u.createNavigationSeed)(e,null,h,null,!0,null,g,null,E??s.UnknownDynamicStaleTime),C=P.root,T=(0,o.createInitialRenderTreeForHydration)(e,C,P.dynamicStaleAt);return null!==p&&((0,f.discoverKnownRoute)(Date.now(),p.pathname,p.search,null,null,C,v,N,P.renderedSearch,y,!1),void 0!==b?void 0!==w&&null!=n?Promise.resolve(w).then(async e=>{if(0===e)return void n.cancel();let t=await (0,c.decodeStageUntilBoundary)(n,e,void 0);null!==t&&(0,i.spawnStaticStageCacheWrite)(Date.now(),t,!0,null,_,g,i.segmentCacheMap)}).catch(()=>{}):((0,i.spawnStaticStageCacheWrite)(Date.now(),{t:h,r:k,s:b},!1,null,_,g,i.segmentCacheMap),n?.cancel()):n?.cancel(),null!=S&&(0,i.writeRuntimePrefetchStreamIntoCache)(Date.now(),S,_,g,i.segmentCacheMap).catch(()=>{})),{tree:T.tree.route,root:(0,i.createRootRouteTree)(T.tree.node,T.head.node),pushRef:{pendingPush:!1,mpaNavigation:!1,preserveCustomHistoryState:!0},scrollRef:{scrollRef:null,forceScroll:!1,onlyHashChange:!1,hashFragment:null},canonicalUrl:N,renderedSearch:g,nextUrl:((0,l.extractPathFromFlightRouterState)(_)||p?.pathname)??null,previousNextUrl:null,debugInfo:null}}("function"==typeof n.default||"object"==typeof n.default&&null!==n.default)&&void 0===n.default.__esModule&&(Object.defineProperty(n.default,"__esModule",{value:!0}),Object.assign(n.default,n),t.exports=n.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(665716, (__out) => __factory(__out));
