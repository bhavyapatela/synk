import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, beforeEach, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { candidates, clean, inspect, isInside, removeTree, scan, walk } from './sweep.mjs';

const SCRIPT = fileURLToPath(new URL('./sweep.mjs', import.meta.url));
const LATER = 72 * 3600e3;
const made = [];
let box, ctx, session;

const put = (p, text = 'data') => {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, text);
};
const quiet = () => {};
const confirm = async (question) => question.match(/delete \d{4}/)[0];
const inspectAll = () => candidates(ctx).map((c) => inspect(c, ctx));
const only = () => {
  const items = inspectAll();
  assert.equal(items.length, 1);
  return items[0];
};
const git = (cwd, ...args) => execFileSync('git', ['-C', cwd, ...args], { encoding: 'utf8', stdio: 'pipe' });

beforeEach(() => {
  box = fs.realpathSync.native(fs.mkdtempSync(path.join(os.tmpdir(), 'sweep test ')));
  made.push(box);
  // The clock is moved forward because file birth times cannot be set back.
  ctx = { home: path.join(box, 'home'), temp: path.join(box, 'temp'), now: Date.now() + LATER };
  fs.mkdirSync(ctx.home);
  Object.assign(process.env, { LOCALAPPDATA: ctx.home, npm_config_cache: ctx.home, PIP_CACHE_DIR: ctx.home });
  session = path.join(ctx.temp, 'claude', 's', '111');
  put(path.join(session, 'scratchpad', 'a.txt'));
});
after(() => made.forEach((d) => fs.rmSync(d, { recursive: true, force: true })));

test('scan changes nothing', () => {
  const before = JSON.stringify(walk(box));
  scan({ ...ctx }, quiet);
  assert.equal(JSON.stringify(walk(box)), before);
});

test('clean deletes only the confirmed id', async () => {
  const other = path.join(ctx.temp, 'claude', 's', '222');
  put(path.join(other, 'b.txt'));
  const { id } = inspectAll().find((i) => i.path === session);
  assert.equal(await clean([id], ctx, async () => 'y', quiet), false);
  assert.ok(fs.existsSync(session));
  assert.equal(await clean([id], ctx, confirm, quiet), true);
  assert.ok(!fs.existsSync(session));
  assert.ok(fs.existsSync(other));
});

test('one unknown id refuses the whole run before asking', async () => {
  const ask = () => assert.fail('must not ask');
  assert.equal(await clean([only().id, '0123456789'], ctx, ask, quiet), false);
  assert.ok(fs.existsSync(session));
});

test('a change before or during the prompt invalidates the id', async () => {
  const { id } = only();
  const change = async (question) => {
    put(path.join(session, 'new.txt'));
    return confirm(question);
  };
  assert.equal(await clean([id], ctx, change, quiet), false);
  assert.equal(await clean([id], ctx, () => assert.fail('must not ask'), quiet), false);
  assert.ok(fs.existsSync(session));
});

test('a hold that appears during the prompt stops the deletion', async () => {
  const recent = path.join(session, 'recent.txt');
  const env = path.join(session, '.env');
  const addRecent = () => {
    put(recent);
    fs.utimesSync(recent, new Date(ctx.now), new Date(ctx.now));
  };
  for (const [file, change] of [[recent, addRecent], [env, () => put(env)]]) {
    const ask = async (question) => (change(), confirm(question));
    assert.equal(await clean([only().id], ctx, ask, quiet), false);
    assert.ok(fs.existsSync(file));
    fs.rmSync(file);
  }
});

test('CLI clean refuses piped stdin', () => {
  const env = { ...process.env, TEMP: ctx.temp, TMPDIR: ctx.temp, USERPROFILE: ctx.home, HOME: ctx.home };
  for (const name of ['CLAUDECODE', 'CURSOR_AGENT', 'GEMINI_CLI']) delete env[name];
  const run = spawnSync(process.execPath, [SCRIPT, 'clean', only().id], { env, input: 'delete 1\n', encoding: 'utf8' });
  assert.equal(run.status, 1);
  assert.match(run.stderr, /interactive terminal/);
  assert.ok(fs.existsSync(session));
  assert.equal(spawnSync(process.execPath, [SCRIPT, 'clean', '--force'], { env }).status, 1);
});

test('a recent nested file holds the session', () => {
  const when = new Date(ctx.now);
  fs.utimesSync(path.join(session, 'scratchpad', 'a.txt'), when, when);
  assert.match(only().hold, /changed in last/);
});

test('git repos and .env files hold the session', () => {
  put(path.join(session, 'x', '.env.example'));
  put(path.join(session, 'x', 'node_modules', 'p', '.env'));
  assert.equal(only().hold, null);
  put(path.join(session, 'x', '.env.local'));
  assert.equal(only().hold, 'contains .env');
  fs.rmSync(path.join(session, 'x', '.env.local'));
  put(path.join(session, 'x', '.git', 'config'));
  assert.equal(only().hold, 'contains a git repo');
});

test('links are not followed when sizing or deleting', () => {
  const outside = path.join(box, 'outside');
  put(path.join(outside, 'keep.txt'), 'x'.repeat(5000));
  fs.symlinkSync(outside, path.join(session, 'link'), 'junction');
  assert.equal(only().size, 4);
  assert.deepEqual(removeTree(session).skipped, []);
  assert.ok(!fs.existsSync(session));
  assert.ok(fs.existsSync(path.join(outside, 'keep.txt')));
});

test('a linked root is held', () => {
  const s = path.join(ctx.temp, 'claude', 's');
  const outside = path.join(box, 'outside');
  fs.renameSync(s, outside);
  fs.symlinkSync(outside, s, 'junction');
  assert.equal(only().hold, 'root is a link');
});

test('containment rejects the root, parents and siblings', () => {
  const root = path.join(box, 'root');
  assert.ok(isInside(root, path.join(root, '..file')));
  for (const p of [root, box, path.join(box, 'root2')]) assert.ok(!isInside(root, p));
});

test('browser logins, conversations and memory are never candidates', () => {
  fs.rmSync(session, { recursive: true });
  for (const p of [
    '.gemini/antigravity-browser-profile/Default/Network/Cookies',
    '.gemini/antigravity/conversations/a.pb',
    '.gemini/antigravity/brain/a/plan.md',
    '.claude/projects/p/memory/MEMORY.md',
    '.codex/auth.json',
  ]) put(path.join(ctx.home, p));
  assert.deepEqual(candidates(ctx), []);
});

test('locked files are skipped and reported', { skip: process.platform !== 'win32' }, () => {
  const file = path.join(session, 'scratchpad', 'a.txt');
  put(path.join(session, 'b.txt'));
  const { skipped } = withLock(file, () => removeTree(session));
  assert.equal(skipped.length, 1);
  assert.ok(fs.existsSync(file));
  assert.ok(!fs.existsSync(path.join(session, 'b.txt')));
});

// A process's working directory cannot be removed on Windows, so use that as the lock.
function withLock(file, fn) {
  const cwd = process.cwd();
  fs.rmSync(file);
  fs.mkdirSync(file);
  process.chdir(file);
  try {
    return fn();
  } finally {
    process.chdir(cwd);
  }
}

function makeRepo() {
  fs.rmSync(session, { recursive: true });
  const origin = path.join(box, 'origin.git');
  const repo = path.join(box, 'my repo');
  execFileSync('git', ['init', '--bare', '-q', origin]);
  execFileSync('git', ['init', '-q', repo]);
  git(repo, 'config', 'user.email', 'test@example.com');
  git(repo, 'config', 'user.name', 'test');
  git(repo, 'config', 'status.showUntrackedFiles', 'no');
  put(path.join(repo, '.gitignore'), '.env\nnode_modules/\ndist/\n');
  git(repo, 'add', '.');
  git(repo, 'commit', '-qm', 'one');
  git(repo, 'remote', 'add', 'origin', origin);
  git(repo, 'push', '-q', 'origin', 'HEAD');
  const tree = path.join(repo, '.claude', 'worktrees', 'w');
  git(repo, 'worktree', 'add', '-q', '-b', 'w', tree);
  ctx.repo = repo;
  return { repo, tree };
}

test('a clean pushed worktree is removed and its branch kept', async () => {
  const { repo, tree } = makeRepo();
  put(path.join(tree, 'node_modules', 'p', 'index.js'));
  const item = only();
  assert.equal(item.hold, null);
  assert.equal(await clean([item.id], ctx, confirm, quiet), true);
  assert.ok(!fs.existsSync(tree));
  assert.match(git(repo, 'branch', '--list', 'w'), /w/);
});

test('an ignored .env added during the prompt keeps the worktree', async () => {
  const { tree } = makeRepo();
  const env = path.join(tree, '.env');
  const ask = async (question) => (put(env), confirm(question));
  assert.equal(await clean([only().id], ctx, ask, quiet), false);
  assert.ok(fs.existsSync(env));
});

test('a hand-made worktree is never offered', () => {
  const { repo, tree } = makeRepo();
  git(repo, 'worktree', 'move', tree, path.join(box, 'by hand'));
  assert.equal(only().hold, 'not an AI worktree');
});

const holds = {
  'uncommitted changes': (tree) => put(path.join(tree, 'new.txt')),
  'ignored file: dist/out.js': (tree) => put(path.join(tree, 'dist', 'out.js')),
  'contains .env': (tree) => put(path.join(tree, '.env')),
  'unpushed commits': (tree) => git(tree, 'commit', '-q', '--allow-empty', '-m', 'two'),
  'files hidden from git status': (tree) => {
    git(tree, 'update-index', '--assume-unchanged', '.gitignore');
    fs.appendFileSync(path.join(tree, '.gitignore'), 'edit');
  },
  locked: (tree, repo) => git(repo, 'worktree', 'lock', tree),
  detached: (tree) => git(tree, 'checkout', '-q', '--detach'),
  'current worktree': (tree) => { ctx.repo = tree; },
  'link leads outside': (tree) => {
    put(path.join(box, 'outside', 'keep.txt'));
    fs.mkdirSync(path.join(tree, 'node_modules'));
    fs.symlinkSync(path.join(box, 'outside'), path.join(tree, 'node_modules', 'p'), 'junction');
  },
};
for (const [reason, change] of Object.entries(holds)) {
  test(`worktree held: ${reason}`, () => {
    const { repo, tree } = makeRepo();
    change(tree, repo);
    const item = only();
    assert.ok(item.hold.startsWith(reason), item.hold);
    assert.equal(item.id, undefined);
  });
}
