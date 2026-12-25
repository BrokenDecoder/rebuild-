// module 174064 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(174064, __out);
  let e = ctx, t = { exports: __out, id: 174064 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={createSkippedSegmentData:function(){return u},readFulfilledValue:function(){return i},segmentToTransportSegment:function(){return c},transportNodeToFlightRouterState:function(){return function e(t,r){let n={},a=t.c;if(void 0!==a)for(let[t,l]of a)n[t]=e(l,r);let u=[s(t.s),n];return void 0!==t.h&&(u[4]=t.h),u[0]===l.PAGE_SEGMENT_KEY&&(u[5]=r),u}},transportSegmentToSegment:function(){return s}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(813258);function u(){return{r:null,p:!0,v:null}}function i(e,t,r=t){switch(e.then(o,o),e.status){case"fulfilled":return e.value;case"rejected":return r;default:return t}}let o=()=>{};function c(e){return"string"==typeof e?e:{n:e[0],t:e[2],k:e[1],s:e[3]}}function s(e){return"string"==typeof e?e:[e.n,e.k??"",e.t,e.s]}}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(174064, (__out) => __factory(__out));
