// module 522744 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(522744, __out);
  let e = ctx, t = { exports: __out, id: 522744 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n,a={PrefetchHint:function(){return u},StaticAttemptHints:function(){return o},StaticPrefetchDisabled:function(){return i},SubtreePrefetchHints:function(){return c},propagateSubtreeBits:function(){return s}};for(var l in a)Object.defineProperty(r,l,{enumerable:!0,get:a[l]});var u=((n={})[n.SubtreeHasPartialPrefetching=2]="SubtreeHasPartialPrefetching",n[n.SegmentHasLoadingBoundary=4]="SegmentHasLoadingBoundary",n[n.SubtreeHasLoadingBoundary=8]="SubtreeHasLoadingBoundary",n[n.IsRootLayoutOrAbove=16]="IsRootLayoutOrAbove",n[n.ParentInlinedIntoSelf=32]="ParentInlinedIntoSelf",n[n.InlinedIntoChild=64]="InlinedIntoChild",n[n.HeadInlinedIntoSelf=128]="HeadInlinedIntoSelf",n[n.HeadOutlined=256]="HeadOutlined",n[n.InliningHintsStale=512]="InliningHintsStale",n[n.PrefetchDisabled=1024]="PrefetchDisabled",n[n.SubtreeHasInstantFalse=8192]="SubtreeHasInstantFalse",n[n.ShouldAttemptStaticShell=16384]="ShouldAttemptStaticShell",n[n.ShouldAttemptStaticPrefetch=32768]="ShouldAttemptStaticPrefetch",n[n.IsClosedParam=65536]="IsClosedParam",n[n.SubtreeHasClosedParams=131072]="SubtreeHasClosedParams",n);let i=1024,o=49152,c=139274;function s(e,t){return 2&t&&(e|=2),12&t&&(e|=8),8192&t&&(e|=8192),196608&t&&(e|=131072),e}}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(522744, (__out) => __factory(__out));
