#!/usr/bin/env node
/**
 * scripts/audit-json-type-drift.mjs
 *
 * Pure Node ESM zero-dependency cross-element JSON type-drift audit.
 *
 * Walks every JSON bundle in a directory (default: web/public/data/) and records
 * the JSON type (string | number | boolean | null | array | object) observed at
 * every structural path, where array elements collapse onto a shared `[]`
 * segment (e.g. `claims[].source_ids[]`). Any path observed with more than one
 * non-null JSON type across sibling elements is a type drift (e.g. `level` being
 * a number in one layer and a string in another, or a list mixing strings and
 * objects). `null` is treated as the explicit nullable marker of a `T | null`
 * field (as declared in web/src/types/data.ts) and is reported separately as a
 * nullable path rather than as drift; a path that is *only* ever null is fine.
 *
 * Usage:
 *   node scripts/audit-json-type-drift.mjs [dir] [--expect N]
 *
 * Prints `JSON_TYPE_DRIFT_COUNT: <n>` and exits 1 when n > 0 (or when the
 * number of audited bundles differs from --expect).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function jsonType(v) {
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  return typeof v;
}

export function auditValue(root) {
  const pathTypes = new Map();
  const record = (p, t) => {
    let s = pathTypes.get(p);
    if (!s) pathTypes.set(p, (s = new Map()));
    s.set(t, (s.get(t) || 0) + 1);
  };
  const stack = [[root, "$"]];
  while (stack.length) {
    const [v, p] = stack.pop();
    const t = jsonType(v);
    record(p, t);
    if (t === "array") {
      for (const el of v) stack.push([el, `${p}[]`]);
    } else if (t === "object") {
      for (const [k, child] of Object.entries(v)) stack.push([child, `${p}.${k}`]);
    }
  }
  const drifts = [];
  const nullable = [];
  for (const [p, types] of pathTypes) {
    const nonNull = [...types.keys()].filter((t) => t !== "null");
    if (nonNull.length > 1) drifts.push({ path: p, types: Object.fromEntries(types) });
    else if (types.has("null") && nonNull.length === 1) {
      nullable.push({ path: p, types: Object.fromEntries(types) });
    }
  }
  return { pathCount: pathTypes.size, drifts, nullable };
}

export function auditDirectory(dir) {
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .sort();
  const results = files.map((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), "utf8"));
    return { file, ...auditValue(data) };
  });
  const driftCount = results.reduce((n, r) => n + r.drifts.length, 0);
  const nullableCount = results.reduce((n, r) => n + r.nullable.length, 0);
  return { files, results, driftCount, nullableCount };
}

function main() {
  const args = process.argv.slice(2);
  const expectIdx = args.indexOf("--expect");
  const expected = expectIdx >= 0 ? Number(args[expectIdx + 1]) : null;
  const positional = args.filter((a, i) => !a.startsWith("--") && (expectIdx < 0 || i !== expectIdx + 1));
  const dir = path.resolve(ROOT, positional[0] || "web/public/data");

  const verbose = args.includes("--verbose");
  const { files, results, driftCount, nullableCount } = auditDirectory(dir);
  console.log(`[audit:json] Cross-element type-drift audit of ${path.relative(ROOT, dir)}/ (${files.length} bundles)`);
  for (const r of results) {
    const status = r.drifts.length === 0 ? "OK" : `${r.drifts.length} DRIFT(S)`;
    console.log(
      `  ${r.file.padEnd(24)} ${String(r.pathCount).padStart(5)} paths  ${String(r.nullable.length).padStart(2)} nullable  ${status}`
    );
    for (const d of r.drifts.slice(0, 25)) {
      console.log(`      DRIFT ${d.path} -> ${JSON.stringify(d.types)}`);
    }
    if (verbose) {
      for (const d of r.nullable) console.log(`      nullable ${d.path} -> ${JSON.stringify(d.types)}`);
    }
  }
  console.log(`JSON_BUNDLE_COUNT: ${files.length}`);
  console.log(`JSON_NULLABLE_PATH_COUNT: ${nullableCount}`);
  console.log(`JSON_TYPE_DRIFT_COUNT: ${driftCount}`);
  let ok = driftCount === 0;
  if (expected !== null && files.length !== expected) {
    console.error(`[audit:json] Expected ${expected} bundles but found ${files.length}`);
    ok = false;
  }
  process.exit(ok ? 0 : 1);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
