import { cp, mkdir, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist/client/assets", { recursive: true });
await mkdir("dist/server", { recursive: true });

await Promise.all([
  cp("index.html", "dist/client/index.html"),
  cp("styles.css", "dist/client/styles.css"),
  cp("script.js", "dist/client/script.js"),
  cp("assets", "dist/client/assets", { recursive: true }),
  cp("src/worker.js", "dist/server/index.js"),
]);

try {
  await cp("public", "dist/client", { recursive: true });
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

console.log("Portfolio build complete: dist/client + dist/server");
