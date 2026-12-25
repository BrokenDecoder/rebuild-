// module 970358 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(970358, __out);
  let e = ctx, t = { exports: __out, id: 970358 }, r = __out;
{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0});var n={hmrRefresh:function(){return R},navigate:function(){return y},push:function(){return g},refresh:function(){return m},replace:function(){return v},restore:function(){return S},traverse:function(){return _}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(271645),u=e.r(388540),i=e.r(941538),o=e.r(699781),c=e.r(91949),s=e.r(76138),f=e.r(405550),d=e.r(657630),h=e.r(948277);function p(){let e=(0,o.getCurrentAppRouterState)();if(null===e)throw Error("Internal Next.js error: Router action dispatched before initialization.");return e}function y(e,t,r,n,a,o){if((0,h.isJavaScriptURLString)(e))throw Error("Next.js has blocked a javascript: URL as a security precaution.");(0,l.startTransition)(()=>{if(a)for(let e of a)(0,l.addTransitionType)(e);let h=new URL((0,f.addBasePath)(e),location.href);(0,c.setLinkForCurrentNavigation)(n),(0,s.startRouterTransition)(e,t,p().tree,o),(0,i.dispatchAppRouterAction)({type:u.ACTION_NAVIGATE,url:h,isExternalUrl:(0,d.isExternalURL)(h),locationSearch:location.search,scrollBehavior:r,navigateType:t})})}function g(e,t){y(e,"push",t?.scroll===!1?u.ScrollBehavior.NoScroll:u.ScrollBehavior.Default,null,t?.transitionTypes,null)}function v(e,t){y(e,"replace",t?.scroll===!1?u.ScrollBehavior.NoScroll:u.ScrollBehavior.Default,null,t?.transitionTypes,null)}function _(e,t){(0,l.startTransition)(()=>{(0,s.startRouterTransition)(e,"traverse",p().tree,null),S(new URL(e),t)})}function S(e,t){(0,l.startTransition)(()=>{(0,i.dispatchAppRouterAction)({type:u.ACTION_RESTORE,url:e,historyState:t})})}function m(){(0,l.startTransition)(()=>{(0,i.dispatchAppRouterAction)({type:u.ACTION_REFRESH})})}function R(){throw Error("hmrRefresh can only be used in development mode. Please use refresh instead.")}e.r(496167),("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(970358, (__out) => __factory(__out));
