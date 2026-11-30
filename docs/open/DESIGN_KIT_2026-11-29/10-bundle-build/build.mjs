import { build } from "/app/node_modules/.pnpm/esbuild@0.25.10/node_modules/esbuild/lib/main.js";
import fs from "node:fs";
const W = "/w";
const alias = {
  plugin: {
    name: "ds-alias",
    setup(b) {
      b.onResolve({ filter: /^react$/ }, () => ({ path: `${W}/shims/react.js` }));
      b.onResolve({ filter: /^react-dom(\/client)?$/ }, () => ({ path: `${W}/shims/react-dom.js` }));
      b.onResolve({ filter: /^react\/jsx(-dev)?-runtime$/ }, () => ({ path: `${W}/shims/jsx-runtime.js` }));
      b.onResolve({ filter: /SurfaceRouter$/ }, (a) => a.importer.includes("/shims/") ? undefined : ({ path: `${W}/shims/router.tsx` }));
      b.onResolve({ filter: /TurnstileField$/ }, () => ({ path: `${W}/shims/turnstile.tsx` }));
      b.onResolve({ filter: /^@elkdonis\/utils\/(.+)$/ }, (a) => ({ path: `/app/packages/utils/src/${a.path.split("/").pop()}.ts` }));
      b.onResolve({ filter: /^@elkdonis\/utils$/ }, () => ({ path: `/app/packages/utils/src/index.ts` }));
      b.onResolve({ filter: /^@elkdonis\/cms-ui\/offer-surface$/ }, () => ({ path: `/app/packages/cms-ui/src/offer-surface/index.ts` }));
      b.onResolve({ filter: /^@elkdonis\/cms-ui\/surface$/ }, () => ({ path: `/app/packages/cms-ui/src/surface/index.ts` }));
      b.onResolve({ filter: /^@elkdonis\/cms-ui\/offer-templates\/(.+)$/ }, (a) => ({ path: `/app/packages/cms-ui/src/offer-surface/templates/${a.path.split("/").pop()}.tsx` }));
      b.onResolve({ filter: /\.css$/ }, (a) => ({ path: a.path, external: true }));
    },
  },
};
const r = await build({
  entryPoints: [`${W}/src/entry.tsx`],
  bundle: true,
  format: "iife",
  platform: "browser",
  target: "es2019",
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  minify: true,
  keepNames: true,
  legalComments: "none",
  charset: "utf8",
  metafile: true,
  outfile: `${W}/out/bundle.body.js`,
  plugins: [alias.plugin],
  logLevel: "warning",
});
fs.writeFileSync(`${W}/out/meta.json`, JSON.stringify(r.metafile));
const inputs = Object.keys(r.metafile.inputs);
console.log("inputs:", inputs.length);
console.log(inputs.filter((p) => !p.includes("/offer-surface/") ).join("\n"));
