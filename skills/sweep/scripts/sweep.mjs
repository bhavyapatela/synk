import { execFileSync } from 'node:child_process';
import { createHash, randomInt } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const MB = 1024 ** 2;
const HOUR = 3600e3;
const RECENT_HOURS = 48;
const REGENERABLE = new Set(['node_modules', '__pycache__', '.pytest_cache', '.next', '.turbo']);
const ENV_FILE = /^\.env(\.(?!example$|sample$|template$).*)?$/i;
const AGENT_VARS = ['CLAUDECODE', 'CURSOR_AGENT', 'GEMINI_CLI'];

const real = (p) => fs.realpathSync.native(p);
const samePath = (a, b) => path.relative(a, b) === '';

export function isInside(root, target) {
  const rel = path.relative(root, target);
  return rel !== '' && rel !== '..' && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel);
}

function git(cwd, ...args) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^GIT_/i.test(k)));
  return execFileSync('git', ['-c', 'core.fsmonitor=false', '-C', cwd, ...args], {
    encoding: 'utf8',
    env: { ...env, GIT_OPTIONAL_LOCKS: '0' },
    maxBuffer: 256 * MB,
    stdio: ['ignore', 'pipe', 'pipe'],
    windowsHide: true,
  });
}

export function defaultContext(repo) {
  // TEMP can be an 8.3 short path in one shell and long in another; ids need one spelling.
  return { home: real(os.homedir()), temp: real(os.tmpdir()), repo: repo && real(repo), now: Date.now() };
}

// The only directories whose children may be deleted. `only` narrows to exact child names.
function cleanRoots({ home, temp }) {
  return [
    { kind: 'claude-temp', base: temp, rel: 'claude/s' },
    { kind: 'browser-recording', base: home, rel: '.gemini/antigravity/browser_recordings' },
    { kind: 'browser-recording', base: home, rel: '.gemini/antigravity-ide/browser_recordings' },
    {
      kind: 'browser-cache',
      base: home,
      rel: '.gemini/antigravity-browser-profile/Default',
      only: ['Cache', 'Code Cache', 'GPUCache'],
    },
  ];
}

function reportOnly({ home }) {
  const local = process.env.LOCALAPPDATA ?? path.join(home, 'AppData/Local');
  const win = process.platform === 'win32';
  const npm = process.env.npm_config_cache ?? (win ? path.join(local, 'npm-cache') : path.join(home, '.npm'));
  const posixPip = process.platform === 'darwin' ? 'Library/Caches/pip' : '.cache/pip';
  const pip = process.env.PIP_CACHE_DIR ?? (win ? path.join(local, 'pip/Cache') : path.join(home, posixPip));
  const history = 'history or app data; manage it in the app';
  return [
    ...[
      '.gemini/antigravity/conversations',
      '.gemini/antigravity/brain',
      '.gemini/antigravity-ide/conversations',
      '.gemini/antigravity-ide/brain',
      '.gemini/antigravity-backup',
      '.claude/projects',
      '.codex',
      '.cursor',
    ].map((rel) => [path.join(home, rel), history]),
    [path.join(npm, '_cacache'), 'run: npm cache clean --force'],
    [path.join(npm, '_npx'), 'npx installs; not cleared by npm cache clean'],
    [pip, 'run: pip cache purge'],
  ];
}

// Sizes a tree from names and metadata only. Links are recorded, never followed.
export function walk(root) {
  const out = { size: 0, files: 0, newest: 0, links: [], repos: [], env: false, error: null };
  const stack = [root];
  while (stack.length) {
    const p = stack.pop();
    try {
      const st = fs.lstatSync(p);
      out.newest = Math.max(out.newest, st.mtimeMs, st.birthtimeMs);
      if (st.isSymbolicLink()) out.links.push(p);
      if (path.basename(p).toLowerCase() === '.git') out.repos.push(p);
      if (ENV_FILE.test(path.basename(p)) && !p.split(path.sep).includes('node_modules')) out.env = true;
      if (st.isDirectory()) {
        const names = fs.readdirSync(p);
        if (['HEAD', 'objects', 'refs'].every((n) => names.includes(n))) out.repos.push(p);
        for (const name of names) stack.push(path.join(p, name));
      } else if (!st.isSymbolicLink()) {
        out.size += st.size;
        out.files += 1;
      }
    } catch (e) {
      out.error ??= e.code ?? 'error';
    }
  }
  return out;
}

function listWorktrees(repo) {
  return git(repo, 'worktree', 'list', '--porcelain', '-z')
    .split('\0\0')
    .filter(Boolean)
    .map((record) => {
      const fields = record.split('\0').filter(Boolean).map((f) => [f.split(' ')[0], f.slice(f.indexOf(' ') + 1)]);
      return Object.fromEntries(fields);
    });
}

export function candidates(ctx) {
  const found = [];
  for (const root of cleanRoots(ctx)) {
    const dir = path.join(root.base, root.rel);
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const e of entries) {
      if (e.isDirectory() && (!root.only || root.only.includes(e.name))) {
        found.push({ kind: root.kind, path: path.join(dir, e.name), root });
      }
    }
  }
  if (ctx.repo) {
    for (const w of listWorktrees(ctx.repo).slice(1)) found.push({ kind: 'worktree', path: path.normalize(w.worktree) });
  }
  return found;
}

function holdDirectory(item, tree) {
  const root = path.join(item.root.base, item.root.rel);
  if (!samePath(root, real(root))) return 'root is a link';
  if (!samePath(path.join(root, path.basename(item.path)), real(item.path)) || !isInside(root, real(item.path))) {
    return 'outside allowed root';
  }
  if (tree.repos.length) return 'contains a git repo';
  return null;
}

function holdWorktree(item, tree, ctx) {
  const list = listWorktrees(ctx.repo);
  const index = list.findIndex((w) => samePath(path.normalize(w.worktree), item.path));
  const w = list[index];
  if (index < 1) return 'main or unknown worktree';
  for (const flag of ['bare', 'locked', 'prunable', 'detached']) if (flag in w) return flag;

  const here = real(item.path);
  // Only places where AI tools create worktrees; hand-made ones are never offered.
  const agentRoots = [[list[0].worktree, '.claude'], [ctx.home, '.codex'], [ctx.home, '.cursor']];
  if (!agentRoots.some(([base, tool]) => isInside(path.resolve(base, tool, 'worktrees'), here))) return 'not an AI worktree';
  // A broken .git file would make git answer for an enclosing repo instead.
  if (!samePath(real(git(item.path, 'rev-parse', '--show-toplevel').replace(/\r?\n$/, '')), here)) return 'broken worktree';
  if ([process.cwd(), ctx.repo, list[0].worktree].some((p) => samePath(here, real(p)) || isInside(here, real(p)))) {
    return 'current worktree';
  }
  if (tree.repos.some((p) => !samePath(p, path.join(item.path, '.git')))) return 'contains a git repo';
  // git, not this script, deletes worktrees, so never hand it a link that leads elsewhere.
  if (tree.links.some((p) => !fs.existsSync(p) || !isInside(here, real(p)))) return 'link leads outside';

  const status = git(item.path, 'status', '--porcelain', '-z', '--ignored', '--untracked-files=all').split('\0').filter(Boolean);
  if (status.some((s) => !s.startsWith('!! '))) return 'uncommitted changes';
  const kept = status.map((s) => s.slice(3)).find((p) => !p.split('/').some((part) => REGENERABLE.has(part)));
  if (kept) return `ignored file: ${kept}`;
  // Lowercase or S marks assume-unchanged/skip-worktree files, whose edits status hides.
  if (/(^|\0)[a-zS] /.test(git(item.path, 'ls-files', '-v', '-z'))) return 'files hidden from git status';
  if (git(item.path, 'rev-list', '--count', 'HEAD', '--not', '--remotes').trim() !== '0') return 'unpushed commits';
  item.head = w.HEAD;
  return null;
}

export function inspect(candidate, ctx) {
  const item = { ...candidate };
  const tree = walk(item.path);
  Object.assign(item, { size: tree.size, newest: tree.newest, hold: null, id: undefined, head: undefined });
  try {
    if (tree.error) item.hold = `unreadable (${tree.error})`;
    else if (fs.lstatSync(item.path).isSymbolicLink()) item.hold = 'is a link';
    else if (ctx.now - tree.newest < RECENT_HOURS * HOUR) item.hold = `changed in last ${RECENT_HOURS}h`;
    else if (tree.env) item.hold = 'contains .env';
    else item.hold = item.kind === 'worktree' ? holdWorktree(item, tree, ctx) : holdDirectory(item, tree);
  } catch (e) {
    item.hold = `check failed (${e.code ?? e.status ?? e.message})`;
  }
  if (!item.hold) {
    const state = JSON.stringify([item.kind, item.path, tree.size, tree.files, tree.newest, item.head]);
    item.id = createHash('sha256').update(state).digest('hex').slice(0, 10);
  }
  return item;
}

// Deletes bottom-up. Links are unlinked, not entered; locked entries are skipped.
export function removeTree(p, result = { freed: 0, skipped: [] }) {
  try {
    const st = fs.lstatSync(p);
    if (st.isDirectory()) {
      const before = result.skipped.length;
      for (const name of fs.readdirSync(p)) removeTree(path.join(p, name), result);
      if (result.skipped.length === before) fs.rmdirSync(p);
    } else {
      fs.unlinkSync(p);
      if (!st.isSymbolicLink()) result.freed += st.size;
    }
  } catch (e) {
    result.skipped.push(`${p} (${e.code})`);
  }
  return result;
}

const fmt = (bytes) => `${(bytes / MB).toFixed(1).padStart(8)} MB`;
const day = (ms) => new Date(ms).toLocaleDateString('en-CA');
const quote = (s) => `'${s.replaceAll("'", process.platform === 'win32' ? "''" : "'\\''")}'`;

export function scan(ctx, log = console.log) {
  const items = candidates(ctx).map((c) => inspect(c, ctx)).sort((a, b) => b.size - a.size);
  const shown = items.filter((i) => i.size >= MB || i.kind === 'worktree');
  const ready = shown.filter((i) => i.id);
  const held = shown.filter((i) => !i.id);

  log('CLEANABLE (size, last change)');
  for (const i of ready) log(`${i.id} ${fmt(i.size)}  ${day(i.newest)}  ${i.kind}  ${i.path}`);
  log(`total      ${fmt(ready.reduce((n, i) => n + i.size, 0))}`);
  log('\nHELD');
  for (const i of held) log(`${fmt(i.size)}  ${i.path}  [${i.hold}]`);
  if (items.length > shown.length) log(`(${items.length - shown.length} folders under 1 MB not listed)`);
  log('\nREPORT ONLY');
  for (const [p, note] of reportOnly(ctx)) {
    if (!fs.existsSync(p)) continue;
    const tree = walk(p);
    log(`${fmt(tree.size)}  ${p}  [${note}]${tree.error ? ' (partial size)' : ''}`);
  }
  const repo = ctx.repo ? ` --repo ${quote(ctx.repo)}` : '';
  log(`\nTo delete, a person runs this in their own terminal, with ids from CLEANABLE:`);
  log(`node ${quote(fileURLToPath(import.meta.url))} clean ID [ID...]${repo}`);
  return items;
}

export async function clean(ids, ctx, ask, log = console.log) {
  const wanted = new Set(ids);
  const items = candidates(ctx).map((c) => inspect(c, ctx)).filter((i) => wanted.has(i.id));
  const missing = [...wanted].filter((id) => !items.some((i) => i.id === id));
  if (!wanted.size || missing.length) {
    log(`Nothing deleted. Unknown, held or changed ids: ${missing.join(', ') || '(none given)'}. Scan again.`);
    return false;
  }

  for (const i of items) log(`${i.id} ${fmt(i.size)}  ${i.kind}  ${i.path}`);
  const phrase = `delete ${randomInt(1000, 10000)}`;
  if ((await ask(`This cannot be undone. Type "${phrase}" to continue: `)).trim() !== phrase) {
    log('Nothing deleted.');
    return false;
  }

  let ok = true;
  for (const i of items) {
    // The prompt may have waited for hours, so check again with a fresh clock.
    const fresh = inspect(i, { ...ctx, now: Math.max(ctx.now, Date.now()) });
    if (fresh.hold || fresh.id !== i.id) {
      log(`skipped, ${fresh.hold ?? 'changed since scan'}: ${i.path}`);
      ok = false;
    } else if (i.kind === 'worktree') {
      try {
        git(ctx.repo, 'worktree', 'remove', i.path);
        log(`removed worktree (branch kept): ${i.path}`);
      } catch (e) {
        log(`git refused: ${i.path}: ${String(e.stderr ?? e.message).trim()}`);
        ok = false;
      }
    } else {
      const { freed, skipped } = removeTree(i.path);
      log(`freed ${fmt(freed).trim()}: ${i.path}`);
      for (const s of skipped) log(`  skipped: ${s}`);
      if (skipped.length) ok = false;
    }
  }
  return ok;
}

async function main([command = 'scan', ...args]) {
  const ids = [];
  let repo;
  while (args.length) {
    const arg = args.shift();
    if (arg === '--repo' && args.length) repo = path.resolve(args.shift());
    else if (command === 'clean' && /^[0-9a-f]{10}$/.test(arg)) ids.push(arg);
    else throw new Error(`unexpected argument: ${arg}`);
  }
  if (!['scan', 'clean'].includes(command)) throw new Error('usage: sweep.mjs [scan | clean ID...] [--repo PATH]');
  if (repo) git(repo, 'rev-parse', '--git-dir');
  const ctx = defaultContext(repo);
  if (command === 'scan') return void scan(ctx);

  if (!process.stdin.isTTY || AGENT_VARS.some((v) => process.env[v])) {
    throw new Error('clean needs a person at an interactive terminal outside any agent session');
  }
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  try {
    if (!(await clean(ids, ctx, (q) => rl.question(q)))) process.exitCode = 1;
  } finally {
    rl.close();
  }
}

if (process.argv[1] && samePath(real(process.argv[1]), real(fileURLToPath(import.meta.url)))) {
  main(process.argv.slice(2)).catch((e) => {
    console.error(`sweep: ${String(e.stderr || e.message).trim()}`);
    process.exitCode = 1;
  });
}
