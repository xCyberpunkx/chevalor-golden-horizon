import { cp, mkdir, readFile, rm, stat } from "node:fs/promises";
import { resolve } from "node:path";

// Only the public, prerendered client files belong on shared hosting.
const candidates = [".output/public", "dist/client", "dist"];
let source;
for (const candidate of candidates) {
  try {
    const html = await readFile(resolve(candidate, "index.html"), "utf8");
    if (html.includes("Nous construisons votre")) {
      source = candidate;
      break;
    }
  } catch {
    // Build output paths vary between supported config versions.
  }
}
if (!source) throw new Error("The production build did not generate the French homepage.");
if (source !== "dist") {
  const staging = resolve(".static-export");
  await rm(staging, { recursive: true, force: true });
  await mkdir(staging, { recursive: true });
  await cp(source, staging, { recursive: true });
  await rm("dist", { recursive: true, force: true });
  await cp(staging, "dist", { recursive: true });
  await rm(staging, { recursive: true, force: true });
}
for (const asset of ["index.html", "site.css", "chevalor-logo.png", "favicon.png"]) {
  await stat(resolve("dist", asset));
}
console.log("Static website ready in dist. Upload its contents to your hosting web root.");