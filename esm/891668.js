// module 891668 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(891668, __out);
  let e = ctx, t = { exports: __out, id: 891668 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"serverPatchReducer",{enumerable:!0,get:function(){return c}});let n=e.r(451191),a=e.r(388540),l=e.r(904611),u=e.r(620896),i=e.r(269845),o=e.r(924988);function c(e,t){let r=t.mpa,c=new URL(t.url,location.origin),s=t.seed,f=t.navigateType;if(r||null===s)return(0,l.completeHardNavigation)(e,c,f);let d=new URL(e.canonicalUrl,location.origin),h=e.renderedSearch;if(t.previousTree!==e.tree)return(0,i.refreshReducer)(e,{type:a.ACTION_REFRESH});let p=(0,n.createHrefFromUrl)(c),y=t.nextUrl,g=a.ScrollBehavior.Default,v=(0,o.getCurrentNavigationLock)(),_=Date.now();return(0,l.navigateToKnownRoute)(_,e,c,p,s,d,h,e.root,t.freshnessPolicy,y,g,f,v,u.segmentCacheMap,null,null,void 0)}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(891668, (__out) => __factory(__out));
