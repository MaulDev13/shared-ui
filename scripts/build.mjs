// Builds dist/ from css/ and js/. No dependencies.
// Usage: node scripts/build.mjs   (or: npm run build)
//
// dist/shared-ui.css       readable bundle, one titled section per source file, no @imports
// dist/shared-ui.min.css   same CSS, minified (use this in production)
// dist/shared-ui.js        the script, with a version banner
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => readFileSync(join(root, p), "utf8").trim();

// Order matters: tokens first, then base, then themes (override tokens), then components.
const sources = [
	"tokens", "themes", "base",
	"components/button", "components/card", "components/tag", "components/form",
	"components/table", "components/alert", "components/navbar", "components/avatar",
	"components/link", "components/accordion", "components/quote", "components/footer",
	"components/loading",
];

const { version } = JSON.parse(read("package.json"));
const banner = `/*! shared-ui v${version} | MIT License | https://github.com/MaulDev13/shared-ui */`;

// Readable bundle: banner, then each file under a titled divider.
const rule = "=".repeat(60);
const sections = sources.map((name) => {
	const title = `css/${name}.css`;
	return `/* ${rule}\n   ${title}\n   ${rule} */\n\n${read(title)}`;
});
const css = `${banner}\n\n${sections.join("\n\n\n")}\n`;

// Minified: strip comments, collapse whitespace around { } ; , and after ':'.
// Spaces around ">" and inside calc() are kept.
const min = sources.map((name) => read(`css/${name}.css`)).join("\n")
	.replace(/\/\*[\s\S]*?\*\//g, "")
	.replace(/\s+/g, " ")
	.replace(/\s*([{};,])\s*/g, "$1")
	.replace(/:\s+/g, ":")
	.replace(/;}/g, "}")
	.trim();

mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist", "shared-ui.css"), css);
writeFileSync(join(root, "dist", "shared-ui.min.css"), `${banner}\n${min}\n`);
writeFileSync(join(root, "dist", "shared-ui.js"), `${banner}\n${read("js/shared-ui.js")}\n`);

console.log("Built dist/shared-ui.css, dist/shared-ui.min.css, dist/shared-ui.js");

// --release: also freeze a copy in releases/v<version>/ so sites can pin it (served by GitHub Pages).
// Refuses to overwrite an existing release: bump "version" in package.json first.
if (process.argv.includes("--release")) {
	const dir = join(root, "releases", `v${version}`);
	if (existsSync(dir)) {
		console.error(`releases/v${version} already exists. Bump "version" in package.json.`);
		process.exit(1);
	}
	mkdirSync(dir, { recursive: true });
	for (const f of ["shared-ui.css", "shared-ui.min.css", "shared-ui.js"]) {
		copyFileSync(join(root, "dist", f), join(dir, f));
	}
	console.log(`Froze releases/v${version}/`);
}
