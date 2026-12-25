// module 168027 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(168027, __out);
  let e = ctx, r = { exports: __out, id: 168027 }, t = __out;
{"use strict";Object.defineProperty(t,"__esModule",{value:!0}),Object.defineProperty(t,"default",{enumerable:!0,get:function(){return i}}),e.r(555682);let n=e.r(843476);e.r(271645);let o=e.r(912354),a=e.r(18576),i=function({error:e}){let r=e?.digest,t=!!r;return(0,o.handleISRError)({error:e}),(0,n.jsxs)("html",{id:"__next_error__",children:[(0,n.jsx)("head",{children:(0,n.jsx)("style",{dangerouslySetInnerHTML:{__html:a.errorThemeCss}})}),(0,n.jsxs)("body",{children:[(0,n.jsx)("div",{style:a.errorStyles.container,children:(0,n.jsxs)("div",{style:a.errorStyles.card,children:[(0,n.jsx)(a.WarningIcon,{}),(0,n.jsx)("h1",{style:a.errorStyles.title,children:"This page couldn’t load"}),(0,n.jsx)("p",{style:a.errorStyles.message,children:t?"A server error occurred. Reload to try again.":"Reload to try again, or go back."}),(0,n.jsxs)("div",{style:a.errorStyles.buttonGroup,children:[(0,n.jsx)("form",{style:a.errorStyles.form,children:(0,n.jsx)("button",{type:"submit",style:a.errorStyles.button,children:"Reload"})}),!t&&(0,n.jsx)("button",{type:"button",style:a.errorStyles.buttonSecondary,onClick:()=>{window.history.length>1?window.history.back():window.location.href="/"},children:"Back"})]})]})}),r&&(0,n.jsxs)("p",{style:a.errorStyles.digestFooter,children:["ERROR ",r]})]})]})};("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),r.exports=t.default)}
  if (r && r.exports !== undefined && r.exports !== __out) {
    __out.__moduleExport = r.exports;
  }
};

registerFactory(168027, (__out) => __factory(__out));
