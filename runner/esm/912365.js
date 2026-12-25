// module 912365 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(912365, __out);
  let e = ctx;
{"use strict";let a=[["V","...-"],["O","---"],["I",".."],["D","-.."],["Y","-.--"],["S","..."]],i=a.map(([e])=>e).join(""),n=[],t=[],r=0;for(let[,e]of a){for(let a of e){let e="-"===a?3:1;n.push([r,r+e]),r+=e+1}t.push(r-1),r+=2}let o=r-3+14;e.s(["c",0,i,"j",0,{time:0,x:-1,light:0,hit:0,letters:[],small:[]},"V",0,function(e,a){let i=e/.35%o,t=a/.35,r=0;for(let[e,a]of n)i<e-t||i>a+t||(r=Math.max(r,Math.min(1,Math.max(0,(i-e)/t+.5))*Math.min(1,Math.max(0,(a-i)/t+.5))));return r*r*(3-2*r)},"S",0,e=>{let a=e/.35%o;return t.reduce((e,i)=>e+ +(a>=i),0)},"K",0,(e,a)=>a?1.15:e/7.6*Math.PI*2])}
};

registerFactory(912365, (__out) => __factory(__out));
