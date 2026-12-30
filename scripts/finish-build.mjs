import { copyFile, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputDirectory = 'dist/arpg-site/browser';
const siteUrlPlaceholder = '__SITE_URL__';

function findSiteUrl() {
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return productionHost ? `https://${productionHost}` : '';
}

async function fillSiteUrl(filePath, siteUrl) {
  const pageContent = await readFile(filePath, 'utf8');
  await writeFile(filePath, pageContent.replaceAll(siteUrlPlaceholder, siteUrl));
}

const outputEntries = await readdir(outputDirectory, { recursive: true });
const pagePaths = outputEntries
  .filter((entry) => entry.endsWith('.html'))
  .map((entry) => join(outputDirectory, entry));
const siteUrl = findSiteUrl();

await Promise.all(pagePaths.map((pagePath) => fillSiteUrl(pagePath, siteUrl)));
await copyFile(join(outputDirectory, '404', 'index.html'), join(outputDirectory, '404.html'));
