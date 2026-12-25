// module 563801 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(563801, __out);
  let e = ctx;
{"use strict";let a={video:null,paused:!1,loud:0,changed:null};e.s(["w",0,a,"M",0,function(e,i,n){let t=a.video;if(!t)return;i&&"auto"!==t.preload&&(t.preload="auto",t.load());let r=document.fullscreenElement===t;(e>.02||r)&&!a.paused?t.paused&&!t.ended&&t.readyState>=2&&t.play().catch(()=>{}):t.paused||r||t.pause();let o=t.muted||t.paused?0:r?1:e;a.loud+=(o-a.loud)*Math.min(1,4*n),t.muted||(t.volume=r?1:Math.min(1,Math.max(0,e)))}])}
};

registerFactory(563801, (__out) => __factory(__out));
