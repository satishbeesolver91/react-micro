import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const clientDir = path.join(rootDir, "dist", "client");
const serverEntry = path.join(rootDir, "dist", "server", "entry-server.mjs");
const template = await readFile(path.join(clientDir, "index.html"), "utf8");
const { render, staticRoutes } = await import(pathToFileURL(serverEntry).href);

for (const route of staticRoutes) {
  const { appHtml, headTags } = render(route);
  const html = template
    .replace("<!--app-head-->", headTags)
    .replace("<!--app-html-->", appHtml);
  const outputPath =
    route === "/"
      ? path.join(clientDir, "index.html")
      : path.join(clientDir, route.slice(1), "index.html");

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, html, "utf8");
}
