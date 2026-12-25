// module 33906 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(33906, __out);
  let e = ctx, t = { exports: __out, id: 33906 }, r = __out;
{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0});var n={canonicalizeURLPart:function(){return y},doesStaticSegmentAppearInURL:function(){return v},getCacheKeyForDynamicParam:function(){return _},getParamValueFromCacheKey:function(){return m},getPathnameFromRequestURL:function(){return p},getRenderedPathname:function(){return h},getRenderedSearch:function(){return d},normalizeRenderedSearch:function(){return f},parseDynamicParamFromURLPart:function(){return g},urlSearchParamsToParsedUrlQuery:function(){return R},urlToUrlWithoutFlightMarker:function(){return S}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(813258),u=e.r(767764),i=e.r(621768),o=e.r(652817);e.r(82823);let c=e.r(387250),s=e.r(998183);function f(e){let t=R(new URLSearchParams(e));return(0,s.getRenderedSearch)(t)}function d(e){let t=e.headers.get(i.NEXT_REWRITTEN_QUERY_HEADER);return null!==t?f(t):f(S(new URL(e.url)).search)}function h(e){let t=e.headers.get(i.NEXT_REWRITTEN_PATH_HEADER);if(null!==t)return t;let r=S(new URL(e.url)).pathname;return(0,o.hasBasePath)(r)?(0,c.removeBasePath)(r):r}function p(e){let t=e.pathname;return(0,o.hasBasePath)(t)?(0,c.removeBasePath)(t):t}function y(e){try{return encodeURIComponent(decodeURIComponent(e))}catch{return e}}function g(e,t,r){switch(e){case"c":return r<t.length?t.slice(r).map(e=>y(e)):[];case"ci(..)(..)":case"ci(.)":case"ci(..)":case"ci(...)":{let n=e.length-2;return r<t.length?t.slice(r).map((e,t)=>0===t?y(e.slice(n)):y(e)):[]}case"oc":return r<t.length?t.slice(r).map(e=>y(e)):null;case"d":if(r>=t.length)return"";return y(t[r]);case"di(..)(..)":case"di(.)":case"di(..)":case"di(...)":{let n=e.length-2;if(r>=t.length)return"";return y(t[r].slice(n))}default:return""}}function v(e){return!(e===u.ROOT_SEGMENT_REQUEST_KEY||e===l.PAGE_SEGMENT_KEY||"("===e[0]&&e.endsWith(")"))&&e!==l.DEFAULT_SEGMENT_KEY&&"/_not-found"!==e}function _(e){return"string"==typeof e?e:null===e?"":e.join("/")}function S(e){let t=new URL(e);return t.searchParams.delete(i.NEXT_RSC_UNION_QUERY),t}function m(e,t){return"c"===t||"oc"===t?e.split("/"):e}function R(e){let t={};for(let[r,n]of e.entries())void 0===t[r]?t[r]=n:Array.isArray(t[r])?t[r].push(n):t[r]=[t[r],n];return t}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(33906, (__out) => __factory(__out));
