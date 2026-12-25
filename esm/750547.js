// module 750547 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(750547, __out);
  let e = ctx;
{"use strict";let a=[[0,Math.log(15.2)],[.08,Math.log(12.8)],[.23,Math.log(3.6)],[.32,Math.log(1)],[.4,Math.log(.17)],[.49,-8.4],[.59,-16.6],[.64,-24],[.7,-38.4],[1,-38.4]],i=a.map((e,i)=>{if(0===i||i===a.length-1)return 0;let n=(e[1]-a[i-1][1])/(e[0]-a[i-1][0]),t=(a[i+1][1]-e[1])/(a[i+1][0]-e[0]);return n*t<=0?0:2*n*t/(n+t)}),n=(e,a,i)=>{let n=Math.min(1,Math.max(0,(i-e)/(a-e)));return n*n*(3-2*n)},t={turn:[.27,.41],look:[.415,.535],last:[.575,.645],out:[.625,.66],point:.965},r=[[315576e8,"million years"],[0x1e187e0,"years"],[2629800,"months"],[86400,"days"],[3600,"hours"],[60,"minutes"]];e.s(["T",0,t,"U",0,{t:0,here:0},"q",0,function(e){let n=0;for(;n<a.length-2&&e>a[n+1][0];)n++;let[t,r]=a[n],[o,l]=a[n+1],c=o-t,s=Math.min(1,Math.max(0,(e-t)/c)),m=s*s,d=m*s;return r*(2*d-3*m+1)+i[n]*c*(d-2*m+s)+l*(3*m-2*d)+i[n+1]*c*(d-m)},"y",0,e=>Math.sqrt(1+Math.exp(-e)),"k",0,n,"u",0,function(e){for(let[a,i]of r)if(e>=2*a)return{text:`${Math.floor(e/a).toLocaleString("en")} ${i}`,one:!1};let a=Math.max(1,Math.floor(e));return{text:1===a?"one second":`${a} seconds`,one:1===a}},"g",0,(e,a)=>.25*n(t.point,1,e)+.75*n(0,.22,a)])}
};

registerFactory(750547, (__out) => __factory(__out));
