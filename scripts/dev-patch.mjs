// Disables the Next.js dev cross-origin request block so the dev server accepts
// any Host header. The sandbox preview reaches this server through external
// hostnames that change per session, and Next 16 otherwise blocks the HMR
// websocket for unknown origins, which stalls client hydration.
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const file = join(
  process.cwd(),
  "node_modules",
  "next",
  "dist",
  "server",
  "lib",
  "router-utils",
  "block-cross-site-dev.js"
);

const marker = "return false; /* flux: allow any dev origin */";
const anchor = "const blockCrossSiteDEV = (req, res, allowedDevOrigins, hostname)=>{";

let source = readFileSync(file, "utf8");
if (source.includes(marker)) {
  process.exit(0);
}
if (!source.includes(anchor)) {
  console.error("dev-patch: anchor not found, nothing patched");
  process.exit(0);
}
source = source.replace(anchor, `${anchor}\n    ${marker}`);
writeFileSync(file, source);
console.log("dev-patch: cross-origin dev block disabled");
