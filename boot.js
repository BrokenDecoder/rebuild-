// Boot the reconstructed page: register every factory, start Lenis, mount Voyage.
//
// The original was a Next.js server component rendering the client component
// in module 39687. We create the same #root, give the document Lenis smooth
// scrolling, then render the shipped component into it.

import { requireModule } from "/esm/__ctx.js";
import "/esm/all.js";
import Lenis from "/esm/vendor/lenis.js";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// One smoothing layer, owned by Lenis. Module 636682 was patched to read its
// scroll position from here instead of re-smoothing the raw window scroll.
let lenis = null;
if (!reduceMotion) {
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 1.4,
    syncTouch: false,
  });

  const raf = (time) => {
    lenis.raf(time);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);
}
globalThis.__lenis = lenis;

const status = document.createElement("div");
status.id = "boot-status";
status.setAttribute("role", "status");
status.textContent = "booting";
status.style.cssText = "position:fixed;left:-9999px;top:0;font:12px monospace;pointer-events:none";
document.body.appendChild(status);

function fail(err) {
  status.textContent = "error: " + (err && err.message ? err.message : String(err));
  status.style.cssText =
    "position:fixed;left:16px;bottom:16px;z-index:9999;font:12px/1.5 monospace;" +
    "color:#ff8f85;background:#1b1b1e;border:1px solid #3a3a40;border-radius:8px;" +
    "padding:10px 14px;max-width:70ch;white-space:pre-wrap";
  console.error("[boot]", err);
  document.documentElement.dataset.boot = "error";
}

window.addEventListener("error", (e) => fail(e.error || e.message));
window.addEventListener("unhandledrejection", (e) => fail(e.reason));

try {
  // react (350740) and react-dom/client (620896) must exist before the page
  const React = requireModule(350740);
  const reactDom = requireModule(146480);
  const createRoot = reactDom.createRoot ?? reactDom.default?.createRoot;
  const page = requireModule(39687);
  const Voyage = page.Voyage ?? page.__moduleExport ?? page.default;

  if (!Voyage) throw new Error("Voyage export not found on module 39687");

  createRoot(document.getElementById("root")).render(React.createElement(Voyage));
  status.textContent = "mounted";
  document.documentElement.dataset.boot = "mounted";
  document.documentElement.dataset.lenis = lenis ? "on" : "off";
} catch (err) {
  fail(err);
}
