// module 591463 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(591463, __out);
  let e = ctx, t = { exports: __out, id: 591463 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={INTERCEPTION_ROUTE_MARKERS:function(){return u},extractInterceptionRouteInformation:function(){return d},findMissingCanonicalInterceptionRoutes:function(){return h},isInterceptionRouteAppPath:function(){return f}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(174180),u=["(..)(..)","(.)","(..)","(...)"];function i(e){let t=e.split("/").filter(Boolean),r=t.at(-1),n=void 0!==r&&r.startsWith("[[...")&&r.endsWith("]]"),a=void 0!==r&&r.startsWith("[...")&&r.endsWith("]"),l=n||a,u=l?t.slice(0,-1):t;return{prefix:u.map(e=>e.startsWith("[")&&e.endsWith("]")?null:e),minLength:u.length+(a&&!n?1:0),unbounded:l}}function o(e,t){return e.unbounded?t>=e.minLength:t===e.minLength}function c(e,t){return e.prefix.every((e,r)=>{if(null===e)return!0;let n=t.prefix[r];return null!=n&&e===n})}function s(e,t,r){return o(e,r)&&o(t,r)&&c(e,t)}function f(e){return void 0!==e.split("/").find(e=>u.find(t=>e.startsWith(t)))}function d(e){let t,r,n;for(let a of e.split("/"))if(r=u.find(e=>a.startsWith(e))){[t,n]=e.split(r,2);break}if(!t||!r||!n)throw Error(`Invalid interception route: ${e}. Must be in the format /<intercepting route>/(..|...|..)(..)/<intercepted route>`);switch(t=(0,l.normalizeAppPath)(t),r){case"(.)":n="/"===t?`/${n}`:t+"/"+n;break;case"(..)":if("/"===t)throw Error(`Invalid interception route: ${e}. Cannot use (..) marker at the root level, use (.) instead.`);n=t.split("/").slice(0,-1).concat(n).join("/");break;case"(...)":n="/"+n;break;case"(..)(..)":let a=t.split("/");if(a.length<=2)throw Error(`Invalid interception route: ${e}. Cannot use (..)(..) marker at the root level or one level up.`);n=a.slice(0,-2).concat(n).join("/");break;default:throw Error("Invariant: unexpected marker")}return{interceptingRoute:t,interceptedRoute:n}}function h(e){let t=Object.keys(e).filter(e=>!f(e)).map(i);return Object.keys(e).filter(f).map(e=>({interceptionRoute:e,canonicalRoute:d(e).interceptedRoute})).filter(({canonicalRoute:e})=>!function(e,t){let r=i(e);if(!r.unbounded)return t.some(e=>s(e,r,r.minLength));let n=1/0;for(let e of t)e.unbounded&&c(e,r)&&(n=Math.min(n,Math.max(r.minLength,e.minLength)));if(1/0===n)return!1;for(let e=r.minLength;e<n;e++)if(!t.some(t=>s(t,r,e)))return!1;return!0}(e,t)).sort((e,t)=>e.interceptionRoute.localeCompare(t.interceptionRoute))}}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(591463, (__out) => __factory(__out));
