// module 728298 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(728298, __out);
  let e = ctx, t = { exports: __out, id: 728298 }, r = __out;
{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useRouterBFCache",{enumerable:!0,get:function(){return l}});let n=e.r(271645);function l(e,t,r){let[l,u]=(0,n.useState)(()=>({tree:e,renderTree:t,stateKey:r,next:null}));if(l.tree===e)return l;let a={tree:e,renderTree:t,stateKey:r,next:null},o=1,s=l,d=a;for(;null!==s&&o<1;){if(s.stateKey===r){d.next=s.next;break}{o++;let e={tree:s.tree,renderTree:s.renderTree,stateKey:s.stateKey,next:null};d.next=e,d=e}s=s.next}return u(a),a}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(728298, (__out) => __factory(__out));
