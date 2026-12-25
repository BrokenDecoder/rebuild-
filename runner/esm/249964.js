// module 249964 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(249964, __out);
  let e = ctx;
{"use strict";var a=e.i(184387),i=e.i(713041);let n=e=>({...e,name:e.name.replace("'","’"),dir:(0,i.Q)(e.dir).normalize()}),t=a.default.count,r=a.default.vee.map(n),o={found:new Float32Array(r.length),shine:new Float32Array(r.length),line:new Float32Array(r.length-1),back:r.slice(1).map(()=>!1),at:r.map(()=>({x:-999,y:-999})),hand:-1,over:-1,pointer:{x:0,y:0,here:!1},names:[],stage:null,onFind:void 0,point(e){o.over=e},find(e,a){a&&(o.hand=e),o.found[e]||(o.found[e]=1,e>0&&o.found[e-1]&&(o.back[e-1]=!1),e<r.length-1&&o.found[e+1]&&(o.back[e]=!0),o.onFind?.(e))}},l=a.default.yours.map(n);function c(e=new Date){let a=e.getFullYear(),i=new Date(a,0,1).getTime();return a+(e.getTime()-i)/(new Date(a+1,0,1).getTime()-i)}let s=e=>Math.max(0,e.mag-1)+4*(e.mag>6)+(/^(Gliese|HD|HIP) /.test(e.name)?3:1.2*!!/ /.test(e.name)),m=l[0];e.s(["e",0,m,"b",0,t,"r",0,r,"f",0,4,"D",0,o,"F",0,function(e,a=c()){if(a-e<l[0].ly)return null;let i=l.filter(i=>Math.floor(a-i.ly)===e).sort((e,a)=>s(e)-s(a)),n=a-e-.5,t=i[0]??l.reduce((e,a)=>Math.abs(a.ly-n)<Math.abs(e.ly-n)?a:e);return{star:t,left:Math.floor(a-t.ly)}},"W",0,c,"g",0,{star:null,passing:0,lift:0,arrived:0,onArrive:void 0,onLight:void 0}])}
};

registerFactory(249964, (__out) => __factory(__out));
