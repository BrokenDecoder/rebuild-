// module 767764 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(767764, __out);
  let e = ctx, t = { exports: __out, id: 767764 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={HEAD_REQUEST_KEY:function(){return u},ROOT_SEGMENT_REQUEST_KEY:function(){return l},appendSegmentRequestKeyPart:function(){return o},convertSegmentPathToStaticExportFilename:function(){return f},createSegmentRequestKeyPart:function(){return i}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l="",u="/_head";function i(e){if("string"==typeof e)return"/_not-found"===e?"_not-found":s(e);let t=e[0];return"$"+e[2]+"$"+s(t)}function o(e,t,r){return e+"/"+("children"===t?r:`@${s(t)}/${r}`)}let c=/^[a-zA-Z0-9\-_@]+$/;function s(e){return c.test(e)?e:"!"+btoa(e).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function f(e){return`__next${e.replace(/\//g,".")}.txt`}}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(767764, (__out) => __factory(__out));
