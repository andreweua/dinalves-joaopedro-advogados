import { execSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.cwd();
const DIST = join(ROOT, 'dist');
const ASSETS = join(DIST, 'assets');

// 1. Limpa e recria diretório dist/
rmSync(DIST, { recursive: true, force: true });
mkdirSync(ASSETS, { recursive: true });

// 2. Compila e minifica o Tailwind CSS para produção
console.log('Compilando Tailwind CSS minificado...');
execSync('npx tailwindcss -i ./src/input.css -o ./dist/assets/styles.css --minify', {
  stdio: 'inherit',
  cwd: ROOT,
});

// 3. Processa páginas HTML substituindo o bloco do Tailwind Play CDN pelo CSS compilado
const htmlFiles = ['index.html', 'changelog.html', 'privacidade.html'];
const cdnBlockRegex = /<!-- TAILWIND_CDN_START -->[\s\S]*?<!-- TAILWIND_CDN_END -->/g;
const compiledCssTag = '<link rel="stylesheet" href="./assets/styles.css">';

for (const file of htmlFiles) {
  const srcPath = join(ROOT, file);
  if (!existsSync(srcPath)) continue;
  const content = readFileSync(srcPath, 'utf8');
  const compiled = content.replace(cdnBlockRegex, compiledCssTag);
  writeFileSync(join(DIST, file), compiled, 'utf8');
  console.log(`Processado: ${file}`);
}

// 4. Copia apenas os arquivos estáticos públicos necessários para produção
const publicAssets = ['favicon.svg', 'og-image.jpg', 'og-image.svg', 'robots.txt', 'sitemap.xml', 'CNAME'];
for (const asset of publicAssets) {
  const srcPath = join(ROOT, asset);
  if (existsSync(srcPath)) {
    copyFileSync(srcPath, join(DIST, asset));
    console.log(`Copiado: ${asset}`);
  }
}

// 5. Publica fonte única de dados do Changelog em dist/changelog-data.json
const changelogJsonSrc = join(ROOT, 'changelog', 'src', 'data', 'changelog.json');
if (existsSync(changelogJsonSrc)) {
  copyFileSync(changelogJsonSrc, join(DIST, 'changelog-data.json'));
  console.log('Copiado: changelog-data.json');
}

// 6. Cria .nojekyll vazio (padrão oficial GitHub Pages)
writeFileSync(join(DIST, '.nojekyll'), '');
console.log('Build de produção concluído em ./dist');
