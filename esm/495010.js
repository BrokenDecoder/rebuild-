// module 495010 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(495010, __out);
  let e = ctx;
{"use strict";let a={first:1.7,span:2.75,reach:6.3,power:.72,give:4.75,end:7},i=`
vec2 fall(vec2 p, float clock, float lean, float em, float rim){
  float r0 = max(length(p), 1e-3), u = r0 / em, far = min(u / ${a.reach.toFixed(4)}, 1.0);
  float into = ${a.first.toFixed(4)} + ${a.span.toFixed(4)} * pow(u / ${a.reach.toFixed(4)}, ${a.power.toFixed(4)}), takes = mix(0.8, 1.3, far);
  float x = clamp((clock - into + takes) / takes, 0.0, 1.0);
  float r = r0 * pow(max(1.0 - x * x, 0.0), 0.6667);
  r -= lean * em * 0.03 / (1.0 + u * u * 7.0);
  r = max(r, 0.0);
  // The nearer, the faster around: half a turn or so along the edge before it goes under.
  float near = pow(1.5 * rim / max(r, 0.55 * rim), 1.5) - pow(1.5 * rim / max(r0, 0.55 * rim), 1.5), turn = 1.7 * near * smoothstep(0.0, 0.25, x);
  float a = atan(p.y, p.x) + turn;
  return x > 0.0 || lean > 0.0 ? r * vec2(cos(a), sin(a)) : p;
}
`;e.s(["h",0,a,"l",0,i,"G",0,e=>a.first+a.span*Math.pow(e/a.reach,a.power)])}
};

registerFactory(495010, (__out) => __factory(__out));
