// module 312718 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(312718, __out);
  let e = ctx, t = { exports: __out, id: 312718 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"InvariantError",{enumerable:!0,get:function(){return n}});class n extends Error{constructor(e,t){super(`Invariant: ${e.endsWith(".")?e:e+"."} This is a bug in Next.js.`,t),this.name="InvariantError"}}}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(312718, (__out) => __factory(__out));
