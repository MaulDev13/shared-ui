// Bundles css/ into dist/generalui.css (+ .min.css) with no @imports, and copies the JS.
// Usage: node scripts/build.mjs   (no dependencies)
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const files = [
	"tokens", "base",
	"components/button", "components/card", "components/tag", "components/form",
	"components/table", "components/alert", "components/navbar", "components/avatar",
	"components/link", "components/accordion", "components/loading",
].map((f) => join(root, "css", f + ".css"));

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const banner = `/*! GeneralUI v${pkg.version} | MIT License */\n`;

const css = files.map((f) => readFileSync(f, "utf8").trim()).join("\n\n") + "\n";

// Conservative minifier: strips comments and collapses whitespace around { } ; , and after ':'.
// Spaces around ">" and inside calc() are left alone.
const min = css
	.replace(/\/\*[\s\S]*?\*\//g, "")
	.replace(/\s+/g, " ")
	.replace(/\s*([{};,])\s*/g, "$1")
	.replace(/:\s+/g, ":")
	.replace(/;}/g, "}")
	.trim();

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "generalui.css"), banner + css);
writeFileSync(join(root, "dist", "generalui.min.css"), banner + min + "\n");
copyFileSync(join(root, "js", "generalui.js"), join(root, "dist", "generalui.js"));
console.log("Built dist/generalui.css, dist/generalui.min.css, dist/generalui.js");
