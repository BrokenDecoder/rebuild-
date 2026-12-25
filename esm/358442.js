// module 358442 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(358442, __out);
  let e = ctx, r = { exports: __out, id: 358442 }, t = __out;
{"use strict";Object.defineProperty(t,"__esModule",{value:!0});var n={RedirectBoundary:function(){return p},RedirectErrorBoundary:function(){return f}};for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:n[o]});let a=e.r(190809),i=e.r(843476),l=a._(e.r(271645)),u=e.r(976562),d=e.r(124063),s=e.r(968391);function c({redirect:e,reset:r,redirectType:t}){let n=(0,u.useRouter)();return(0,l.useEffect)(()=>{l.default.startTransition(()=>{"push"===t?n.push(e,{}):n.replace(e,{}),r()})},[e,t,r,n]),null}class f extends l.default.Component{constructor(e){super(e),this.state={redirect:null,redirectType:null}}static getDerivedStateFromError(e){if((0,s.isRedirectError)(e)){let r=(0,d.getURLFromRedirectError)(e),t=(0,d.getRedirectTypeFromError)(e);return"handled"in e?{redirect:null,redirectType:null}:{redirect:r,redirectType:t}}throw e}render(){let{redirect:e,redirectType:r}=this.state;return null!==e&&null!==r?(0,i.jsx)(c,{redirect:e,redirectType:r,reset:()=>this.setState({redirect:null})}):this.props.children}}function p({children:e}){let r=(0,u.useRouter)();return(0,i.jsx)(f,{router:r,children:e})}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),r.exports=t.default)}
  if (r && r.exports !== undefined && r.exports !== __out) {
    __out.__moduleExport = r.exports;
  }
};

registerFactory(358442, (__out) => __factory(__out));
