/**
 * Compiles and runs scripts/check-i18n.ts without a TS runtime, mapping the
 * project's "@/*" import alias onto the emitted output.
 *
 * Usage: node scripts/run-check-i18n.js
 */
const { execFileSync } = require("node:child_process");
const Module = require("node:module");
const path = require("node:path");

const root = path.join(__dirname, "..");
const outDir = path.join(root, ".tmp", "out");

execFileSync("npx", ["tsc", "-p", path.join(__dirname, "tsconfig.check.json")], {
  cwd: root,
  stdio: "inherit",
});

const resolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, ...rest) {
  const mapped = request.startsWith("@/") ? path.join(outDir, "src", request.slice(2)) : request;
  return resolveFilename.call(this, mapped, ...rest);
};

require(path.join(outDir, "scripts", "check-i18n.js"));
