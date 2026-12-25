// module 286001 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(286001, __out);
  let e = ctx;
{"use strict";var t=e.i(618566),n=e.i(271645);e.s(["PageBeacon",0,function(){let e=(0,t.usePathname)(),r=(0,n.useRef)(!0);return(0,n.useEffect)(()=>{let t=navigator;if(t.globalPrivacyControl||"1"===t.doNotTrack)return;let n={p:e};if(r.current){if(r.current=!1,document.referrer)try{n.r=new URL(document.referrer).origin}catch{}let e=new URLSearchParams(location.search).get("utm_source");e&&(n.s=e)}let a=JSON.stringify(n);try{t.sendBeacon?.("/api/t",new Blob([a],{type:"text/plain"}))||fetch("/api/t",{method:"POST",body:a,keepalive:!0}).catch(()=>{})}catch{}},[e]),null}])}
};

registerFactory(286001, (__out) => __factory(__out));
