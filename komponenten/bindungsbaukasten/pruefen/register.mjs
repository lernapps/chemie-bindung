import { registerHooks } from "node:module";
registerHooks({
  resolve: (name, context, next) =>
    name === "vite-plus/test" ? { url: new URL("./shim.mjs", import.meta.url).href, shortCircuit: true } : next(name, context),
});
