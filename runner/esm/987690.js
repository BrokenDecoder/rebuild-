// module 987690 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(987690, __out);
  let e = ctx, t = { exports: __out, id: 987690 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={VALID_LOADERS:function(){return o},imageConfigDefault:function(){return s},prepareImageConfig:function(){return u}};for(var i in n)Object.defineProperty(r,i,{enumerable:!0,get:n[i]});let o=["default","imgix","cloudinary","akamai","custom"],a={},l=new WeakMap;function u(e,t){let r=e??a,n=t??a,i=l.get(r);if(i){let e=i.get(n);if(e)return e}let o=e||t||s,u=[...o.deviceSizes].sort((e,t)=>e-t),c=[...o.imageSizes],d={deviceSizes:u,imageSizes:c,allSizes:[...u,...c].sort((e,t)=>e-t),qualities:void 0===o.qualities?void 0:[...o.qualities].sort((e,t)=>e-t),path:o.path,loader:o.loader,dangerouslyAllowSVG:o.dangerouslyAllowSVG,unoptimized:o.unoptimized,domains:o.domains,remotePatterns:o.remotePatterns,localPatterns:"u"<typeof window&&void 0!==t?t.localPatterns:o.localPatterns,output:o.output};return i||(i=new WeakMap,l.set(r,i)),i.set(n,d),d}let s={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],path:"/_next/image",loader:"default",loaderFile:"",domains:[],disableStaticImages:!1,minimumCacheTTL:14400,formats:["image/webp"],maximumDiskCacheSize:void 0,maximumRedirects:3,maximumResponseBody:5e7,dangerouslyAllowLocalIP:!1,dangerouslyAllowSVG:!1,contentSecurityPolicy:"script-src 'none'; frame-src 'none'; sandbox;",contentDispositionType:"attachment",localPatterns:void 0,remotePatterns:[],qualities:[75],unoptimized:!1,customCacheHandler:!1}}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(987690, (__out) => __factory(__out));
