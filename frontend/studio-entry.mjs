import { readFile, rename, writeFile } from "node:fs/promises";

await rename("dist/index.html", "dist/analytics.html");
const studio = await readFile("../index.html", "utf8");
await writeFile("dist/index.html", studio.replace("<html ", "<html data-full-stack "));
