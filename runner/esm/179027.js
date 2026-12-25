// module 179027 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(179027, __out);
  let e = ctx, t = { exports: __out, id: 179027 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={UnknownDynamicStaleTime:function(){return i},computeDynamicStaleAt:function(){return o},invalidateBfCache:function(){return f},readFromBFCache:function(){return p},readFromBFCacheDuringRegularNavigation:function(){return y},updateBFCacheEntryFromDynamicResponse:function(){return h},writeToBFCache:function(){return d}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(754069),u=e.r(511),i=-1;function o(e,t){return t!==i?e+1e3*t:e+l.DYNAMIC_STALETIME_MS}let c=(0,u.createCacheMap)(),s=0;function f(){"u">typeof window&&s++}function d(e,t,r,n){if("u"<typeof window)return;let a={rsc:r.rsc,prefetchRsc:r.prefetchRsc,varyParams:r.varyParams,bfcacheId:r.bfcacheId,ref:null,size:100,navigatedAt:e,staleAt:n,version:s,status:u.EntryStatus.Fulfilled};(0,u.setInCacheMap)(c,t,a,!1)}function h(e,t,r){if("u"<typeof window)return;let n=(0,u.getFromCacheMap)(-1,s,c,e,!1,!1);null!==n&&n.rsc===t.rsc&&(n.staleAt=r,n.varyParams=t.varyParams)}function p(e){return"u"<typeof window?null:(0,u.getFromCacheMap)(-1,s,c,e,!1,!1)}function y(e,t){return"u"<typeof window?null:(0,u.getFromCacheMap)(e,s,c,t,!1,!1)}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(179027, (__out) => __factory(__out));
