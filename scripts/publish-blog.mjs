/* Puts one finished article on the site.
 *
 *   node scripts/publish-blog.mjs --next                    the number to use
 *   node scripts/publish-blog.mjs 24 --related=7,8          wire it in and check it
 *   node scripts/publish-blog.mjs 24 --related=7,8 --publish   and put it live
 *
 * Write blogs/<n>.html first (scripts/blog-template.txt). This adds it to the
 * inventory, journal index, sitemap and redirects, links it from the related
 * articles, runs every audit the Search quality workflow runs, then opens a
 * pull request and merges it once GitHub's own checks pass.
 *
 * Nobody reads the article before it goes out, so this refuses rather than
 * guesses. It also keeps apply-search-foundations.mjs to the new article:
 * run freely, that rewrites dozens of pages whose copy was since tuned by hand.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { activeBlogNumbers, relatedBlogNumbers, retiredBlogRedirects } from './editorial-inventory.mjs';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const at = file => path.join(root, file);
const read = file => fs.readFileSync(at(file), 'utf8');
const write = (file, text) => fs.writeFileSync(at(file), text);
const git = (...a) => execFileSync('git', a, { cwd: root, encoding: 'utf8' }).trim();
const gh = (...a) => execFileSync('gh', a, { cwd: root, encoding: 'utf8' }).trim();
const stop = message => { console.error(`ERROR: ${message}`); process.exit(1); };
const node = script => {
  const run = spawnSync(process.execPath, [at(`scripts/${script}`)], { cwd: root, encoding: 'utf8' });
  if (run.status !== 0) stop(`${script} failed: ${(run.stderr || run.stdout).trim().slice(0, 1500)}`);
};
/* Retired numbers redirect elsewhere, so an article there could never be read. */
const next = String(Math.max(...[...activeBlogNumbers, ...retiredBlogRedirects.keys()].map(Number)) + 1);
if (args.includes('--next')) { console.log(next); process.exit(0); }

const number = args.find(a => /^\d+$/.test(a));
const related = (args.find(a => a.startsWith('--related=')) || '').slice(10).split(',').filter(Boolean);
const file = `blogs/${number}.html`;
if (!number || !fs.existsSync(at(file))) stop('give the number of an article that exists in blogs/');
if (retiredBlogRedirects.has(number)) stop(`${number} is a retired number and redirects elsewhere; use ${next}`);
if (!related.length || related.length > 3 || related.some(n => n === number || !activeBlogNumbers.includes(n))) stop(`--related needs one to three of: ${activeBlogNumbers.join(', ')}`);

/* ---- the article itself ---- */
const html = read(file);
const pick = pattern => (html.match(pattern)?.[1] || '').trim();
const title = pick(/<title>([^<]*)<\/title>/i), heading = pick(/<h1>([^<]*)<\/h1>/i);
const description = pick(/<meta name="description" content="([^"]*)"/i);
const published = pick(/class="published-date">Published: (\d{4}-\d{2}-\d{2})/);
const words = html.replace(/<(script|style|head)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
const links = [...html.matchAll(/<a\b[^>]*href="(\/[^"#?]*)/g)].map(m => m[1]);
const problems = [];
if (!title || title !== heading) problems.push('the title and the h1 must be the same');
if (title.length < 25 || title.length > 70) problems.push(`title is ${title.length} characters (25-70)`);
if (description.length < 90 || description.length > 165) problems.push(`description is ${description.length} characters (90-165)`);
if (published !== new Date().toISOString().slice(0, 10)) problems.push(`published date is ${published || 'missing'}, not today`);
if (words < 700) problems.push(`only ${words} words`);
if (/[{][a-zA-Z ,]+[}]|lorem ipsum|\bTODO\b|\bTK\b/.test(html.replace(/<script[\s\S]*?<\/script>/gi, ''))) problems.push('placeholder text left in');
if (/<script[^>]+(?:googlesyndication|mixpanel|googletagmanager)/i.test(html)) problems.push('ads and analytics must only load through consentManager.js');
if (!html.includes('/globalNav/consentManager.js')) problems.push('consentManager.js is missing');
if (new Set(links).size < 4) problems.push('fewer than four internal links');
for (const link of new Set(links)) {
  const target = link.endsWith('/') ? `${link}index.html` : fs.existsSync(at(link.slice(1))) ? link : `${link}.html`;
  const old = link.match(/^\/blogs\/(\d+)/)?.[1];
  if (!fs.existsSync(at(target.slice(1))) || (old && retiredBlogRedirects.has(old))) problems.push(`link goes nowhere: ${link}`);
}
for (const other of activeBlogNumbers.filter(n => n !== number)) {
  if (read(`blogs/${other}.html`).match(/<title>([^<]*)/i)?.[1].trim().toLowerCase() === title.toLowerCase()) problems.push(`same title as /blogs/${other}`);
}
if (problems.length) stop(`${file}:\n- ${problems.join('\n- ')}`);

/* ---- wire it in; safe to run twice ---- */
if (!activeBlogNumbers.includes(number)) {
  let inventory = read('scripts/editorial-inventory.mjs');
  inventory = inventory.replace(/(activeBlogNumbers = \[[^\]]*)\]/, `$1, '${number}']`)
    .replace(/(relatedBlogNumbers = new Map\(\[[\s\S]*?\])\n\]\);/, `$1,\n  ['${number}', [${related.map(n => `'${n}'`).join(', ')}]]\n]);`);
  for (const n of related) {
    const row = new RegExp(`(\\['${n}', \\[[^\\]]*)\\]\\]`);
    if (!row.test(inventory)) stop(`no related row for ${n} in editorial-inventory.mjs`);
    inventory = inventory.replace(row, `$1, '${number}']]`);
  }
  write('scripts/editorial-inventory.mjs', inventory);
}
for (const n of related) {
  const page = read(`blogs/${n}.html`), link = `<a href="/blogs/${number}">${title}</a>`;
  if (page.includes(link)) continue;
  const linked = page.replace(/(<nav class="related-games" aria-label="Articles related to this guide">[\s\S]*?)(\s*<\/nav>)/, (_, a, b) => `${a}${link}${b}`);
  if (linked === page) stop(`blogs/${n}.html has no related-articles block`);
  write(`blogs/${n}.html`, linked);
}
let index = read('blogs/index.html');
if (!index.includes(`href="/blogs/${number}"`)) {
  index = index.replace('<ul class="post-list">', () => `<ul class="post-list">\n      <li class="post-item"><h2><a href="/blogs/${number}">${title}</a></h2><div class="post-meta">Published: ${published}</div><p>${description}</p></li>`);
  const plain = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
  const newest = [...index.matchAll(/<h2><a href="(\/blogs\/\d+)">([^<]*)<\/a><\/h2>/g)].slice(0, 10);
  index = index.replace(/("itemListElement": \[)[\s\S]*?(\n\s*\])/, (_, a, b) => a + newest.map(([, url, name], i) =>
    `\n        { "@type": "ListItem", "position": ${i + 1}, "url": "https://bludle.com${url}", "name": ${JSON.stringify(plain(name))} }`).join(',') + b);
  write('blogs/index.html', index);
}
const allowed = new Set([file, 'blogs/index.html', 'scripts/editorial-inventory.mjs', 'sitemap.xml', '_redirects', ...related.map(n => `blogs/${n}.html`)]);
const mine = new Map([...allowed].filter(f => f !== file).map(f => [f, read(f)]));
const before = new Set(git('diff', '--name-only').split('\n').filter(Boolean));
node('apply-search-foundations.mjs');
for (const [f, text] of mine) write(f, text);
const spill = git('diff', '--name-only').split('\n').filter(f => f && !allowed.has(f) && !before.has(f));
if (spill.length) git('checkout', '--', ...spill);
node('generate-redirects.mjs');
node('generate-sitemap.mjs');
for (const audit of [...read('.github/workflows/search-quality.yml').matchAll(/node scripts\/(audit-[\w-]+\.mjs)/g)].map(m => m[1])) node(audit);
execFileSync('git', ['diff', '--check'], { cwd: root, stdio: 'inherit' });
console.log(`CHECKED: ${file} | ${title} | ${words} words`);
if (!args.includes('--publish')) process.exit(0);

/* ---- live ---- */
const changed = git('status', '--porcelain', '-uall').split('\n').map(l => l.trim().split(/\s+/).pop());
const strays = changed.filter(f => !allowed.has(f));
if (strays.length) stop(`other files are changed: ${strays.join(', ')}`);
git('fetch', '-q', 'origin');
if (git('rev-parse', 'HEAD') !== git('rev-parse', 'origin/main')) stop('not on the latest origin/main');
const branch = `automation/blog-${published}-${number}`;
git('checkout', '-q', '-b', branch);
git('add', '--', ...allowed);
git('commit', '-q', '-m', `blog: ${title} (${published})`);
git('push', '-q', '-u', 'origin', branch);
const pr = gh('pr', 'create', '--base', 'main', '--head', branch, '--title', `blog: ${title}`, '--body', `${description}\n\nhttps://bludle.com/blogs/${number}\n\nPublished automatically by scripts/publish-blog.mjs once the checks pass.`).split('\n').pop();
const wait = ms => new Promise(done => setTimeout(done, ms));
let state = '';
for (let i = 0; i < 24; i += 1) {
  await wait(10000);
  const runs = JSON.parse(gh('pr', 'view', pr, '--json', 'statusCheckRollup')).statusCheckRollup.filter(c => c.workflowName === 'Search quality');
  if (runs.length && runs.every(c => c.status === 'COMPLETED')) { state = runs.every(c => c.conclusion === 'SUCCESS') ? 'ok' : 'failed'; break; }
}
if (state !== 'ok') stop(`GitHub checks ${state || 'did not finish'}, so it was not merged: ${pr}`);
gh('pr', 'merge', pr, '--squash');
git('checkout', '-q', '--detach'); git('branch', '-q', '-D', branch);
try { git('push', '-q', 'origin', '--delete', branch); } catch { /* GitHub may have removed it already */ }
console.log(`PUBLISHED: https://bludle.com/blogs/${number} | ${title} | ${pr}`);
