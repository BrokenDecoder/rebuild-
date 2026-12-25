// module 543369 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(543369, __out);
  let e = ctx, t = { exports: __out, id: 543369 }, r = __out;
{"use strict";let n;e.i(247167),Object.defineProperty(r,"__esModule",{value:!0});var a={getAssetToken:function(){return o},getAssetTokenQuery:function(){return c},getDeploymentId:function(){return u},getDeploymentIdQuery:function(){return i}};for(var l in a)Object.defineProperty(r,l,{enumerable:!0,get:a[l]});function u(){return n}function i(e=!1){let t=n;return t?`${e?"&":"?"}dpl=${t}`:""}function o(){return!1}function c(e=!1){return""}"u">typeof window?(n=document.documentElement.dataset.dplId,document.documentElement.removeAttribute("data-dpl-id")):n=void 0}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(543369, (__out) => __factory(__out));
