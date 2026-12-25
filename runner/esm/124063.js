// module 124063 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(124063, __out);
  let e = ctx, t = { exports: __out, id: 124063 }, r = __out;
{"use strict";Object.defineProperty(r,"__esModule",{value:!0});var n={getRedirectError:function(){return c},getRedirectStatusCodeFromError:function(){return p},getRedirectTypeFromError:function(){return d},getURLFromRedirectError:function(){return f},permanentRedirect:function(){return l},redirect:function(){return s}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let u=e.r(476963),i=e.r(968391),a=e.r(901425);function c(e,t,r=u.RedirectStatusCode.TemporaryRedirect){let n=Error(i.REDIRECT_ERROR_CODE);return n.digest=`${i.REDIRECT_ERROR_CODE};${t};${e};${r};`,n}function s(e,t){throw c(e,t??=a.actionAsyncStorage?.getStore()?.isAction?"push":"replace",u.RedirectStatusCode.TemporaryRedirect)}function l(e,t="replace"){throw c(e,t,u.RedirectStatusCode.PermanentRedirect)}function f(e){return(0,i.isRedirectError)(e)?e.digest.split(";").slice(2,-2).join(";"):null}function d(e){if(!(0,i.isRedirectError)(e))throw Error("Not a redirect error");return e.digest.split(";",2)[1]}function p(e){if(!(0,i.isRedirectError)(e))throw Error("Not a redirect error");return Number(e.digest.split(";").at(-2))}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(124063, (__out) => __factory(__out));
