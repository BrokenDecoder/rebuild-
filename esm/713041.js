// module 713041 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(713041, __out);
  let e = ctx;
{"use strict";var a=e.i(190072);let i=(e,i)=>{let n=e*Math.PI/12,t=i*Math.PI/180;return new a.cE(Math.cos(t)*Math.cos(n),Math.cos(t)*Math.sin(n),Math.sin(t))},n=(e,i)=>{let n=e.clone().normalize(),t=new a.cE().crossVectors(n,i).normalize(),r=new a.cE().crossVectors(t,n);return new a.hm().set(n.x,r.x,t.x,n.y,r.y,t.y,n.z,r.z,t.z)},t=n(i(17.76,-28.94),i(20.6,41)),r=n(new a.cE(-.812,-.296,-.503),new a.cE(.097,.782,-.615)).multiply(t.transpose());e.s(["x",0,r,"Q",0,([e,i,n])=>new a.cE(e,i,n).applyMatrix3(r)])}
};

registerFactory(713041, (__out) => __factory(__out));
