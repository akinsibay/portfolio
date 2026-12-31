/* Link previews are read without running JavaScript, so every project address
   gets its own copy of index.html with the project's title and description. */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import ts from 'typescript';

const outDir = new URL('../dist/akin-sibay-portfolio/browser/', import.meta.url);
const dataFile = new URL('../src/app/shared/projects.data.ts', import.meta.url);

const { outputText } = ts.transpileModule(await readFile(dataFile, 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
});
const { PROJECT_LIST } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);
const index = await readFile(new URL('index.html', outDir), 'utf8');

const escapeHtml = (text) =>
  text.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) {
    throw new Error(`index.html has no match for ${pattern}`);
  }

  return html.replace(pattern, (_, before, after) => `${before}${escapeHtml(value)}${after}`);
}

const metaPattern = (name) => new RegExp(`(<meta\\s+(?:name|property)="${name}"\\s+content=")[^"]*(")`);

for (const project of PROJECT_LIST) {
  const title = `${project.name} | Akın Şibay`;
  let html = replaceOnce(index, /(<title>)[^<]*(<\/title>)/, title);

  for (const name of ['og:title', 'twitter:title']) {
    html = replaceOnce(html, metaPattern(name), title);
  }

  for (const name of ['description', 'og:description', 'twitter:description']) {
    html = replaceOnce(html, metaPattern(name), project.summary);
  }

  html = replaceOnce(html, metaPattern('og:url'), `https://www.akinsibay.com/projects/${project.slug}`);

  const pageDir = new URL(`projects/${project.slug}/`, outDir);
  await mkdir(pageDir, { recursive: true });
  await writeFile(new URL('index.html', pageDir), html);
}

console.log(`Wrote ${PROJECT_LIST.length} project pages.`);
