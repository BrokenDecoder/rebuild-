// module 450590 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(450590, __out);
  let e = ctx, t = { exports: __out, id: 450590 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={createInitialRSCPayloadFromFallbackPrerender:function(){return i},getNextFlightSegmentPath:function(){return o},prepareFlightRouterStateForRequest:function(){return c}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(33906),u=e.r(451191);function i(e,t){let r=(0,l.getRenderedPathname)(e),n=(0,l.getRenderedSearch)(e),a=(0,u.createHrefFromUrl)(new URL(location.href)),i=t.t,o={c:a.split("/"),q:n,i:t.i,t:{t:function e(t,r,n){let a,u,i,o=t.s;if("string"==typeof o)a=o,u=(0,l.doesStaticSegmentAppearInURL)(o);else{let e=(0,l.parseDynamicParamFromURLPart)(o.t,r,n);a={n:o.n,t:o.t,k:(0,l.getCacheKeyForDynamicParam)(e),s:o.s},u=!0}let c=u?n+1:n,s=t.c;if(void 0!==s)for(let[t,n]of(i=new Map,s))i.set(t,e(n,r,c));let f={s:a,d:t.d};return void 0!==t.h&&(f.h=t.h),void 0!==i&&(f.c=i),f}(i.t,r.split("/").filter(e=>""!==e),0),h:i.h},m:t.m,G:t.G,S:t.S};return t.b&&(o.b=t.b),o}function o(e){return e.slice(2)}function c(e,t){return t?encodeURIComponent(JSON.stringify(e)):encodeURIComponent(JSON.stringify(function e(t){let[r,n,a,l,u]=t,i=function(e){if("string"==typeof e)return e;let[t,r,n]=e;return[t,r,n,null]}(r),o={};for(let[t,r]of Object.entries(n))o[t]=e(r);let c=[i,o];return l&&(c[2]=null,c[3]=l),void 0!==u&&(c[4]=u),c}(e)))}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(450590, (__out) => __factory(__out));
