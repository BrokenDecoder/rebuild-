// The turbopack module context, reimplemented faithfully for browser ESM.
//
// Critical detail: the shipped runtime instantiates a module the first time
// something *requires* it, not when the chunk is parsed. Modules here form
// cycles (620896 <-> 754069, 350740 <-> react internals), and eager ESM
// evaluation would hand the first module an empty namespace.
//
// So every emitted file only *registers a factory*. Nothing runs until a
// consumer asks for the module. That is what makes cycles behave the way they
// do on the real site.
//
// Interface used by the shipped factories:
//   ctx.i(id) / ctx.r(id)   require a module  -> exports object (instantiate on demand)
//   ctx.n(ns)               assign namespace object
//   ctx.v(value)            assign the whole exports object (function or map)
//   ctx.s([name, tag, value, ...])   declare named exports
//   ctx.e                   alias of ctx.s / ctx.v
//   ctx.A(id)               lazy module protocol: the exported function is
//                           called with a require callback
//   ctx.l(path)             chunk load (no-op: everything is already here)
//   ctx.g                   globalThis

const factories = new Map();   // id -> (ctx) => void
const instances = new Map();   // id -> exports object

export function registerFactory(id, factory) {
  factories.set(id, factory);
}

export function hasModule(id) {
  return factories.has(id) || instances.has(id);
}

/**
 * Wrap CommonJS exports the way turbopack does: the value is reachable both
 * as the namespace itself (`ns.useState`) and through `ns.default`.
 */
function asNamespace(value) {
  if (value === null || (typeof value !== "object" && typeof value !== "function")) {
    return { default: value };
  }
  return new Proxy(value, {
    get(target, key, receiver) {
      if (key === "default") return target;
      if (key === "__esModule") return true;
      return Reflect.get(target, key, receiver);
    },
    has(target, key) {
      return key === "default" || Reflect.has(target, key);
    },
  });
}

/** Instantiate (once) and return the exports object for a module id. */
export function requireModule(id) {
  if (instances.has(id)) return instances.get(id);
  const factory = factories.get(id);
  if (!factory) {
    throw new Error(`module ${id} is not registered`);
  }
  const out = {};
  instances.set(id, out);
  try {
    factory(out);
  } catch (err) {
    instances.delete(id);
    throw err;
  }
  // CommonJS modules reassign module.exports; that value replaces the
  // namespace entirely and is exposed through both direct and `.default`
  // access, the way the turbopack runtime does it.
  if (out.__moduleExport !== undefined) {
    const ns = asNamespace(out.__moduleExport);
    instances.set(id, ns);
    return ns;
  }

  // CSS module maps are consumed as `styles.default.className`, so mirror the
  // object onto `default` for factories that wrote their map with ctx.v().
  if (Object.keys(out).length > 0 && out.default === undefined) {
    Object.defineProperty(out, "default", {
      value: out,
      enumerable: false,
      configurable: true,
    });
  }
  return out;
}

export function makeCtx(id, out) {
  const ctx = {
    i(moduleId) {
      return requireModule(moduleId);
    },
    r(moduleId) {
      return requireModule(moduleId);
    },
    n(ns) {
      if (ns && typeof ns === "object") Object.assign(out, ns);
      return out;
    },
    v(value) {
      if (typeof value === "function") {
        out.__moduleExport = value;
      } else if (value && typeof value === "object") {
        Object.assign(out, value);
      }
      return out;
    },
    s(payload) {
      if (!Array.isArray(payload)) return out;
      for (let i = 0; i < payload.length; i += 3) {
        const name = payload[i];
        const value = payload[i + 2];
        if (typeof name === "string") out[name] = value;
      }
      return out;
    },
    e(payload) {
      return Array.isArray(payload) ? ctx.s(payload) : ctx.v(payload);
    },
    A(moduleId) {
      const exp = requireModule(moduleId);
      if (typeof exp !== "function") return Promise.resolve(exp);
      const result = exp((requested) => requireModule(requested));
      return result && typeof result.then === "function"
        ? result
        : Promise.resolve(result);
    },
    l() {
      return Promise.resolve();
    },
    get g() {
      return globalThis;
    },
  };
  return ctx;
}
