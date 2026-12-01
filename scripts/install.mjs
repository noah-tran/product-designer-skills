#!/usr/bin/env node
// product-designer-skills installer. One file, no dependencies, Node 18+.
//
//   node scripts/install.mjs check                       validate the repo
//   node scripts/install.mjs install <codex|antigravity|all> [--dir <path>] [--dry-run]
//   node scripts/install.mjs uninstall <codex|antigravity|all> [--dir <path>]
//   node scripts/install.mjs zip                         build claude.ai upload zips in dist/claude-ai/
//   node scripts/install.mjs where                       print target directories
//
// Nothing is ever deleted: an existing skill folder that differs is moved to
// ~/.product-designer-skills/backups/<agent>/<timestamp>/ before the new copy is written.

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PLUGIN_NAME = 'product-designer-skills';
const PLUGIN = path.join(ROOT, 'plugins', PLUGIN_NAME);
const SKILLS_SRC = path.join(PLUGIN, 'skills');
const SKILLS = ['product-designer', 'init', 'critique', 'audit', 'handoff'];
const HOME = os.homedir();
const BACKUP_ROOT = path.join(HOME, '.product-designer-skills', 'backups');

// Verified on the build machine; see README "Verified directories". Override with
// --dir, or PDS_CODEX_DIR / PDS_ANTIGRAVITY_DIR.
const TARGETS = {
  codex: {
    label: 'Codex',
    dir: process.env.PDS_CODEX_DIR || path.join(HOME, '.agents', 'skills'),
    verify: 'Start `codex`, run `/skills`, and check that the five skills are listed (restart Codex if not).',
  },
  antigravity: {
    label: 'Antigravity',
    dir: process.env.PDS_ANTIGRAVITY_DIR || path.join(HOME, '.gemini', 'config', 'skills'),
    verify: 'In the Antigravity CLI run `/skills reload` then `/skills`; in the app open Customizations > Installed.',
  },
};

// claude.ai accepts only these frontmatter keys in an uploaded SKILL.md.
const CLAUDE_AI_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);

// ---------- helpers ----------

const log = (...a) => console.log(...a);
const rel = (p) => path.relative(ROOT, p).split(path.sep).join('/');

function listFiles(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full, base));
    else if (entry.isFile()) out.push(path.relative(base, full).split(path.sep).join('/'));
  }
  return out.sort();
}

const hashFile = (file) => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');

function sameTree(a, b) {
  if (!fs.existsSync(a) || !fs.existsSync(b)) return false;
  const fa = listFiles(a);
  const fb = listFiles(b);
  if (fa.length !== fb.length || fa.some((f, i) => f !== fb[i])) return false;
  return fa.every((f) => hashFile(path.join(a, f)) === hashFile(path.join(b, f)));
}

function readFrontmatter(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  if (!text.startsWith('---\n')) return null;
  const end = text.indexOf('\n---', 4);
  if (end === -1) return null;
  const block = text.slice(4, end);
  const fields = {};
  for (const line of block.split('\n')) {
    const m = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (m) fields[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
  return { fields, block, body: text.slice(end + 4), lines: text.split('\n').length };
}

function moveToBackup(src, agent, stamp) {
  const dest = path.join(BACKUP_ROOT, agent, stamp, path.basename(src));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  try {
    fs.renameSync(src, dest);
  } catch {
    fs.cpSync(src, dest, { recursive: true });
    if (!sameTree(src, dest)) throw new Error(`Backup copy of ${src} did not verify; original left in place.`);
    fs.rmSync(src, { recursive: true }); // original is now safely in the backup
  }
  return dest;
}

const stampNow = () => new Date().toISOString().replace(/[:.]/g, '-');

// ---------- check ----------

function check({ quiet = false } = {}) {
  const errors = [];
  const warnings = [];

  const readJson = (p) => {
    try { return JSON.parse(fs.readFileSync(p, 'utf8')); }
    catch (e) { errors.push(`${rel(p)}: ${e.message}`); return null; }
  };

  const market = readJson(path.join(ROOT, '.claude-plugin', 'marketplace.json'));
  const plugin = readJson(path.join(PLUGIN, '.claude-plugin', 'plugin.json'));
  if (market) {
    if (!market.name || !market.owner?.name || !Array.isArray(market.plugins)) errors.push('marketplace.json: needs name, owner.name, plugins[]');
    const entry = market.plugins?.find((p) => p.name === PLUGIN_NAME);
    if (!entry) errors.push(`marketplace.json: no plugin entry named ${PLUGIN_NAME}`);
    else if (path.resolve(ROOT, entry.source) !== PLUGIN) errors.push(`marketplace.json: source ${entry.source} does not resolve to plugins/${PLUGIN_NAME}`);
  }
  if (plugin && plugin.name !== PLUGIN_NAME) errors.push(`plugin.json: name should be ${PLUGIN_NAME}`);

  for (const skill of SKILLS) {
    const dir = path.join(SKILLS_SRC, skill);
    const file = path.join(dir, 'SKILL.md');
    if (!fs.existsSync(file)) { errors.push(`${skill}: SKILL.md missing`); continue; }
    const fm = readFrontmatter(file);
    if (!fm) { errors.push(`${skill}: SKILL.md has no frontmatter`); continue; }
    if (fm.fields.name !== skill) errors.push(`${skill}: frontmatter name is "${fm.fields.name}", expected "${skill}"`);
    if (!fm.fields.description) errors.push(`${skill}: description missing`);
    else if (fm.fields.description.length > 1024) errors.push(`${skill}: description over 1024 characters (claude.ai limit)`);
    if (fm.lines > 200) warnings.push(`${skill}: SKILL.md has ${fm.lines} lines (target under about 200)`);
    // Every backticked references/... or assets/... path must exist inside the skill folder.
    for (const m of fm.body.matchAll(/`((?:references|assets)\/[A-Za-z0-9_.-]+\.md)`/g)) {
      if (!fs.existsSync(path.join(dir, m[1]))) errors.push(`${skill}: links to ${m[1]}, which does not exist`);
    }
  }

  // init carries its own copy of the templates so it works alone; copies must match.
  const coreAssets = path.join(SKILLS_SRC, 'product-designer', 'assets');
  const initAssets = path.join(SKILLS_SRC, 'init', 'assets');
  if (!sameTree(coreAssets, initAssets)) errors.push('init/assets differs from product-designer/assets; copy the templates again');

  const agentFile = path.join(PLUGIN, 'agents', 'design-reviewer.md');
  const agent = fs.existsSync(agentFile) ? readFrontmatter(agentFile) : null;
  if (!agent) errors.push('agents/design-reviewer.md missing or has no frontmatter');
  else {
    if (agent.fields.name !== 'design-reviewer' || !agent.fields.description) errors.push('design-reviewer: needs name and description');
    if (/\b(Write|Edit|Bash|NotebookEdit)\b/.test(agent.fields.tools || 'ALL')) errors.push('design-reviewer: tools must be read-only (e.g. Read, Grep, Glob)');
  }

  if (!quiet || errors.length) {
    for (const w of warnings) log(`warn  ${w}`);
    for (const e of errors) log(`error ${e}`);
    log(errors.length ? `check failed: ${errors.length} error(s)` : `check passed (${warnings.length} warning(s))`);
  }
  return errors.length === 0;
}

// ---------- install / uninstall ----------

function resolveTargets(name) {
  if (name === 'all') return Object.keys(TARGETS);
  if (TARGETS[name]) return [name];
  throw new Error(`Unknown agent "${name}". Use: ${Object.keys(TARGETS).join(', ')}, all`);
}

function install(agentName, { dir, dryRun }) {
  if (!check({ quiet: true })) process.exit(1);
  const stamp = stampNow();
  let ok = true;
  for (const agent of resolveTargets(agentName)) {
    const target = TARGETS[agent];
    const dest = dir ? path.resolve(dir) : target.dir;
    log(`\n${target.label}: ${dest}${dryRun ? ' (dry run)' : ''}`);
    if (!dryRun) fs.mkdirSync(dest, { recursive: true });
    for (const skill of SKILLS) {
      const src = path.join(SKILLS_SRC, skill);
      const out = path.join(dest, skill);
      if (sameTree(src, out)) { log(`  ${skill}: up to date`); continue; }
      if (dryRun) { log(`  ${skill}: would ${fs.existsSync(out) ? 'back up and replace' : 'install'}`); continue; }
      if (fs.existsSync(out)) log(`  ${skill}: previous copy moved to ${moveToBackup(out, agent, stamp)}`);
      fs.cpSync(src, out, { recursive: true });
      const verified = sameTree(src, out);
      ok &&= verified;
      log(`  ${skill}: ${verified ? 'installed, files verified' : 'INSTALLED BUT FILES DO NOT MATCH'}`);
    }
    log(`  Next: ${target.verify}`);
  }
  if (!ok) process.exit(1);
}

function uninstall(agentName, { dir }) {
  const stamp = stampNow();
  for (const agent of resolveTargets(agentName)) {
    const dest = dir ? path.resolve(dir) : TARGETS[agent].dir;
    log(`\n${TARGETS[agent].label}: ${dest}`);
    for (const skill of SKILLS) {
      const out = path.join(dest, skill);
      if (!fs.existsSync(out)) { log(`  ${skill}: not installed`); continue; }
      log(`  ${skill}: moved to ${moveToBackup(out, agent, stamp)}`);
    }
  }
}

// ---------- zip for claude.ai ----------

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) crc = CRC_TABLE[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return (crc ^ 0xffffffff) >>> 0;
}

function writeZip(entries, outFile) {
  const now = new Date();
  const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const date = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const comp = zlib.deflateRawSync(data);
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8); local.writeUInt16LE(time, 10); local.writeUInt16LE(date, 12);
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0); central.writeUInt16LE(20, 4); central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0x0800, 8); central.writeUInt16LE(8, 10); central.writeUInt16LE(time, 12);
    central.writeUInt16LE(date, 14); central.writeUInt32LE(crc, 16); central.writeUInt32LE(comp.length, 20);
    central.writeUInt32LE(data.length, 24); central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt32LE(offset, 42);
    locals.push(local, nameBuf, comp);
    centrals.push(central, nameBuf);
    offset += local.length + nameBuf.length + comp.length;
  }
  const cd = Buffer.concat(centrals);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cd.length, 12); end.writeUInt32LE(offset, 16);
  fs.writeFileSync(outFile, Buffer.concat([...locals, cd, end]));
}

// Keep only frontmatter keys claude.ai accepts (drops e.g. disable-model-invocation).
function claudeAiSkillMd(file) {
  const fm = readFrontmatter(file);
  const kept = [];
  let keep = true;
  for (const line of fm.block.split('\n')) {
    const m = line.match(/^([A-Za-z0-9_-]+):/);
    if (m) keep = CLAUDE_AI_KEYS.has(m[1]);
    if (keep) kept.push(line);
  }
  return Buffer.from(`---\n${kept.join('\n')}\n---${fm.body}`, 'utf8');
}

function zip() {
  if (!check({ quiet: true })) process.exit(1);
  const outDir = path.join(ROOT, 'dist', 'claude-ai');
  fs.mkdirSync(outDir, { recursive: true });
  for (const skill of SKILLS) {
    const dir = path.join(SKILLS_SRC, skill);
    const entries = listFiles(dir)
      .filter((f) => !f.startsWith('agents/')) // Codex-only metadata
      .map((f) => ({
        name: `${skill}/${f}`,
        data: f === 'SKILL.md' ? claudeAiSkillMd(path.join(dir, f)) : fs.readFileSync(path.join(dir, f)),
      }));
    const out = path.join(outDir, `${skill}.zip`);
    writeZip(entries, out);
    log(`${rel(out)}  (${entries.length} files, ${fs.statSync(out).size} bytes)`);
  }
  log('Upload each zip in the Skills section of claude.ai settings.');
}

// ---------- CLI ----------

function main() {
  const [cmd, arg, ...rest] = process.argv.slice(2);
  const opts = { dryRun: rest.includes('--dry-run') || arg === '--dry-run' };
  const dirIdx = rest.indexOf('--dir');
  if (dirIdx !== -1) opts.dir = rest[dirIdx + 1];
  if (opts.dir && arg === 'all') throw new Error('--dir works with one agent at a time');

  switch (cmd) {
    case 'check': process.exit(check() ? 0 : 1);
    case 'install': return install(arg || 'all', opts);
    case 'uninstall': return uninstall(arg || 'all', opts);
    case 'zip': return zip();
    case 'where':
      for (const [k, t] of Object.entries(TARGETS)) log(`${k.padEnd(12)} ${t.dir}`);
      log(`${'backups'.padEnd(12)} ${BACKUP_ROOT}`);
      return;
    default:
      log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 10).map((l) => l.replace(/^\/\/ ?/, '')).join('\n'));
  }
}

try { main(); } catch (e) { console.error(`error: ${e.message}`); process.exit(1); }
