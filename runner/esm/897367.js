// module 897367 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(897367, __out);
  let e = ctx, r = { exports: __out, id: 897367 }, t = __out;
{"use strict";Object.defineProperty(t,"__esModule",{value:!0});var n={MetadataBoundary:function(){return l},OutletBoundary:function(){return d},RootLayoutBoundary:function(){return s},ViewportBoundary:function(){return u}};for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:n[o]});let a=e.r(954839),i={[a.METADATA_BOUNDARY_NAME]:function({children:e}){return e},[a.VIEWPORT_BOUNDARY_NAME]:function({children:e}){return e},[a.OUTLET_BOUNDARY_NAME]:function({children:e}){return e},[a.ROOT_LAYOUT_BOUNDARY_NAME]:function({children:e}){return e}},l=i[a.METADATA_BOUNDARY_NAME.slice(0)],u=i[a.VIEWPORT_BOUNDARY_NAME.slice(0)],d=i[a.OUTLET_BOUNDARY_NAME.slice(0)],s=i[a.ROOT_LAYOUT_BOUNDARY_NAME.slice(0)]}
  if (r && r.exports !== undefined && r.exports !== __out) {
    __out.__moduleExport = r.exports;
  }
};

registerFactory(897367, (__out) => __factory(__out));
