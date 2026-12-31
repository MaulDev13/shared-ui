// Installs shared-ui into another project. No dependencies, needs Node 18+.
//
//   node scripts/install.mjs [target] [options]
//
//   target            project folder (default: current folder)
//   --dir <path>      where to put the files inside the project (default: vendor/shared-ui)
//   --palette <name>  teal (default) | ocean | rose. Used in the printed snippet and in AGENTS.md
//   --no-agents       do not add/update the shared-ui block in the project's AGENTS.md
//   --remote          download from GitHub instead of using this clone
//   --ref <branch>    GitHub branch for --remote (default: main)
//
// It writes (re-running updates them):
//   <dir>/shared-ui.min.css, <dir>/shared-ui.js     the kit
//   <dir>/head.html                                  the <head> snippet to paste or include
//   <dir>/README.txt                                 "do not edit" note
//   AGENTS.md                                        a marked block that keeps the site on the shared palette
//
// Run from outside a clone (it then downloads automatically):
//   PowerShell: iwr https://raw.githubusercontent.com/MaulDev13/shared-ui/main/scripts/install.mjs -OutFile $env:TEMP\shared-ui-install.mjs; node $env:TEMP\shared-ui-install.mjs .
//   bash:       curl -fsSL https://raw.githubusercontent.com/MaulDev13/shared-ui/main/scripts/install.mjs -o /tmp/shared-ui-install.mjs && node /tmp/shared-ui-install.mjs .
import { existsSync, mkdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, dirname, resolve, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const RAW = "https://raw.githubusercontent.com/MaulDev13/shared-ui";
const PALETTES = ["teal", "ocean", "rose"];
const START = "<!-- shared-ui:start -->";
const END = "<!-- shared-ui:end -->";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

function fail(msg) {
	console.error(`\nError: ${msg}`);
	process.exit(1);
}

// ---- arguments ----
const o = { target: ".", dir: "vendor/shared-ui", palette: "teal", agents: true, remote: false, ref: "main" };
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i++) {
	const a = argv[i];
	if (a === "--dir") o.dir = argv[++i];
	else if (a === "--palette") o.palette = argv[++i];
	else if (a === "--ref") o.ref = argv[++i];
	else if (a === "--no-agents") o.agents = false;
	else if (a === "--remote") o.remote = true;
	else if (a === "-h" || a === "--help") { console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 19).map((l) => l.replace(/^\/\/ ?/, "")).join("\n")); process.exit(0); }
	else if (a.startsWith("-")) fail(`Unknown option ${a}. Use --help.`);
	else o.target = a;
}

if (!PALETTES.includes(o.palette)) fail(`Unknown palette "${o.palette}". Choose: ${PALETTES.join(", ")}.`);
if (!o.dir || isAbsolute(o.dir) || o.dir.split(/[\\/]/).includes("..")) fail(`--dir must be a relative path inside the project (got "${o.dir}").`);

const target = resolve(o.target);
if (!existsSync(target) || !statSync(target).isDirectory()) fail(`Target folder not found: ${target}`);
if (resolve(target) === resolve(root)) fail("The target is the shared-ui repo itself. Point it at the project that should use the kit.");

// ---- source: this clone if it has the built files, otherwise GitHub ----
const hasClone = existsSync(join(root, "css", "tokens.css")) && existsSync(join(root, "dist", "shared-ui.min.css"));
const useLocal = hasClone && !o.remote;

async function get(path) {
	if (useLocal) return readFileSync(join(root, path), "utf8");
	if (typeof fetch !== "function") fail("Downloading needs Node 18 or newer.");
	const url = `${RAW}/${o.ref}/${path}`;
	let res;
	try { res = await fetch(url); } catch (e) { fail(`Could not reach ${url} (${e.message}).`); }
	if (!res.ok) fail(`Could not download ${url} (HTTP ${res.status}). Is the repo public and the file pushed to "${o.ref}"?`);
	return await res.text();
}

// Fetch everything first, so a failed download leaves the project untouched
const css = await get("dist/shared-ui.min.css");
const js = await get("dist/shared-ui.js");
const tplRaw = o.agents ? await get("templates/site-agents.md") : "";

const dirUrl = "/" + o.dir.replace(/\\/g, "/").replace(/^\/+|\/+$/g, "");
const outDir = join(target, o.dir);
mkdirSync(outDir, { recursive: true });

// ---- 1. the kit ----
writeFileSync(join(outDir, "shared-ui.min.css"), css);
writeFileSync(join(outDir, "shared-ui.js"), js);

// ---- 2. head snippet ----
const rootTag = o.palette === "teal" ? `<html lang="en">` : `<html lang="en" data-palette="${o.palette}">`;
const head = `<!-- shared-ui: root tag (palette: ${o.palette}) -->
${rootTag}

<!-- shared-ui: paste inside <head>, in this order. Adjust the paths if the site is not served from "/". -->
<script>try{var t=localStorage.getItem("shared-ui-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>
<link rel="stylesheet" href="${dirUrl}/shared-ui.min.css">
<!-- your own site CSS goes here, AFTER the kit -->
<script src="${dirUrl}/shared-ui.js" defer></script>
`;
writeFileSync(join(outDir, "head.html"), head);

// ---- 3. do-not-edit note ----
writeFileSync(join(outDir, "README.txt"), `shared-ui (vendored copy). Do not edit these files.
Source: https://github.com/MaulDev13/shared-ui
Installed: ${new Date().toISOString().slice(0, 10)} from ${useLocal ? "a local clone" : "GitHub (" + o.ref + ")"}
Update: run the shared-ui install script again for this project. It overwrites this folder.
Need a change? Make it in shared-ui, then re-install.
`);

// ---- 4. AGENTS.md block ----
let agentsMsg = "skipped (--no-agents)";
if (o.agents) {
	const palText = o.palette === "teal" ? "teal (the default: no `data-palette` attribute)" : `${o.palette} (\`<html data-palette="${o.palette}">\`)`;
	const tpl = tplRaw.trim()
		.replace(/\{\{PALETTE\}\}/g, palText)
		.replace(/\{\{DIR\}\}/g, o.dir.replace(/\\/g, "/"));
	const block = `${START}\n${tpl}\n${END}\n`;
	const file = join(target, "AGENTS.md");
	if (!existsSync(file)) {
		writeFileSync(file, `# AGENTS.md\n\n${block}`);
		agentsMsg = "created AGENTS.md";
	} else {
		const txt = readFileSync(file, "utf8");
		const s = txt.indexOf(START), e = txt.indexOf(END);
		if (s !== -1 && e > s) {
			writeFileSync(file, txt.slice(0, s) + block + txt.slice(e + END.length).replace(/^\r?\n/, ""));
			agentsMsg = "updated the shared-ui block in AGENTS.md";
		} else {
			writeFileSync(file, txt.replace(/\s+$/, "") + `\n\n${block}`);
			agentsMsg = "appended the shared-ui block to AGENTS.md (your other text is untouched)";
		}
	}
}

// ---- report ----
console.log(`shared-ui installed in ${target}
  source   : ${useLocal ? "this clone (dist/)" : `GitHub ${o.ref}`}
  files    : ${o.dir}/shared-ui.min.css, shared-ui.js, head.html, README.txt
  palette  : ${o.palette}
  AGENTS.md: ${agentsMsg}

Next: add this to every page <head> (also saved in ${o.dir}/head.html):

${head}`);
