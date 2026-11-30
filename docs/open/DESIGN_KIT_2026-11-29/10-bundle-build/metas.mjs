import { build } from "/app/node_modules/.pnpm/esbuild@0.25.10/node_modules/esbuild/lib/main.js";
import fs from "node:fs";
import { createRequire } from "node:module";
await build({ entryPoints: ["/w/src/metas.ts"], bundle: true, format: "cjs", platform: "node", outfile: "/w/out/metas.cjs", logLevel: "warning" });
const m = createRequire(import.meta.url)("/w/out/metas.cjs");
fs.writeFileSync("/w/out/metas.json", JSON.stringify(m.out, null, 1));
console.log(m.out.metas.length);
