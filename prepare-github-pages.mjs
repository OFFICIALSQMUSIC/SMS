import { copyFile, access } from "node:fs/promises";
import path from "node:path";

const output = path.resolve("build/client");
const index = path.join(output, "index.html");
const fallback = path.join(output, "404.html");

await access(index);
await copyFile(index, fallback);
console.log("GitHub Pages fallback created: build/client/404.html");
