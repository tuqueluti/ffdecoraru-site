import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  BRAND_CONTACT,
  CATALOG_PRODUCTS,
  CATEGORIES,
  RIBBON_ROW_CORPORATIVO,
  RIBBON_ROW_PRAIA,
  buildProductWhatsAppUrl,
  formatBRL,
  resolveOptionForQuantity,
} from '../src/data/catalog.ts';

const PUBLIC_DIR = path.resolve(import.meta.dirname, '..', 'public');

test('Catalog contains all 41 complete products across all 10 product categories', () => {
  assert.equal(CATALOG_PRODUCTS.length, 41);
  const categoryIds = new Set(CATEGORIES.filter((c) => c.id !== 'todos').map((c) => c.id));
  for (const catId of categoryIds) {
    const items = CATALOG_PRODUCTS.filter((p) => p.category === catId);
    assert.ok(items.length > 0, `Expected products in category ${catId}`);
  }
});

test('Every product and sliding ribbon references an existing optimized WebP asset on disk', () => {
  for (const product of CATALOG_PRODUCTS) {
    const rel = product.image.replace(/^\.\//, '').replace(/\?.*$/, '');
    const full = path.join(PUBLIC_DIR, rel);
    assert.ok(fs.existsSync(full), `Missing product image: ${full}`);
    assert.ok(fs.statSync(full).size > 1000, `Empty image: ${full}`);
  }
  for (const item of [...RIBBON_ROW_PRAIA, ...RIBBON_ROW_CORPORATIVO]) {
    const rel = item.image.replace(/^\.\//, '').replace(/\?.*$/, '');
    const full = path.join(PUBLIC_DIR, rel);
    assert.ok(fs.existsSync(full), `Missing ribbon image: ${full}`);
  }
});

test('Every product builds a valid WhatsApp link to +55 48 9643-2012 and Instagram matches exact URL', () => {
  assert.equal(BRAND_CONTACT.whatsappDisplay, '+55 48 9643-2012');
  assert.equal(BRAND_CONTACT.whatsappDigits, '554896432012');
  assert.equal(
    BRAND_CONTACT.instagramUrl,
    'https://www.instagram.com/ffdecoraru?igsh=Znc2Ynh6MGptcmd2',
  );

  for (const product of CATALOG_PRODUCTS) {
    const url = buildProductWhatsAppUrl(product, 0);
    assert.ok(url.startsWith('https://wa.me/554896432012?text='), `Invalid WhatsApp URL for ${product.id}`);
    const decoded = decodeURIComponent(url.split('?text=')[1]);
    assert.ok(decoded.includes(product.name), `Decoded message missing product name: ${product.name}`);
  }
});

test('Tier pricing calculator resolves exact catalog tiers and enforces minimum order quantities', () => {
  const canga = CATALOG_PRODUCTS.find((p) => p.id === 'canga-personalizada')!;
  assert.equal(formatBRL(resolveOptionForQuantity(canga, 5).option.price), 'R$ 54,90');
  assert.equal(resolveOptionForQuantity(canga, 5).effectiveQty, 10);
  assert.equal(formatBRL(resolveOptionForQuantity(canga, 60).option.price), 'R$ 49,90');
  assert.equal(formatBRL(resolveOptionForQuantity(canga, 150).option.price), 'R$ 44,90');
  assert.equal(formatBRL(resolveOptionForQuantity(canga, 250).option.price), 'R$ 39,90');
  assert.equal(formatBRL(resolveOptionForQuantity(canga, 350).option.price), 'R$ 37,90');

  const toalhinha = CATALOG_PRODUCTS.find((p) => p.id === 'toalhinha-20x40')!;
  assert.equal(resolveOptionForQuantity(toalhinha, 20).effectiveQty, 98);
  assert.equal(formatBRL(resolveOptionForQuantity(toalhinha, 600).option.price), 'R$ 5,20');
});

test('Humanizer prose hygiene: zero em-dashes in visible catalog copy', () => {
  for (const product of CATALOG_PRODUCTS) {
    assert.ok(!product.summary.includes('—'), `Em-dash found in summary of ${product.id}`);
    assert.ok(!product.name.includes('—'), `Em-dash found in name of ${product.id}`);
  }
});

test('BRL formatting includes thousands separator and dynamic tier selection updates WhatsApp message', () => {
  assert.equal(formatBRL(2274), 'R$ 2.274,00');
  const canga = CATALOG_PRODUCTS.find((p) => p.id === 'canga-personalizada')!;
  const tier300Url = buildProductWhatsAppUrl(canga, 4);
  const decoded = decodeURIComponent(tier300Url.split('?text=')[1]);
  assert.ok(decoded.includes('A partir de 300 unidades'));
  assert.ok(decoded.includes('R$ 37,90/un.'));
});

test('Static HTML landmarks, single h1, and explicit img alt/width/height attributes (zero CLS)', () => {
  const html = fs.readFileSync(path.resolve(import.meta.dirname, '..', 'index.html'), 'utf8');
  assert.equal((html.match(/<h1\b/gi) || []).length, 1, 'Expected exactly one <h1>');
  assert.ok(/<header\b/i.test(html), 'Missing <header>');
  assert.ok(/<nav\b/i.test(html), 'Missing <nav>');
  assert.ok(/<main\b/i.test(html), 'Missing <main>');
  assert.ok(/<footer\b/i.test(html), 'Missing <footer>');

  const imgTags = html.match(/<img\b[^>]*>/gi) || [];
  assert.ok(imgTags.length >= 10, 'Expected static brand, fabric, and social images');
  for (const tag of imgTags) {
    assert.ok(/\balt="[^"]+"/i.test(tag), `Image missing non-empty alt: ${tag}`);
    assert.ok(/\bwidth="\d+"/i.test(tag), `Image missing width: ${tag}`);
    assert.ok(/\bheight="\d+"/i.test(tag), `Image missing height: ${tag}`);
  }
});

test('All 8 interactive Premotio page chapters, AI Logo Personalization Studio, Portrait/Landscape stage, and Brand Manual assets exist', () => {
  const html = fs.readFileSync(path.resolve(import.meta.dirname, '..', 'index.html'), 'utf8');
  const chapterAnchors = [
    'topo',
    'galeria-categorias',
    'como-funciona',
    'medidas',
    'atacado',
    'catalogo',
    'instagram',
    'contato',
    'global-scroll-ruler',
    'global-ruler-canvas',
    'chapter-stepper-toggle',
    'ai-logo-dropzone',
    'ai-logo-file-input',
    'ai-prompt-form',
    'ai-generate-btn',
    'studio-view-switch',
    'studio-download-btn',
    'studio-canvas-frame',
    'studio-style-list',
    'studio-placement-row',
    'frame-orientation-switch',
    'frame-morph-box',
    'wholesale-tier-switch',
    'closing-parallax-stage',
    'footer-handoff-fill',
  ];
  for (const id of chapterAnchors) {
    assert.ok(new RegExp(`\\bid="${id}"`).test(html), `Missing interactive DOM anchor #${id}`);
  }

  // Ensure Chapter 03 uses side-by-side clean deck without negative-margin overlap
  const navCss = fs.readFileSync(
    path.resolve(import.meta.dirname, '..', 'src', 'styles', 'interactive-nav.css'),
    'utf8',
  );
  assert.ok(navCss.includes('.ai-studio-deck'), 'Expected side-by-side .ai-studio-deck layout');
  assert.ok(!navCss.includes('margin: -1.1rem'), 'Unexpected negative-margin card overlap found in Chapter 03 CSS');

  // Ensure all 6 DSLR blank bases + 6 garment masks exist on disk
  const studioTemplateSlugs = ['canga', 'canga-saquinho', 'bolsa', 'toalha', 'dryfit', 'quadro'];
  for (const slug of studioTemplateSlugs) {
    for (const prefix of ['base', 'mask']) {
      const fullAsset = path.join(PUBLIC_DIR, 'assets', 'studio-bases', `${prefix}-${slug}.webp`);
      assert.ok(fs.existsSync(fullAsset), `Missing AI Studio asset: ${fullAsset}`);
      assert.ok(fs.statSync(fullAsset).size > 2000, `Empty AI Studio asset: ${fullAsset}`);
    }
  }

  const brandSvgs = [
    'assets/brand/logo-header-gold.svg',
    'assets/brand/logo-header-sublimacao.svg',
    'assets/brand/logo-vertical-dark-gold.svg',
    'assets/brand/logo-vertical-dark-sublimacao.svg',
    'assets/brand/symbol-gold.svg',
    'assets/brand/symbol-sublimacao.svg',
  ];
  for (const relSvg of brandSvgs) {
    const fullSvg = path.join(PUBLIC_DIR, relSvg);
    assert.ok(fs.existsSync(fullSvg), `Missing official Brand Manual SVG: ${fullSvg}`);
  }

  for (const product of CATALOG_PRODUCTS) {
    const rel = product.image.replace(/^\.\//, '').replace(/\?.*$/, '');
    const full = path.join(PUBLIC_DIR, rel);
    const stat = fs.statSync(full);
    assert.ok(stat.size >= 25_000, `Expected high-resolution WebP (>25 KB) for ${product.id}, got ${stat.size}B`);
  }
});

