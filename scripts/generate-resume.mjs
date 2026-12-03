/**
 * Generates public/resume.pdf from scripts/resume.html.
 *
 * Uses a headless Chrome/Edge install to print the HTML resume to PDF, so the
 * resume stays editable as plain HTML (see scripts/resume.html).
 *
 * Usage:
 *   npm run generate:resume
 *   node scripts/generate-resume.mjs [--out path/to/resume.pdf] [--html path/to/resume.html]
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(scriptDir, "..");

const args = process.argv.slice(2);
const readArg = (flag, fallback) => {
  const index = args.indexOf(flag);
  return index !== -1 && args[index + 1] ? args[index + 1] : fallback;
};

const htmlPath = path.resolve(readArg("--html", path.join(scriptDir, "resume.html")));
const outPath = path.resolve(readArg("--out", path.join(projectRoot, "public", "resume.pdf")));

const BROWSER_CANDIDATES = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
];

const browserPath = BROWSER_CANDIDATES.find((candidate) => existsSync(candidate));

if (!browserPath) {
  console.error(
    "No Chrome or Edge installation found. Install Google Chrome or Microsoft Edge, " +
      "or generate the PDF manually from scripts/resume.html.",
  );
  process.exit(1);
}

if (!existsSync(htmlPath)) {
  console.error(`Resume source not found: ${htmlPath}`);
  process.exit(1);
}

const profileDir = mkdtempSync(path.join(tmpdir(), "resume-pdf-"));
const htmlUrl = `file:///${htmlPath.replace(/\\/g, "/")}`;

try {
  execFileSync(
    browserPath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--no-pdf-header-footer",
      "--virtual-time-budget=15000",
      `--user-data-dir=${profileDir}`,
      `--print-to-pdf=${outPath}`,
      htmlUrl,
    ],
    { stdio: "inherit" },
  );
} finally {
  rmSync(profileDir, { recursive: true, force: true });
}

if (!existsSync(outPath)) {
  console.error(`PDF was not created at ${outPath}`);
  process.exit(1);
}

console.log(`Resume PDF written to ${outPath}`);
