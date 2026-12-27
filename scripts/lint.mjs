import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SKIP_DIRS = new Set(['.git', 'node_modules']);
const errors = [];
const dirCache = new Map();

function addError(relPath, rule, detail) {
  errors.push(`${relPath.replaceAll('\\', '/')}: ${rule} - ${detail}`);
}

function getDirEntries(dir) {
  if (!dirCache.has(dir)) {
    try {
      dirCache.set(dir, new Set(fs.readdirSync(dir)));
    } catch {
      dirCache.set(dir, null);
    }
  }
  return dirCache.get(dir);
}

function existsCaseSensitive(targetPath) {
  const rel = path.relative(ROOT, targetPath);
  if (rel.startsWith('..') || path.isAbsolute(rel)) return false;
  if (rel === '') return fs.existsSync(ROOT);

  let current = ROOT;
  for (const segment of rel.split(path.sep)) {
    if (!segment || segment === '.') continue;
    const entries = getDirEntries(current);
    if (!entries || !entries.has(segment)) return false;
    current = path.join(current, segment);
  }
  return fs.existsSync(current);
}

function walkMarkdown(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkMarkdown(full, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

function parseFrontmatter(raw, relPath) {
  const text = raw.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
  const lines = text.split('\n');
  if (lines[0] !== '---') {
    addError(relPath, 'frontmatter', 'missing opening --- on line 1');
    return null;
  }
  const endIdx = lines.indexOf('---', 1);
  if (endIdx === -1) {
    addError(relPath, 'frontmatter', 'missing closing ---');
    return null;
  }

  const data = {};
  for (let i = 1; i < endIdx; i++) {
    const line = lines[i].trimEnd();
    if (!line.trim() || line.trimStart().startsWith('#')) continue;
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) {
      addError(relPath, 'frontmatter', `malformed line ${i + 1}: ${line}`);
      continue;
    }
    const [, key, rawVal] = match;
    if (key in data) {
      addError(relPath, 'frontmatter', `duplicate key "${key}"`);
      continue;
    }
    const val = rawVal.trim();
    if (val === 'true') data[key] = true;
    else if (val === 'false') data[key] = false;
    else if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      data[key] = val.slice(1, -1);
    } else {
      data[key] = val;
    }
  }
  return data;
}

function extractLinks(raw) {
  const text = raw.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n');
  const withoutFences = text.replace(/^(`{3,}|~{3,})[\s\S]*?^\1[ \t]*$/gm, '');
  const links = [];
  const regex = /!?\[(?:`[^`]*`|[^\]])*\]\(([^)]+)\)/g;
  for (const match of withoutFences.matchAll(regex)) {
    let target = match[1].trim();
    if (target.startsWith('<') && target.includes('>')) {
      target = target.slice(1, target.indexOf('>')).trim();
    } else {
      target = target.replace(/\s+["'][^"']*["']$/, '').trim();
    }
    if (!target || target.startsWith('#') || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(target)) continue;
    const clean = target.split('#')[0].split('?')[0];
    if (clean) links.push(decodeURIComponent(clean));
  }
  return links;
}

// 1. Validate skills/<name>/SKILL.md + README.md
const skillsDir = path.join(ROOT, 'skills');
const skillNames = fs.readdirSync(skillsDir, { withFileTypes: true })
  .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
  .map((e) => e.name);

for (const name of skillNames) {
  const skillRel = `skills/${name}/SKILL.md`;
  const skillPath = path.join(ROOT, skillRel);
  const readmePath = path.join(ROOT, `skills/${name}/README.md`);

  if (!fs.existsSync(readmePath)) addError(`skills/${name}`, 'missing-file', 'missing README.md');
  if (!fs.existsSync(skillPath)) {
    addError(`skills/${name}`, 'missing-file', 'missing SKILL.md');
    continue;
  }

  const fm = parseFrontmatter(fs.readFileSync(skillPath, 'utf8'), skillRel);
  if (fm) {
    if (fm.name !== name) addError(skillRel, 'frontmatter', `name "${fm.name}" !== folder "${name}"`);
    if (typeof fm.description !== 'string' || !fm.description.trim()) {
      addError(skillRel, 'frontmatter', 'description must be a non-empty string');
    }
    if (fm['disable-model-invocation'] !== true) {
      addError(skillRel, 'frontmatter', 'disable-model-invocation must be boolean true');
    }
  }
}

// 2. Validate root README.md links every skill
const rootReadmePath = path.join(ROOT, 'README.md');
if (!fs.existsSync(rootReadmePath)) {
  addError('README.md', 'missing-file', 'root README.md is missing');
} else {
  const rootLinks = new Set(
    extractLinks(fs.readFileSync(rootReadmePath, 'utf8')).map((t) =>
      path.relative(ROOT, path.resolve(ROOT, t)).replaceAll('\\', '/')
    )
  );
  for (const name of skillNames) {
    if (!rootLinks.has(`skills/${name}/SKILL.md`) && !rootLinks.has(`skills/${name}/README.md`)) {
      addError('README.md', 'missing-skill-link', `skills/${name} is not linked in root README.md`);
    }
  }
}

// 3. Validate all internal markdown links
const mdFiles = walkMarkdown(ROOT);
for (const file of mdFiles) {
  const rel = path.relative(ROOT, file).replaceAll('\\', '/');
  const dir = path.dirname(file);
  for (const target of extractLinks(fs.readFileSync(file, 'utf8'))) {
    const resolved = target.startsWith('/') ? path.join(ROOT, target.slice(1)) : path.resolve(dir, target);
    if (!existsCaseSensitive(resolved)) addError(rel, 'broken-link', target);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`\nFailed: ${errors.length} issue(s) across ${skillNames.length} skills and ${mdFiles.length} markdown files.`);
  process.exit(1);
} else {
  console.log(`OK: ${skillNames.length} skills and ${mdFiles.length} markdown files passed.`);
}
