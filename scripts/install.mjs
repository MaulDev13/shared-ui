#!/usr/bin/env node
// Installs or updates shared-ui in the project in the current folder. No dependencies.
//
//   npx github:MaulDev13/shared-ui#main [options]      from any project (pick the branch after #)
//   node scripts/install.mjs <project> [options]        from a clone of this repo
//
//   --palette <name>  teal (default) | ocean | rose
//   --dir <path>      folder inside the project (default: vendor/shared-ui)
//   --no-agents       do not add the shared-ui block to the project's AGENTS.md
//
// Run the same command again to update. It overwrites <dir>/ and the marked AGENTS.md block only.
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, dirname, resolve, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const PALETTES = ["teal", "ocean", "rose"];
const START = "<!-- shared-ui:start -->";
const END = "<!-- shared-ui:end -->";
const kit = join(dirname(fileURLToPath(import.meta.url)), "..");

function fail(msg) {
	console.error(`Error: ${msg}`);
	process.exit(1);
}

// ---- options ----
const o = { target: ".", dir: "vendor/shared-ui", palette: "teal", agents: true };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
	const a = argv[i];
	if (a === "--palette") o.palette = argv[++i];
	else if (a === "--dir") o.dir = argv[++i];
	else if (a === "--no-agents") o.agents = false;
	else if (a.startsWith("-")) fail(`Unknown option ${a}. Options: --palette, --dir, --no-agents.`);
	else o.target = a;
}

if (!PALETTES.includes(o.palette)) fail(`Unknown palette "${o.palette}". Choose: ${PALETTES.join(", ")}.`);
if (!o.dir || isAbsolute(o.dir) || o.dir.split(/[\\/]/).includes("..")) fail(`--dir must be a relative path inside the project (got "${o.dir}").`);

const target = resolve(o.target);
if (!existsSync(target) || !statSync(target).isDirectory()) fail(`Project folder not found: ${target}`);
if (target === resolve(kit)) fail("This is the shared-ui repo itself. Run the command from the project that should use the kit.");

const dir = o.dir.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
const read = (p) => readFileSync(join(kit, p), "utf8");
const { version } = JSON.parse(read("package.json"));

// ---- 1. the kit ----
const out = join(target, dir);
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "shared-ui.min.css"), read("dist/shared-ui.min.css"));
writeFileSync(join(out, "shared-ui.js"), read("dist/shared-ui.js"));

// ---- 2. head snippet ----
const flags = (o.palette !== "teal" ? ` --palette ${o.palette}` : "") + (dir !== "vendor/shared-ui" ? ` --dir ${dir}` : "") + (o.agents ? "" : " --no-agents");
const update = `npx github:MaulDev13/shared-ui#main${flags}`;
const rootTag = o.palette === "teal" ? `<html lang="en">` : `<html lang="en" data-palette="${o.palette}">`;
const head = `${rootTag}

<!-- inside <head>, in this order (adjust the paths if the site is not served from "/") -->
<script>try{var t=localStorage.getItem("shared-ui-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>
<link rel="stylesheet" href="/${dir}/shared-ui.min.css">
<!-- your site CSS goes here, after the kit -->
<script src="/${dir}/shared-ui.js" defer></script>
`;
writeFileSync(join(out, "head.html"), head);
writeFileSync(join(out, "README.txt"), `shared-ui v${version}, copied ${new Date().toISOString().slice(0, 10)}. Do not edit these files.
Source: https://github.com/MaulDev13/shared-ui
Update: ${update}   (replace "main" with the branch you use)
`);

// ---- 3. AGENTS.md block ----
let agents = "skipped";
if (o.agents) {
	const palette = o.palette === "teal" ? "teal (no `data-palette` attribute)" : `${o.palette} (\`<html data-palette="${o.palette}">\`)`;
	const body = read("templates/site-agents.md").trim()
		.replace(/\{\{DIR\}\}/g, dir)
		.replace(/\{\{PALETTE\}\}/g, palette)
		.replace(/\{\{UPDATE\}\}/g, update);
	const block = `${START}\n${body}\n${END}\n`;
	const file = join(target, "AGENTS.md");
	const txt = existsSync(file) ? readFileSync(file, "utf8") : "";
	const s = txt.indexOf(START), e = txt.indexOf(END);
	if (s !== -1 && e > s) {
		writeFileSync(file, txt.slice(0, s) + block + txt.slice(e + END.length).replace(/^\r?\n/, ""));
		agents = "updated";
	} else {
		writeFileSync(file, (txt ? txt.replace(/\s+$/, "") + "\n\n" : "# AGENTS.md\n\n") + block);
		agents = txt ? "added" : "created";
	}
}

console.log(`shared-ui v${version} installed in ${target}
  files:     ${dir}/shared-ui.min.css, shared-ui.js, head.html, README.txt
  palette:   ${o.palette}
  AGENTS.md: ${agents}
  update:    ${update}

Add this to every page (also saved in ${dir}/head.html):

${head}`);
