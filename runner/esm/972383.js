// module 972383 — reconstructed from the shipped turbopack factory
import { makeCtx, registerFactory } from "./__ctx.js";

const __dyn = {
};

const __factory = (__out) => {
  const ctx = makeCtx(972383, __out);
  let e = ctx, r = { exports: __out, id: 972383 }, t = __out;
{"use strict";e.i(247167),Object.defineProperty(t,"__esModule",{value:!0});var n={ErrorBoundary:function(){return b},ErrorBoundaryHandler:function(){return y}};for(var o in n)Object.defineProperty(t,o,{enumerable:!0,get:n[o]});let a=e.r(190809),i=e.r(843476),l=a._(e.r(271645)),u=e.r(590373),d=e.r(265713);e.r(178377);let s=e.r(912354),c=e.r(82604),f=e.r(8372),p="u">typeof window&&(0,c.isBot)(window.navigator.userAgent);class y extends l.default.Component{static{this.contextType=f.AppRouterContext}constructor(e){super(e),this.reset=()=>{this.setState({error:null})},this.retry=()=>{(0,l.startTransition)(()=>{this.context?.refresh(),this.reset()})},this.state={error:null,previousPathname:this.props.pathname}}static getDerivedStateFromError(e){if((0,d.isNextRouterError)(e))throw e;return{error:{thrownValue:e}}}static getDerivedStateFromProps(e,r){let{error:t}=r;return e.pathname!==r.previousPathname&&r.error?{error:null,previousPathname:e.pathname}:{error:r.error,previousPathname:e.pathname}}render(){if(this.state.error&&!p){let e=this.state.error.thrownValue;return(0,s.handleISRError)({error:e}),(0,i.jsxs)(i.Fragment,{children:[this.props.errorStyles,this.props.errorScripts,(0,i.jsx)(this.props.errorComponent,{error:e,reset:this.reset,retry:this.retry})]})}return this.props.children}}function b({errorComponent:e,errorStyles:r,errorScripts:t,children:n}){let o=(0,u.useUntrackedPathname)();return e?(0,i.jsx)(y,{pathname:o,errorComponent:e,errorStyles:r,errorScripts:t,children:n}):(0,i.jsx)(i.Fragment,{children:n})}("function"==typeof t.default||"object"==typeof t.default&&null!==t.default)&&void 0===t.default.__esModule&&(Object.defineProperty(t.default,"__esModule",{value:!0}),Object.assign(t.default,t),r.exports=t.default)}
  if (r && r.exports !== undefined && r.exports !== __out) {
    __out.__moduleExport = r.exports;
  }
};

registerFactory(972383, (__out) => __factory(__out));
