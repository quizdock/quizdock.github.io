// The community store's catalogue, fetched before each build: the registry
// (STORE_REGISTRY_URL, the official one by default), then each source's index.
// Written to src/generated/store.json for the /store page, and to
// public/store.json, the merged catalogue. QuizDock instances do not read it:
// they read the registry, which stays as fresh as the authors' releases.
// A source that cannot be read is listed as unavailable, and a registry that
// cannot be read gives an empty catalogue: the build never fails on the store.
import { mkdirSync, writeFileSync } from 'node:fs';

const REGISTRY =
  process.env.STORE_REGISTRY_URL ||
  'https://raw.githubusercontent.com/quizdock/quizdock-store/main/registry.json';
const MAX_BYTES = 2 * 1024 * 1024;
const LICENSES = ['CC0-1.0', 'CC-BY-4.0', 'CC-BY-SA-4.0'];

async function read(url) {
  const res = await fetch(url, {
    signal: AbortSignal.timeout(15_000),
    headers: { 'user-agent': 'quizdock-site' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  if (bytes.length > MAX_BYTES) throw new Error('too large');
  return JSON.parse(bytes.toString('utf8'));
}
const https = (v) => typeof v === 'string' && v.length <= 2048 && v.startsWith('https://');
const text = (v, max = 200) => typeof v === 'string' && v.length > 0 && v.length <= max;
const count = (v) => (Number.isInteger(v) && v >= 0 ? v : null);

const catalogue = {
  format: 'quizdock/catalogue',
  version: 1,
  generatedAt: new Date().toISOString(),
  registry: REGISTRY,
  sources: [],
  quizzes: [],
  unavailable: [],
};
try {
  const registry = await read(REGISTRY);
  if (registry?.format !== 'quizdock/registry' || registry.version !== 1 || !Array.isArray(registry.sources))
    throw new Error('not a registry');
  for (const entry of registry.sources.slice(0, 100)) {
    if (!https(entry?.index) || !text(entry.host) || !text(entry.vendor)) continue;
    try {
      const index = await read(entry.index);
      if (
        index?.format !== 'quizdock/index' ||
        index.version !== 1 ||
        index.source?.host !== entry.host ||
        index.source?.vendor !== entry.vendor
      )
        throw new Error('not its index');
      const source = {
        host: entry.host,
        vendor: entry.vendor,
        index: entry.index,
        homepage: https(index.source.homepage) ? index.source.homepage : null,
        issues: https(index.source.issues) ? index.source.issues : null,
      };
      catalogue.sources.push(source);
      for (const quiz of (Array.isArray(index.quizzes) ? index.quizzes : []).slice(0, 500)) {
        if (
          !text(quiz?.slug) ||
          quiz.id !== `${entry.host}/${entry.vendor}/${quiz.slug}` ||
          !https(quiz.url) ||
          !text(quiz.title) ||
          !LICENSES.includes(quiz.license)
        )
          continue;
        catalogue.quizzes.push({
          id: quiz.id,
          slug: quiz.slug,
          title: quiz.title,
          description: text(quiz.description, 4000) ? quiz.description : null,
          language: text(quiz.language, 20) ? quiz.language : null,
          tags: Array.isArray(quiz.tags) ? quiz.tags.filter((t) => text(t, 30)).slice(0, 20) : [],
          license: quiz.license,
          questionCount: count(quiz.questionCount),
          bundleVersion: count(quiz.bundleVersion),
          url: quiz.url,
          sha256: text(quiz.sha256, 64) ? quiz.sha256 : null,
          size: count(quiz.size),
          updatedAt: text(quiz.updatedAt, 40) ? quiz.updatedAt : null,
          author: entry.vendor,
          source: source.index,
          homepage: source.homepage,
        });
      }
    } catch (err) {
      console.warn(`store data: source ${entry.index} unreadable (${err.message})`);
      catalogue.unavailable.push(entry.index);
    }
  }
} catch (err) {
  console.warn(`store data: registry ${REGISTRY} unreadable (${err.message}), empty catalogue`);
  catalogue.unavailable.push(REGISTRY);
}
catalogue.quizzes.sort((a, b) => a.title.localeCompare(b.title, 'en'));
mkdirSync('src/generated', { recursive: true });
writeFileSync('src/generated/store.json', JSON.stringify(catalogue, null, 2));
writeFileSync('public/store.json', JSON.stringify(catalogue));
console.log(`store data: ${catalogue.quizzes.length} quizzes from ${catalogue.sources.length} sources`);
