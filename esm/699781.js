// module 699781 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(699781, __out);
  let e = ctx, t = { exports: __out, id: 699781 }, r = __out;
{"use strict";e.i(247167),Object.defineProperty(r,"__esModule",{value:!0});var n={createMutableActionQueue:function(){return p},getCurrentAppRouterState:function(){return y},publicAppRouterInstance:function(){return g}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let l=e.r(388540),u=e.r(804924),i=e.r(271645),o=e.r(564245);e.r(904611),e.r(941538),e.r(924988),e.r(405550),e.r(657630),e.r(948277);let c=e.r(132916),s=e.r(627198);function f(e,t,r){e.pending===t&&(e.pending=t.next,null!==e.pending)?d({actionQueue:e,action:e.pending,setState:r}):null===e.pending&&(e.wasPreempted&&(e.wasPreempted=!1,(0,i.startTransition)(()=>r(e.state))),e.needsRefresh&&(e.needsRefresh=!1,e.dispatch({type:l.ACTION_REFRESH},r)))}function d({actionQueue:e,action:t,setState:r}){let n,a=e.state;e.pending=t;let u=t.payload;function i(n){f(e,t,r),t.reject(n)}function c(n){if(t.discarded){t.payload.type===l.ACTION_SERVER_ACTION&&t.payload.didRevalidate&&(e.needsRefresh=!0),f(e,t,r);return}e.state=n,f(e,t,r),t.resolve(n)}try{n=e.action(a,u)}catch(e){i(e);return}(0,o.isThenable)(n)?n.then(c,i):c(n)}let h=null;function p(e){let t={state:e,dispatch:(e,r)=>(function(e,t,r){let n={resolve:r,reject:()=>{}};if(t.type!==l.ACTION_RESTORE){let e=new Promise((e,t)=>{n={resolve:e,reject:t}});(0,i.startTransition)(()=>{r(e)})}let a={payload:t,next:null,resolve:n.resolve,reject:n.reject};null===e.pending?(e.last=a,d({actionQueue:e,action:a,setState:r})):t.type===l.ACTION_NAVIGATE||t.type===l.ACTION_RESTORE?(e.pending.discarded=!0,e.wasPreempted=!0,a.next=e.pending.next,e.last===e.pending&&(e.last=a),d({actionQueue:e,action:a,setState:r})):(null!==e.last&&(e.last.next=a),e.last=a)})(t,e,r),action:u.reducer,pending:null,last:null};if("u">typeof window){if(null!==h)throw Error("Internal Next.js Error: createMutableActionQueue was called more than once");h=t}return t}function y(){return null!==h?h.state:null}let g={back:()=>window.history.back(),forward:()=>window.history.forward(),prefetch:s.prefetchRoute,replace:c.replace,push:c.push,refresh:c.refresh,hmrRefresh:c.hmrRefresh,bfcacheId:"0"};"u">typeof window&&window.next&&(window.next.router=g),("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)}
  if (t && t.exports !== undefined && t.exports !== __out) {
    __out.__moduleExport = t.exports;
  }
};

registerFactory(699781, (__out) => __factory(__out));
