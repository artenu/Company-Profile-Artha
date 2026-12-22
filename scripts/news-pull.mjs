// Downloads the published Insights articles from the CMS (artha-cms) into
// src/content/news/articles.json (read by src/content/news/index.ts) and their cover images into
// public/news-images/, so the live site never loads images from the CMS server.
//
//   npm run news:pull
//
// CMS_API_URL: where the CMS runs, e.g. https://cms.artha.co.id, or locally the URL the CMS logs
// ("API on http://127.0.0.1:3001"). Read from the environment or from .env.local.
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { basename } from 'node:path';

try {
  process.loadEnvFile('.env.local');
} catch {
  // No .env.local: CMS_API_URL comes from the environment (GitHub Actions sets it).
}

const api = process.env.CMS_API_URL?.replace(/\/+$/, '');
if (!api) {
  console.error('CMS_API_URL is not set, e.g. CMS_API_URL=http://127.0.0.1:3001 npm run news:pull');
  process.exit(1);
}

async function get(url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
    if (!response.ok) throw new Error(`answered ${response.status}`);
    return response;
  } catch (error) {
    console.error(`Could not load ${url}: ${error.message}. Is the CMS running at CMS_API_URL?`);
    process.exit(1);
  }
}

const articles = await (await get(`${api}/api/articles`)).json();
if (!Array.isArray(articles)) {
  console.error('The CMS did not return a list of articles');
  process.exit(1);
}

// The covers become files of the site. The folder is emptied first, so the covers of removed or
// expired articles leave the site too.
const IMAGES_DIR = new URL('../public/news-images/', import.meta.url);
await rm(IMAGES_DIR, { recursive: true, force: true });
await mkdir(IMAGES_DIR, { recursive: true });

for (const article of articles) {
  // Only the path is used: the CMS's PUBLIC_URL may name another port than the one it runs on.
  const { pathname } = new URL(article.cover.src);
  const name = basename(pathname);
  // The CMS names its uploads <random id>.<ext>: anything else (like "../") is refused.
  if (!/^[\w-]+\.(jpg|png|webp)$/.test(name)) {
    console.error(`Unexpected cover image name: ${article.cover.src}`);
    process.exit(1);
  }
  const image = await get(`${api}${pathname}`);
  await writeFile(new URL(name, IMAGES_DIR), Buffer.from(await image.arrayBuffer()));
  article.cover = { ...article.cover, src: `/news-images/${name}` };
}

const file = new URL('../src/content/news/articles.json', import.meta.url);
await writeFile(file, `${JSON.stringify(articles, null, 2)}\n`);
console.log(`Saved ${articles.length} articles and their cover images from ${api}`);
