import {
  BRAND_CONTACT,
  CATALOG_PRODUCTS,
  buildGeneralWhatsAppUrl,
  buildProductWhatsAppUrl,
  formatBRL,
  resolveOptionForQuantity,
} from '../data/catalog';
import { prefersReducedMotion, scrollToTarget, scrollToY, subscribeFrame } from '../lib/scroll';
import {
  AI_PRODUCT_TEMPLATES,
  createDemoClientLogo,
  generatePersonalizedProductMockup,
  processClientLogoSource,
  type AiArtStyleId,
  type LogoPlacementId,
  type ProcessedClientLogo,
} from './ai-mockup-engine';

export interface PageChapter {
  id: string;
  num: string;
  shortLabel: string;
  fullLabel: string;
  isDarkStage?: boolean;
}

export const PAGE_CHAPTERS: PageChapter[] = [
  { id: 'topo', num: '01', shortLabel: 'Início 3D', fullLabel: 'Hero 3D & Convergência' },
  { id: 'galeria-categorias', num: '02', shortLabel: 'Categorias', fullLabel: 'Galeria Dinâmica 3D' },
  { id: 'como-funciona', num: '03', shortLabel: 'Estúdio IA', fullLabel: 'Personalização de Produtos c/ IA' },
  { id: 'medidas', num: '04', shortLabel: 'Formatos', fullLabel: 'Retrato, Paisagem & Medidas' },
  { id: 'atacado', num: '05', shortLabel: 'Atacado', fullLabel: 'Simulador de Lotes e Faixas' },
  { id: 'catalogo', num: '06', shortLabel: 'Catálogo 41', fullLabel: 'Grade Completa (41 Produtos)' },
  { id: 'instagram', num: '07', shortLabel: 'Instagram', fullLabel: 'Bastidores @ffdecoraru' },
  { id: 'contato', num: '08', shortLabel: 'Contato', fullLabel: 'Fechamento & Atendimento', isDarkStage: true },
];

/* ==========================================================================
   AI STUDIO PALETTES (Aligned with FF Decoraru Official Brand Manual p. 10)
   ========================================================================== */
interface AiStudioPalette {
  id: string;
  name: string;
  swatch: string;
  bgHex: string;
  accentHex: string;
  secondaryHex: string;
  isNaturalFabric?: boolean;
}

const AI_STUDIO_PALETTES: AiStudioPalette[] = [
  {
    id: 'algodao-ouro',
    name: 'Algodão Cru & Ouro Mel',
    swatch: '#C69244',
    bgHex: '#FBF6EE',
    accentHex: '#C69244',
    secondaryHex: '#EFE4D4',
    isNaturalFabric: true,
  },
  {
    id: 'coral',
    name: 'Coral Sublimação',
    swatch: '#EE6C4D',
    bgHex: '#FFF6F0',
    accentHex: '#EE6C4D',
    secondaryHex: '#F4B33E',
    isNaturalFabric: false,
  },
  {
    id: 'capri',
    name: 'Azul Capri & Marinho',
    swatch: '#199FB1',
    bgHex: '#12334A',
    accentHex: '#199FB1',
    secondaryHex: '#7FD1DE',
    isNaturalFabric: false,
  },
  {
    id: 'verde',
    name: 'Verde Botânico',
    swatch: '#3FA37C',
    bgHex: '#F3FAF6',
    accentHex: '#2F8A66',
    secondaryHex: '#C69244',
    isNaturalFabric: false,
  },
  {
    id: 'cacau',
    name: 'Espresso Cacau & Ouro',
    swatch: '#261B15',
    bgHex: '#231A14',
    accentHex: '#C69244',
    secondaryHex: '#B86B4B',
    isNaturalFabric: false,
  },
  {
    id: 'ametista',
    name: 'Ametista & Magenta',
    swatch: '#845EC2',
    bgHex: '#FAF4FD',
    accentHex: '#845EC2',
    secondaryHex: '#D65DB1',
    isNaturalFabric: false,
  },
];

const AI_STYLE_LABELS: Record<AiArtStyleId, string> = {
  aquarela: 'Aquarela & Botânica',
  ondas: 'Ondas Costeiras',
  executivo: 'Executivo Minimalista',
  pattern: 'Padrão Monograma',
  esportivo: 'Geométrico Esportivo',
};

interface FrameArtwork {
  id: string;
  label: string;
  image: string;
}

const FRAME_ARTWORKS: FrameArtwork[] = [
  { id: 'abstrato', label: 'Arte Borda Infinita', image: './assets/products/tela-personalizada.webp?v=4k' },
  { id: 'triptico', label: 'Coleção Executiva', image: './assets/products/quadros-personalizados.webp?v=4k' },
  { id: 'botanica', label: 'Botânica Litoral', image: './assets/products/canga-personalizada.webp?v=4k' },
  { id: 'aquarela', label: 'Aquarela Coral & Capri', image: './assets/products/toalha-personalizada.webp?v=4k' },
];

interface WholesaleShowcaseLine {
  title: string;
  subtitle: string;
  productId: string;
  image: string;
  tiers: [number, number, number, number, number];
  unit: string;
}

const WHOLESALE_LINES: WholesaleShowcaseLine[] = [
  {
    title: 'Canga Personalizada 85x135',
    subtitle: 'Four Way • Linha Sublimação para resorts e verão',
    productId: 'canga-personalizada',
    image: './assets/products/canga-personalizada.webp?v=4k',
    tiers: [54.9, 49.9, 44.9, 39.9, 37.9],
    unit: '/un.',
  },
  {
    title: 'Toalha Praia & Banho 75x135',
    subtitle: 'Microfibra Felpuda #197 g/m² • Clubes e ativações',
    productId: 'toalha-personalizada',
    image: './assets/products/toalha-personalizada.webp?v=4k',
    tiers: [44.9, 42.9, 40.9, 38.9, 36.9],
    unit: '/un.',
  },
  {
    title: 'Bolsa Estruturada 35x37',
    subtitle: 'Oxford + Nylon 600 • Linha Personalizados B2B',
    productId: 'bolsa-35x37',
    image: './assets/products/bolsa-35x37.webp?v=4k',
    tiers: [39.9, 37.9, 35.9, 33.9, 31.9],
    unit: '/un.',
  },
];

const TIER_SAMPLE_QTYS = [10, 50, 100, 200, 300];
const TIER_LABELS = ['10 a 49 un.', '50 a 99 un.', '100 a 199 un.', '200 a 299 un.', '300+ un.'];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

export function initInteractivePageExperience(): void {
  initGlobalInteractiveRulerAndChapters();
  initAutoHideCapsuleNavbar();
  initInteractiveStudioWebApp();
  initPortraitLandscapeFormatStage();
  initWholesaleRollingTierSwitcher();
  initClosingParallaxStage();
}

/* ==========================================================================
   1. GLOBAL INTERACTIVE CLICK-AND-DRAG RIGHT-EDGE RULER + CHAPTER STEPPER
   ========================================================================== */
function initGlobalInteractiveRulerAndChapters(): void {
  const rulerWrap = document.getElementById('global-scroll-ruler');
  const rulerCanvas = document.getElementById('global-ruler-canvas') as HTMLCanvasElement | null;
  const rulerTooltip = document.getElementById('global-ruler-tooltip');

  const stepperWrap = document.querySelector<HTMLElement>('.chapter-stepper');
  const stepperNum = document.getElementById('chapter-stepper-num');
  const stepperLabel = document.getElementById('chapter-stepper-label');
  const stepperMenuBtn = document.getElementById('chapter-stepper-toggle');
  const stepperMenu = document.getElementById('chapter-stepper-menu');
  const stepperPrev = document.getElementById('chapter-stepper-prev');
  const stepperNext = document.getElementById('chapter-stepper-next');
  const endProgressFill = document.getElementById('footer-handoff-fill');

  if (!rulerWrap || !rulerCanvas) return;

  let activeChapterIdx = 0;
  let chapterOffsets: number[] = [];
  let isScrubbing = false;
  let hoverRatio: number | null = null;
  let isOverDarkStage = false;

  if (stepperMenu) {
    stepperMenu.innerHTML = PAGE_CHAPTERS.map(
      (ch, idx) => `
      <button
        type="button"
        class="chapter-menu__item ${idx === 0 ? 'is-active' : ''}"
        data-chapter-jump="${ch.id}"
        data-chapter-idx="${idx}"
      >
        <span class="chapter-menu__num">${ch.num}</span>
        <span class="chapter-menu__text">${ch.fullLabel}</span>
      </button>
    `,
    ).join('');
  }

  function measureChapters(): void {
    const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    chapterOffsets = PAGE_CHAPTERS.map((ch) => {
      const el = document.getElementById(ch.id);
      if (!el) return 0;
      const y = el.getBoundingClientRect().top + window.scrollY;
      return clamp(y / docMax, 0, 1);
    });
  }

  function resizeCanvas(): void {
    if (!rulerCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 28;
    const h = window.innerHeight;
    rulerCanvas.width = Math.round(w * dpr);
    rulerCanvas.height = Math.round(h * dpr);
    rulerCanvas.style.width = `${w}px`;
    rulerCanvas.style.height = `${h}px`;
    measureChapters();
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  window.addEventListener('load', measureChapters, { once: true });

  function getChapterAtRatio(ratio: number): { chapter: PageChapter; index: number } {
    let idx = 0;
    for (let i = 0; i < chapterOffsets.length; i++) {
      if (ratio + 0.018 >= chapterOffsets[i]) {
        idx = i;
      }
    }
    return { chapter: PAGE_CHAPTERS[idx], index: idx };
  }

  function updateActiveChapterUI(idx: number): void {
    if (idx === activeChapterIdx) return;
    activeChapterIdx = idx;
    const ch = PAGE_CHAPTERS[idx];
    isOverDarkStage = Boolean(ch.isDarkStage);
    rulerWrap?.classList.toggle('is-dark-stage', isOverDarkStage);

    if (stepperNum) stepperNum.textContent = `${ch.num} / 0${PAGE_CHAPTERS.length}`;
    if (stepperLabel) stepperLabel.textContent = ch.shortLabel;

    const mainNavEl = document.querySelector<HTMLElement>('.main-nav');
    document.querySelectorAll<HTMLElement>('.main-nav__link').forEach((link) => {
      const href = link.getAttribute('href') || '';
      const isMatch = href === `#${ch.id}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
        if (mainNavEl && window.innerWidth <= 1080 && mainNavEl.scrollWidth > mainNavEl.clientWidth) {
          const targetLeft = link.offsetLeft - mainNavEl.clientWidth * 0.5 + link.offsetWidth * 0.5;
          mainNavEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      } else {
        link.removeAttribute('aria-current');
      }
    });

    stepperMenu?.querySelectorAll<HTMLElement>('[data-chapter-idx]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.chapterIdx) === idx);
    });
  }

  function scrubToClientY(clientY: number, immediate = false): void {
    const h = Math.max(1, window.innerHeight);
    const ratio = clamp((clientY - 16) / Math.max(1, h - 32), 0, 1);
    const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const targetY = ratio * docMax;
    scrollToY(targetY, immediate ? 0.12 : 0.45);
    updateTooltip(clientY, ratio);
  }

  function updateTooltip(clientY: number, ratio: number): void {
    if (!rulerTooltip) return;
    const { chapter } = getChapterAtRatio(ratio);
    const pct = Math.round(ratio * 100);
    rulerTooltip.hidden = false;
    rulerTooltip.textContent = `${chapter.num} • ${chapter.shortLabel} • ${pct}%`;
    const clampedY = clamp(clientY, 28, window.innerHeight - 28);
    rulerTooltip.style.transform = `translate3d(0, ${clampedY.toFixed(0)}px, 0) translateY(-50%)`;
  }

  rulerWrap.addEventListener('pointerdown', (e) => {
    isScrubbing = true;
    document.documentElement.classList.add('is-ruler-scrubbing');
    rulerWrap.setPointerCapture(e.pointerId);
    scrubToClientY(e.clientY, false);
  });

  rulerWrap.addEventListener('pointermove', (e) => {
    const h = Math.max(1, window.innerHeight);
    hoverRatio = clamp((e.clientY - 16) / Math.max(1, h - 32), 0, 1);
    updateTooltip(e.clientY, hoverRatio);
    if (isScrubbing) {
      scrubToClientY(e.clientY, true);
    }
  });

  function endScrub(): void {
    if (!isScrubbing) return;
    isScrubbing = false;
    document.documentElement.classList.remove('is-ruler-scrubbing');
  }

  rulerWrap.addEventListener('pointerup', endScrub);
  rulerWrap.addEventListener('pointercancel', endScrub);
  rulerWrap.addEventListener('pointerleave', () => {
    hoverRatio = null;
    if (!isScrubbing && rulerTooltip) {
      rulerTooltip.hidden = true;
    }
  });

  stepperMenuBtn?.addEventListener('click', () => {
    if (!stepperMenu) return;
    const willOpen = stepperMenu.hidden;
    stepperMenu.hidden = !willOpen;
    stepperMenuBtn.setAttribute('aria-expanded', String(willOpen));
  });

  stepperMenu?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLElement>('[data-chapter-jump]');
    if (!btn) return;
    const targetId = btn.dataset.chapterJump;
    stepperMenu.hidden = true;
    stepperMenuBtn?.setAttribute('aria-expanded', 'false');
    if (targetId === 'galeria-categorias') {
      const room = document.getElementById('story-experience');
      if (room) {
        const roomTop = room.getBoundingClientRect().top + window.scrollY;
        const maxScroll = Math.max(1, room.offsetHeight - window.innerHeight);
        scrollToY(roomTop + maxScroll * 0.37, 0.9);
        return;
      }
    }
    if (targetId) scrollToTarget(`#${targetId}`);
  });

  stepperPrev?.addEventListener('click', () => {
    const prevIdx = Math.max(0, activeChapterIdx - 1);
    scrollToTarget(`#${PAGE_CHAPTERS[prevIdx].id}`);
  });

  stepperNext?.addEventListener('click', () => {
    const nextIdx = Math.min(PAGE_CHAPTERS.length - 1, activeChapterIdx + 1);
    if (PAGE_CHAPTERS[nextIdx].id === 'galeria-categorias') {
      const room = document.getElementById('story-experience');
      if (room) {
        const roomTop = room.getBoundingClientRect().top + window.scrollY;
        const maxScroll = Math.max(1, room.offsetHeight - window.innerHeight);
        scrollToY(roomTop + maxScroll * 0.37, 0.9);
        return;
      }
    }
    scrollToTarget(`#${PAGE_CHAPTERS[nextIdx].id}`);
  });

  document.addEventListener('click', (e) => {
    if (!stepperMenu || stepperMenu.hidden) return;
    const inside = (e.target as HTMLElement).closest('.chapter-stepper');
    if (!inside) {
      stepperMenu.hidden = true;
      stepperMenuBtn?.setAttribute('aria-expanded', 'false');
    }
  });

  let frameCounter = 0;
  subscribeFrame(() => {
    frameCounter++;
    if (frameCounter % 90 === 0) measureChapters();

    const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = clamp(window.scrollY / docMax, 0, 1);
    rulerWrap.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
    stepperWrap?.classList.toggle('is-visible', window.scrollY > 160);

    const { index } = getChapterAtRatio(progress);
    updateActiveChapterUI(index);

    if (endProgressFill) {
      const endFill = clamp((progress - 0.86) / 0.14, 0, 1);
      endProgressFill.style.transform = `scaleX(${endFill.toFixed(3)})`;
    }

    const ctx = rulerCanvas.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 28;
    const h = window.innerHeight;
    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const tickCount = Math.max(44, Math.floor(h / 13));
    const padY = 16;
    const usableH = h - padY * 2;

    for (let i = 0; i <= tickCount; i++) {
      const t = i / tickCount;
      const y = padY + t * usableH;
      const distActive = Math.abs(t - progress);
      const distHover = hoverRatio !== null ? Math.abs(t - hoverRatio) : 1;

      const waveActive = Math.max(0, 1 - distActive * 15);
      const waveHover = Math.max(0, 1 - distHover * 18) * 0.65;
      const wave = Math.max(waveActive, waveHover);
      const isChapterTick = chapterOffsets.some((off) => Math.abs(off - t) < 0.55 / tickCount);

      const len = (isChapterTick ? 11 : i % 5 === 0 ? 8 : 4.5) + wave * 12;
      const alpha = (isChapterTick ? 0.48 : 0.20) + wave * 0.72;

      if (waveActive > 0.24) {
        ctx.strokeStyle = isOverDarkStage
          ? `rgba(198, 146, 68, ${Math.min(1, alpha).toFixed(3)})`
          : `rgba(154, 81, 52, ${Math.min(1, alpha).toFixed(3)})`;
      } else if (isChapterTick) {
        ctx.strokeStyle = `rgba(198, 146, 68, ${Math.min(0.88, alpha + 0.18).toFixed(3)})`;
      } else {
        ctx.strokeStyle = isOverDarkStage
          ? `rgba(251, 246, 238, ${alpha.toFixed(3)})`
          : `rgba(38, 27, 21, ${alpha.toFixed(3)})`;
      }

      ctx.lineWidth = waveActive > 0.45 || isChapterTick ? 1.8 : 1;
      ctx.beginPath();
      ctx.moveTo(w - len, y);
      ctx.lineTo(w - 2, y);
      ctx.stroke();
    }

    const thumbY = padY + progress * usableH;
    ctx.fillStyle = '#C69244';
    ctx.beginPath();
    ctx.roundRect(w - 5, thumbY - 9, 4, 18, 2);
    ctx.fill();

    ctx.restore();
  });
}

/* ==========================================================================
   2. AUTO-HIDING CAPSULE TOP HEADER
   ========================================================================== */
function initAutoHideCapsuleNavbar(): void {
  const header = document.getElementById('site-header');
  if (!header) return;

  let prevY = window.scrollY;
  let downAccum = 0;
  let upAccum = 0;

  window.addEventListener(
    'scroll',
    () => {
      const y = window.scrollY;
      const dy = y - prevY;
      prevY = y;

      if (y < 140) {
        header.classList.remove('is-tucked');
        downAccum = 0;
        upAccum = 0;
        return;
      }

      if (dy > 0) {
        downAccum += dy;
        upAccum = 0;
        if (downAccum > 68) {
          header.classList.add('is-tucked');
        }
      } else if (dy < 0) {
        upAccum += -dy;
        downAccum = 0;
        if (upAccum > 26) {
          header.classList.remove('is-tucked');
        }
      }
    },
    { passive: true },
  );
}

/* ==========================================================================
   3. CHAPTER 03: CLEAN PREMOTIO-STYLE AI PERSONALIZATION STUDIO + LOGO UPLOAD
      Side-by-side 2-card UI + Real-time 1024px PBR Sublimation Mockup Generator
   ========================================================================== */
function initInteractiveStudioWebApp(): void {
  const dropzone = document.getElementById('ai-logo-dropzone');
  const fileInput = document.getElementById('ai-logo-file-input') as HTMLInputElement | null;
  const logoPreviewImg = document.getElementById('ai-logo-preview-img') as HTMLImageElement | null;
  const logoFilenameEl = document.getElementById('ai-logo-filename');
  const logoHintEl = document.getElementById('ai-logo-hint');
  const bgToggleBtn = document.getElementById('ai-logo-bg-toggle');

  const userBubble = document.getElementById('ai-user-bubble');
  const toolThumb = document.getElementById('ai-tool-thumb') as HTMLImageElement | null;
  const toolDesc = document.getElementById('ai-tool-desc');
  const quickPromptsWrap = document.getElementById('ai-quick-prompts');
  const promptForm = document.getElementById('ai-prompt-form') as HTMLFormElement | null;
  const promptInput = document.getElementById('ai-prompt-input') as HTMLInputElement | null;
  const generateBtn = document.getElementById('ai-generate-btn');
  const generateBtnLabel = document.getElementById('ai-generate-btn-label');

  const brandLogoImg = document.getElementById('studio-topbar-logo') as HTMLImageElement | null;
  const viewSwitch = document.getElementById('studio-view-switch');
  const downloadBtn = document.getElementById('studio-download-btn');
  const approveWaBtn = document.getElementById('studio-approve-wa') as HTMLAnchorElement | null;

  const lineTabsWrap = document.getElementById('studio-line-tabs');
  const presetGrid = document.getElementById('studio-preset-grid');

  const variationIcon = document.getElementById('studio-variation-icon') as HTMLImageElement | null;
  const variationText = document.getElementById('studio-variation-text');
  const zoomBtn = document.getElementById('studio-zoom-btn');
  const canvasFrame = document.getElementById('studio-canvas-frame');
  const productBox = document.getElementById('studio-canvas-product');
  const productImg = document.getElementById('studio-canvas-img') as HTMLImageElement | null;
  const aiLoader = document.getElementById('studio-ai-loader');
  const aiLoaderText = document.getElementById('studio-ai-loader-text');
  const toastText = document.getElementById('studio-toast-text');
  const stepsStrip = document.getElementById('studio-steps-strip');

  const styleList = document.getElementById('studio-style-list');
  const placementRow = document.getElementById('studio-placement-row');
  const swatchesWrap = document.getElementById('studio-swatches');
  const subtitleInput = document.getElementById('studio-subtitle-input') as HTMLInputElement | null;
  const qtyWrap = document.getElementById('studio-qty-pills');
  const priceSummary = document.getElementById('studio-price-summary');

  if (!presetGrid || !canvasFrame || !productImg) return;

  let activeTemplateIdx = 0;
  let activeLineFilter: 'todas' | 'sublimacao' | 'personalizados' = 'todas';
  let activeStyleId: AiArtStyleId = AI_PRODUCT_TEMPLATES[0].defaultStyle;
  let activePlacementId: LogoPlacementId = 'central';
  let activePaletteIdx = 1; // Coral Sublimação default for Canga
  let activeQty = 50;
  let customSubtitle = '';
  let activePromptText = '';
  let autoRemoveSolidBg = true;
  let activeDemoKind: 'resort-selo' | 'ff-ouro' | null = 'resort-selo';
  let lastUploadedFile: File | null = null;
  let currentLogo: ProcessedClientLogo | null = null;
  let latestGeneratedUrl = '';
  let viewMode: 'ai' | 'blank' = 'ai';
  let isZoomed = false;
  let hasUploadedCustomLogo = false;
  let hasAdjustedArt = false;
  let hasAdjustedLot = false;
  let generationSeq = 0;
  let subtitleDebounceTimer: number | null = null;

  const generatedThumbCache = new Map<string, string>();

  // Render Official Brand Manual Swatches
  if (swatchesWrap) {
    swatchesWrap.innerHTML = AI_STUDIO_PALETTES.map(
      (pal, i) => `
      <button
        type="button"
        class="inspector-swatch ${i === activePaletteIdx ? 'is-active' : ''}"
        data-spal="${i}"
        style="background:${pal.swatch}"
        title="${pal.name}"
        aria-label="Paleta ${pal.name}"
      ></button>
    `,
    ).join('');
  }

  function renderPresetList(): void {
    if (!presetGrid) return;
    presetGrid.innerHTML = AI_PRODUCT_TEMPLATES.map((tpl, idx) => {
      if (activeLineFilter !== 'todas' && tpl.brandFront !== activeLineFilter) {
        return '';
      }
      const thumbSrc = generatedThumbCache.get(tpl.id) || tpl.baseImage;
      return `
        <button
          type="button"
          class="studio-preset-card ${idx === activeTemplateIdx ? 'is-active' : ''}"
          data-spreset="${idx}"
        >
          <img src="${thumbSrc}" alt="${tpl.name}" width="110" height="110" loading="lazy" class="studio-preset-card__thumb" />
          <span class="studio-preset-card__name">${tpl.name}</span>
          <span class="studio-preset-card__meta">${tpl.shortSpec}</span>
        </button>
      `;
    }).join('');
  }

  function buildCurrentWhatsAppUrl(): string {
    const tpl = AI_PRODUCT_TEMPLATES[activeTemplateIdx];
    const pal = AI_STUDIO_PALETTES[activePaletteIdx];
    const product = CATALOG_PRODUCTS.find((p) => p.id === tpl.productId) ?? CATALOG_PRODUCTS[0];
    const resolved = resolveOptionForQuantity(product, activeQty);
    const logoLabel = currentLogo ? currentLogo.fileName : 'Logo da minha marca';

    let msg =
      `Olá, equipe FF Decoraru! Gerei uma prévia personalizada com IA no site:\n` +
      `• Produto: ${product.name} (${tpl.variationLabel})\n` +
      `• Arquivo da logo testada: ${logoLabel}\n` +
      `• Estilo IA: ${AI_STYLE_LABELS[activeStyleId]} (Posição: ${activePlacementId})\n` +
      `• Paleta: ${pal.name}\n` +
      `• Quantidade estimada: ${resolved.effectiveQty} un. (${formatBRL(resolved.option.price)}${resolved.option.unitSuffix})\n`;

    if (customSubtitle.trim()) {
      msg += `• Texto adicional na peça: "${customSubtitle.trim()}"\n`;
    }
    if (activePromptText.trim()) {
      msg += `• Direção criativa: "${activePromptText.trim()}"\n`;
    }
    msg += `Posso enviar o arquivo original da minha logo aqui pelo WhatsApp para fechar o lote?`;
    return buildGeneralWhatsAppUrl(msg);
  }

  function syncStaticControls(): void {
    const tpl = AI_PRODUCT_TEMPLATES[activeTemplateIdx];
    const pal = AI_STUDIO_PALETTES[activePaletteIdx];
    const product = CATALOG_PRODUCTS.find((p) => p.id === tpl.productId) ?? CATALOG_PRODUCTS[0];
    const resolved = resolveOptionForQuantity(product, activeQty);
    const isSub = tpl.brandFront === 'sublimacao';

    if (brandLogoImg) {
      const targetLogo = isSub
        ? './assets/brand/logo-header-sublimacao.svg'
        : './assets/brand/logo-header-gold.svg';
      if (brandLogoImg.getAttribute('src') !== targetLogo) {
        brandLogoImg.src = targetLogo;
      }
    }

    if (variationIcon) {
      variationIcon.src = isSub ? './assets/brand/symbol-sublimacao.svg' : './assets/brand/symbol-gold.svg';
    }
    if (variationText) {
      variationText.textContent = tpl.variationLabel;
    }

    viewSwitch?.querySelectorAll<HTMLButtonElement>('[data-sview]').forEach((btn) => {
      const isAct = btn.dataset.sview === viewMode;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    if (productImg) {
      if (viewMode === 'blank') {
        productImg.src = tpl.baseImage;
        productImg.alt = `${tpl.name} em branco antes da personalização`;
      } else if (latestGeneratedUrl) {
        productImg.src = latestGeneratedUrl;
        productImg.alt = `${tpl.name} personalizado com ${currentLogo?.fileName || 'sua logo'}`;
      }
    }

    productBox?.classList.toggle('is-zoomed', isZoomed);
    if (zoomBtn) {
      zoomBtn.classList.toggle('is-active', isZoomed);
      zoomBtn.textContent = isZoomed ? 'Ver peça 100%' : 'Zoom trama 135%';
    }

    styleList?.querySelectorAll<HTMLButtonElement>('[data-sstyle]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.sstyle === activeStyleId);
    });

    placementRow?.querySelectorAll<HTMLButtonElement>('[data-splace]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.splace === activePlacementId);
    });

    swatchesWrap?.querySelectorAll<HTMLButtonElement>('[data-spal]').forEach((btn, i) => {
      btn.classList.toggle('is-active', i === activePaletteIdx);
    });

    qtyWrap?.querySelectorAll<HTMLButtonElement>('[data-sqty]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.sqty) === activeQty);
    });

    if (priceSummary) {
      priceSummary.innerHTML = `<span>${resolved.effectiveQty} un. (${pal.name.split(' ')[0]})</span><strong>${formatBRL(resolved.option.price)}${resolved.option.unitSuffix}</strong>`;
    }

    document.querySelectorAll<HTMLButtonElement>('[data-demo-logo]').forEach((btn) => {
      btn.classList.toggle('is-active', !hasUploadedCustomLogo && btn.dataset.demoLogo === activeDemoKind);
    });

    bgToggleBtn?.classList.toggle('is-active', autoRemoveSolidBg);
    bgToggleBtn?.setAttribute('aria-pressed', String(autoRemoveSolidBg));

    stepsStrip?.querySelectorAll<HTMLElement>('[data-ai-step]').forEach((chip) => {
      const stepNum = Number(chip.dataset.aiStep);
      const isDone =
        stepNum === 1 ||
        stepNum === 2 ||
        (stepNum === 3 && (hasAdjustedArt || hasUploadedCustomLogo)) ||
        (stepNum === 4 && hasAdjustedLot);
      chip.classList.toggle('is-done', isDone);
    });

    if (approveWaBtn) {
      approveWaBtn.href = buildCurrentWhatsAppUrl();
    }

    renderPresetList();
  }

  async function runAiGeneration(options?: { showLoader?: boolean; loaderMsg?: string }): Promise<void> {
    if (!currentLogo) return;
    const seq = ++generationSeq;
    const tpl = AI_PRODUCT_TEMPLATES[activeTemplateIdx];
    const pal = AI_STUDIO_PALETTES[activePaletteIdx];
    const showLoader = options?.showLoader ?? false;

    if (showLoader && aiLoader) {
      if (aiLoaderText) {
        aiLoaderText.textContent = options?.loaderMsg || `✦ Sublimando logo em ${tpl.name}...`;
      }
      aiLoader.classList.add('is-generating');
    }
    if (generateBtnLabel && showLoader) {
      generateBtnLabel.textContent = 'Gerando imagem personalizada...';
    }

    const startedAt = performance.now();
    try {
      const result = await generatePersonalizedProductMockup({
        template: tpl,
        logo: currentLogo,
        styleId: activeStyleId,
        placementId: activePlacementId,
        palette: pal,
        customSubtitle,
        userPrompt: activePromptText,
      });

      if (showLoader) {
        const elapsed = performance.now() - startedAt;
        if (elapsed < 220) {
          await new Promise((r) => window.setTimeout(r, 220 - elapsed));
        }
      }

      if (seq !== generationSeq) return;

      latestGeneratedUrl = result.dataUrl;
      generatedThumbCache.set(tpl.id, result.dataUrl);
      viewMode = 'ai';

      if (toolThumb) {
        toolThumb.src = result.dataUrl;
      }
      if (toolDesc) {
        toolDesc.textContent = `${tpl.name} • ${AI_STYLE_LABELS[activeStyleId]}`;
      }
      if (toastText) {
        toastText.innerHTML = `<strong>${tpl.name}</strong> gerada com <strong>${currentLogo.fileName}</strong>`;
      }
      if (userBubble) {
        const promptClean = activePromptText.trim();
        userBubble.textContent = promptClean
          ? `"${promptClean}" em ${tpl.name}`
          : `Aplicar ${currentLogo.fileName} (${AI_STYLE_LABELS[activeStyleId]}) em ${tpl.name}`;
      }

      syncStaticControls();
    } catch (err) {
      console.error('Erro ao gerar prévia personalizada:', err);
    } finally {
      if (seq === generationSeq) {
        aiLoader?.classList.remove('is-generating');
        if (generateBtnLabel) {
          generateBtnLabel.textContent = 'Gerar Produto com Minha Logo';
        }
      }
    }
  }

  async function applyUploadedFile(file: File): Promise<void> {
    lastUploadedFile = file;
    hasUploadedCustomLogo = true;
    activeDemoKind = null;

    if (logoFilenameEl) {
      logoFilenameEl.textContent = file.name;
    }
    if (logoHintEl) {
      logoHintEl.textContent = 'Processando transparência e cores da marca...';
    }

    try {
      const processed = await processClientLogoSource(file, file.name, autoRemoveSolidBg);
      currentLogo = processed;
      if (logoPreviewImg) {
        logoPreviewImg.src = processed.previewDataUrl;
      }
      if (logoHintEl) {
        logoHintEl.innerHTML = processed.hadBgRemoved
          ? 'Fundo branco removido automaticamente • <span class="ai-logo-dropzone__action">Trocar logo</span>'
          : 'Logo pronta com transparência • <span class="ai-logo-dropzone__action">Trocar logo</span>';
      }
      await runAiGeneration({
        showLoader: true,
        loaderMsg: `✦ Aplicando ${file.name} nas dobras do tecido...`,
      });
    } catch {
      if (logoHintEl) {
        logoHintEl.textContent = 'Use um arquivo PNG, SVG, JPG ou WebP válido.';
      }
    }
  }

  // File Input & Drag-and-Drop Logo Upload Handlers
  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (file) {
      void applyUploadedFile(file);
    }
  });

  if (dropzone) {
    ['dragenter', 'dragover'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((evt) => {
      dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        dropzone.classList.remove('is-dragover');
      });
    });
    dropzone.addEventListener('drop', (e) => {
      const dt = (e as DragEvent).dataTransfer;
      const file = dt?.files?.[0];
      if (file) {
        void applyUploadedFile(file);
      }
    });
  }

  bgToggleBtn?.addEventListener('click', () => {
    autoRemoveSolidBg = !autoRemoveSolidBg;
    syncStaticControls();
    if (lastUploadedFile) {
      void applyUploadedFile(lastUploadedFile);
    }
  });

  // 1-Click Demo Logos
  document.querySelectorAll<HTMLButtonElement>('[data-demo-logo]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const kind = (btn.dataset.demoLogo as 'resort-selo' | 'ff-ouro') || 'resort-selo';
      activeDemoKind = kind;
      hasUploadedCustomLogo = false;
      lastUploadedFile = null;
      currentLogo = await createDemoClientLogo(kind);
      if (logoPreviewImg) logoPreviewImg.src = currentLogo.previewDataUrl;
      if (logoFilenameEl) logoFilenameEl.textContent = currentLogo.fileName;
      if (logoHintEl) {
        logoHintEl.innerHTML = 'Logo demo ativa • <span class="ai-logo-dropzone__action">Subir minha logo</span>';
      }
      await runAiGeneration({ showLoader: true });
    });
  });

  function syncPromptToControls(prompt: string): void {
    const p = prompt.toLowerCase();
    if (/padr[aã]o|repetid|monograma|pattern/.test(p)) activeStyleId = 'pattern';
    else if (/onda|mar|praia|litoral|oceano/.test(p)) activeStyleId = 'ondas';
    else if (/aquarela|tropical|folha|bot[aâ]nic|flor/.test(p)) activeStyleId = 'aquarela';
    else if (/esport|corrida|time|geom[eé]tric|listra/.test(p)) activeStyleId = 'esportivo';
    else if (/minimal|limpo|liso|executiv|corporativ|sobri/.test(p)) activeStyleId = 'executivo';

    if (/peito|canto|discret|pequen/.test(p)) activePlacementId = 'peito';
    else if (/grand|ampl|destaque|total/.test(p)) activePlacementId = 'amplo';

    if (/azul|marinho|oceano/.test(p)) activePaletteIdx = 2;
    else if (/verde|bot[aâ]nic|folha|esmeralda/.test(p)) activePaletteIdx = 3;
    else if (/coral|laranja|ver[aã]o|sol/.test(p)) activePaletteIdx = 1;
    else if (/rosa|magenta|ametista|madrinha/.test(p)) activePaletteIdx = 5;
    else if (/preto|escuro|cacau|noite/.test(p)) activePaletteIdx = 4;
    else if (/branco|cru|natural|algod[aã]o|creme|areia/.test(p)) activePaletteIdx = 0;
  }

  // Quick Style Prompt Chips, Prompt Input Form & Primary Generate Button
  quickPromptsWrap?.addEventListener('click', (e) => {
    const chip = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-ai-quick]');
    if (!chip) return;
    const text = chip.dataset.aiQuick || '';
    activePromptText = text;
    if (promptInput) promptInput.value = text;
    syncPromptToControls(text);
    hasAdjustedArt = true;
    quickPromptsWrap.querySelectorAll('[data-ai-quick]').forEach((c) => c.classList.toggle('is-active', c === chip));
    void runAiGeneration({ showLoader: true });
  });

  promptForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    activePromptText = promptInput?.value || '';
    if (activePromptText.trim()) syncPromptToControls(activePromptText);
    hasAdjustedArt = true;
    void runAiGeneration({ showLoader: true });
  });

  generateBtn?.addEventListener('click', () => {
    if (promptInput && promptInput.value.trim()) {
      activePromptText = promptInput.value.trim();
      syncPromptToControls(activePromptText);
    }
    void runAiGeneration({ showLoader: true });
  });

  // Left Rail Line Tabs & Product Template Cards
  lineTabsWrap?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-sline]');
    if (!btn) return;
    activeLineFilter = (btn.dataset.sline as 'todas' | 'sublimacao' | 'personalizados') || 'todas';
    lineTabsWrap.querySelectorAll('[data-sline]').forEach((el) => el.classList.toggle('is-active', el === btn));
    const firstMatch = AI_PRODUCT_TEMPLATES.findIndex(
      (t) => activeLineFilter === 'todas' || t.brandFront === activeLineFilter,
    );
    if (firstMatch >= 0) {
      activeTemplateIdx = firstMatch;
      const tpl = AI_PRODUCT_TEMPLATES[activeTemplateIdx];
      activeStyleId = tpl.defaultStyle;
      activePaletteIdx = tpl.brandFront === 'personalizados' ? 0 : 1;
    }
    void runAiGeneration({ showLoader: true });
  });

  presetGrid.addEventListener('click', (e) => {
    const card = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-spreset]');
    if (!card) return;
    activeTemplateIdx = Number(card.dataset.spreset || 0);
    const tpl = AI_PRODUCT_TEMPLATES[activeTemplateIdx];
    activeStyleId = tpl.defaultStyle;
    if (tpl.brandFront === 'personalizados') {
      activePaletteIdx = 0;
    } else if (activePaletteIdx === 0 && tpl.id === 'canga') {
      activePaletteIdx = 1;
    }
    void runAiGeneration({ showLoader: true });
  });

  // Topbar Before/After View Switch, Zoom 135%, and High-Res PNG Download
  viewSwitch?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-sview]');
    if (!btn) return;
    viewMode = (btn.dataset.sview as 'ai' | 'blank') || 'ai';
    syncStaticControls();
  });

  zoomBtn?.addEventListener('click', () => {
    isZoomed = !isZoomed;
    syncStaticControls();
  });

  downloadBtn?.addEventListener('click', () => {
    if (!latestGeneratedUrl) return;
    const tpl = AI_PRODUCT_TEMPLATES[activeTemplateIdx];
    const dlImg = new Image();
    dlImg.crossOrigin = 'anonymous';
    dlImg.onload = () => {
      const c = document.createElement('canvas');
      c.width = dlImg.naturalWidth || 1024;
      c.height = dlImg.naturalHeight || 1024;
      c.getContext('2d')!.drawImage(dlImg, 0, 0);
      const pngUrl = c.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = `ffdecoraru-${tpl.id}-personalizado-ia.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    };
    dlImg.src = latestGeneratedUrl;
  });

  // Right Inspector Controls
  styleList?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-sstyle]');
    if (!btn) return;
    activeStyleId = (btn.dataset.sstyle as AiArtStyleId) || 'aquarela';
    activePromptText = '';
    if (promptInput) promptInput.value = '';
    quickPromptsWrap?.querySelectorAll('[data-ai-quick]').forEach((c) => c.classList.remove('is-active'));
    hasAdjustedArt = true;
    void runAiGeneration({ showLoader: false });
  });

  placementRow?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-splace]');
    if (!btn) return;
    activePlacementId = (btn.dataset.splace as LogoPlacementId) || 'central';
    hasAdjustedArt = true;
    void runAiGeneration({ showLoader: false });
  });

  swatchesWrap?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-spal]');
    if (!btn) return;
    activePaletteIdx = Number(btn.dataset.spal || 0);
    activePromptText = '';
    if (promptInput) promptInput.value = '';
    hasAdjustedArt = true;
    void runAiGeneration({ showLoader: false });
  });

  subtitleInput?.addEventListener('input', () => {
    customSubtitle = subtitleInput.value;
    hasAdjustedArt = true;
    if (subtitleDebounceTimer !== null) {
      window.clearTimeout(subtitleDebounceTimer);
    }
    subtitleDebounceTimer = window.setTimeout(() => {
      void runAiGeneration({ showLoader: false });
    }, 180);
  });

  qtyWrap?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-sqty]');
    if (!btn) return;
    activeQty = Number(btn.dataset.sqty || 50);
    hasAdjustedLot = true;
    syncStaticControls();
  });

  // Initial Bootstrap with Demo Resort Seal Logo
  renderPresetList();
  void (async () => {
    try {
      currentLogo = await createDemoClientLogo('resort-selo');
      if (logoPreviewImg) logoPreviewImg.src = currentLogo.previewDataUrl;
      if (logoFilenameEl) logoFilenameEl.textContent = 'Suba sua logo (Demo Vila Coral)';
      await runAiGeneration({ showLoader: false });
    } catch (err) {
      console.error('Falha ao inicializar logo demo do Estúdio IA:', err);
      syncStaticControls();
    }
  })();
}

/* ==========================================================================
   4. CHAPTER 04: PORTRAIT / LANDSCAPE INTERACTIVE FORMAT STAGE (Premotio #export)
   ========================================================================== */
function initPortraitLandscapeFormatStage(): void {
  const orientSwitch = document.getElementById('frame-orientation-switch');
  const typeSwitch = document.getElementById('frame-type-switch');
  const ratioSwitch = document.getElementById('frame-ratio-switch');
  const sceneSwitch = document.getElementById('frame-scene-switch');
  const sizeSwitch = document.getElementById('frame-size-switch');
  const artSwitch = document.getElementById('frame-art-switch');

  const stageBox = document.getElementById('format-stage-box');
  const ghostPortrait = document.getElementById('format-ghost-portrait');
  const ghostLandscape = document.getElementById('format-ghost-landscape');
  const morphBox = document.getElementById('frame-morph-box');
  const morphImg = document.getElementById('frame-morph-img') as HTMLImageElement | null;
  const dimTop = document.getElementById('frame-dim-top');
  const dimSide = document.getElementById('frame-dim-side');
  const metaPill = document.getElementById('format-stage-meta');
  const morphLabel = document.getElementById('frame-morph-dim');
  const morphPrice = document.getElementById('frame-morph-price');
  const morphWa = document.getElementById('frame-morph-wa') as HTMLAnchorElement | null;

  if (!orientSwitch || !typeSwitch || !sizeSwitch || !morphBox) return;

  let orientation: 'retrato' | 'paisagem' = 'retrato';
  let productType: 'quadros-personalizados' | 'tela-personalizada' = 'quadros-personalizados';
  let ratioFilter: 'todos' | 'classico' | 'panoramico' | 'galeria' = 'todos';
  let wallMode = false;
  let selectedIdx = 2; // 60 x 80 cm default
  let selectedArtIdx = 0;

  if (artSwitch) {
    artSwitch.innerHTML = FRAME_ARTWORKS.map(
      (art, idx) => `
      <button
        type="button"
        class="format-art-btn ${idx === 0 ? 'is-active' : ''}"
        data-fart="${idx}"
        title="${art.label}"
        aria-label="Testar estampa ${art.label}"
      >
        <img src="${art.image}" alt="${art.label}" width="44" height="44" loading="lazy" />
      </button>
    `,
    ).join('');
  }

  function parseBaseDimensions(label: string): { shortCm: number; longCm: number } {
    const m = label.match(/(\d+)\s*x\s*(\d+)/i);
    if (!m) return { shortCm: 60, longCm: 80 };
    const a = Number(m[1]);
    const b = Number(m[2]);
    return { shortCm: Math.min(a, b), longCm: Math.max(a, b) };
  }

  function matchesRatioFamily(shortCm: number, longCm: number): boolean {
    if (ratioFilter === 'todos') return true;
    const ratio = longCm / Math.max(1, shortCm);
    if (ratioFilter === 'galeria') return ratio >= 2.8; // 30x90, 40x120, 50x150 (1:3)
    if (ratioFilter === 'panoramico') return ratio >= 1.9 && ratio < 2.8; // 30x60, 40x80, 50x100, 60x120, 80x160 (1:2)
    return ratio < 1.9; // 40x60, 50x70, 60x80, 70x90, 80x100, 90x110
  }

  function render(): void {
    const product = CATALOG_PRODUCTS.find((p) => p.id === productType)!;
    const safeIdx = clamp(selectedIdx, 0, product.options.length - 1);
    const opt = product.options[safeIdx];
    const { shortCm, longCm } = parseBaseDimensions(opt.label);

    const widthCm = orientation === 'retrato' ? shortCm : longCm;
    const heightCm = orientation === 'retrato' ? longCm : shortCm;
    const areaM2 = ((widthCm * heightCm) / 10000).toFixed(2).replace('.', ',');
    const orientLabel = orientation === 'retrato' ? 'Retrato (Vertical)' : 'Paisagem (Horizontal)';

    orientSwitch?.querySelectorAll<HTMLButtonElement>('[data-forient]').forEach((btn) => {
      const isAct = btn.dataset.forient === orientation;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    typeSwitch?.querySelectorAll<HTMLButtonElement>('[data-frame-type]').forEach((btn) => {
      const isAct = btn.dataset.frameType === productType;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-pressed', String(isAct));
    });

    ratioSwitch?.querySelectorAll<HTMLButtonElement>('[data-fratio]').forEach((btn) => {
      const isAct = btn.dataset.fratio === ratioFilter;
      btn.classList.toggle('is-active', isAct);
    });

    sceneSwitch?.querySelectorAll<HTMLButtonElement>('[data-fscene]').forEach((btn) => {
      const isAct = (btn.dataset.fscene === 'parede') === wallMode;
      btn.classList.toggle('is-active', isAct);
    });

    artSwitch?.querySelectorAll<HTMLButtonElement>('[data-fart]').forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === selectedArtIdx);
    });

    if (sizeSwitch) {
      sizeSwitch.innerHTML = product.options
        .map((o, i) => {
          const dims = parseBaseDimensions(o.label);
          if (!matchesRatioFamily(dims.shortCm, dims.longCm)) return '';
          const w = orientation === 'retrato' ? dims.shortCm : dims.longCm;
          const h = orientation === 'retrato' ? dims.longCm : dims.shortCm;
          return `
            <button
              type="button"
              class="app-switch__pill ${i === safeIdx ? 'is-active' : ''}"
              data-frame-idx="${i}"
              aria-pressed="${i === safeIdx}"
            >${w}×${h} cm</button>
          `;
        })
        .join('');
    }

    // Physical morphing scale: 200cm reference sofa = 300px => 1.50 px/cm in wall mode, 1.68 px/cm in studio mode
    const scalePx = wallMode ? 1.48 : 1.68;
    const boxW = Math.round(clamp(widthCm * scalePx, 52, 292));
    const boxH = Math.round(clamp(heightCm * scalePx, 52, 268));

    if (morphBox) {
      morphBox.style.width = `${boxW}px`;
      morphBox.style.height = `${boxH}px`;
      morphBox.classList.toggle('is-tela-only', productType === 'tela-personalizada');
    }

    stageBox?.classList.toggle('is-wall-mode', wallMode);
    ghostPortrait?.classList.toggle('is-highlighted', orientation === 'retrato');
    ghostLandscape?.classList.toggle('is-highlighted', orientation === 'paisagem');

    const art = FRAME_ARTWORKS[selectedArtIdx];
    if (morphImg && art && morphImg.getAttribute('src') !== art.image) {
      morphImg.src = art.image;
      morphImg.alt = `${art.label} em formato ${orientLabel}`;
    }

    if (dimTop) dimTop.textContent = `${widthCm} cm`;
    if (dimSide) dimSide.textContent = `${heightCm} cm`;

    if (metaPill) {
      metaPill.textContent = `${orientLabel} • Área ${areaM2} m² • Fixação c/ velcro`;
    }

    if (morphLabel) {
      morphLabel.textContent = `${widthCm} × ${heightCm} cm • ${orientLabel} • ${
        productType === 'quadros-personalizados' ? 'Quadro Completo Borda Infinita' : 'Tela Avulsa p/ Velcro'
      }`;
    }
    if (morphPrice) {
      morphPrice.textContent = `${formatBRL(opt.price)}${opt.unitSuffix}`;
    }
    if (morphWa) {
      const baseWa = buildProductWhatsAppUrl(product, safeIdx);
      const orientNote = encodeURIComponent(`\n• Orientação escolhida: ${orientLabel} (${widthCm} x ${heightCm} cm)`);
      morphWa.href = `${baseWa}${orientNote}`;
    }
  }

  orientSwitch.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-forient]');
    if (!btn) return;
    orientation = (btn.dataset.forient as 'retrato' | 'paisagem') || 'retrato';
    render();
  });

  typeSwitch.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-frame-type]');
    if (!btn) return;
    productType = btn.dataset.frameType as 'quadros-personalizados' | 'tela-personalizada';
    render();
  });

  ratioSwitch?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-fratio]');
    if (!btn) return;
    ratioFilter = (btn.dataset.fratio as 'todos' | 'classico' | 'panoramico' | 'galeria') || 'todos';
    const product = CATALOG_PRODUCTS.find((p) => p.id === productType)!;
    const firstValid = product.options.findIndex((o) => {
      const d = parseBaseDimensions(o.label);
      return matchesRatioFamily(d.shortCm, d.longCm);
    });
    if (firstValid >= 0) selectedIdx = firstValid;
    render();
  });

  sceneSwitch?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-fscene]');
    if (!btn) return;
    wallMode = btn.dataset.fscene === 'parede';
    render();
  });

  sizeSwitch.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-frame-idx]');
    if (!btn) return;
    selectedIdx = Number(btn.dataset.frameIdx || 0);
    render();
  });

  artSwitch?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-fart]');
    if (!btn) return;
    selectedArtIdx = Number(btn.dataset.fart || 0);
    render();
  });

  render();
}

/* ==========================================================================
   5. CHAPTER 05: WHOLESALE LOT SWITCHER WITH ROLLING DIGITS
   ========================================================================== */
function initWholesaleRollingTierSwitcher(): void {
  const switchWrap = document.getElementById('wholesale-tier-switch');
  const cardsWrap = document.getElementById('wholesale-cards-grid');

  if (!switchWrap || !cardsWrap) return;

  let activeTierIdx = 2;

  cardsWrap.innerHTML = WHOLESALE_LINES.map((line, lineIdx) => {
    const product = CATALOG_PRODUCTS.find((p) => p.id === line.productId)!;
    const priceTrackHtml = line.tiers
      .map((p) => `<span class="price-roll__row">${formatBRL(p)}</span>`)
      .join('');

    return `
      <article class="wholesale-card" data-wline="${lineIdx}">
        <div class="wholesale-card__top">
          <img src="${line.image}" alt="${line.title}" width="72" height="72" loading="lazy" class="wholesale-card__thumb" />
          <div>
            <h3 class="wholesale-card__title">${line.title}</h3>
            <p class="wholesale-card__sub">${line.subtitle}</p>
          </div>
        </div>

        <div class="wholesale-card__price-wrap">
          <div class="price-roll" aria-live="polite">
            <div class="price-roll__strip" data-roll-strip="${lineIdx}">
              ${priceTrackHtml}
            </div>
          </div>
          <span class="wholesale-card__unit">${line.unit}</span>
          <span class="wholesale-card__badge" data-roll-badge="${lineIdx}"></span>
        </div>

        <div class="wholesale-card__meta" data-roll-meta="${lineIdx}"></div>

        <a
          href="${buildProductWhatsAppUrl(product, activeTierIdx, TIER_SAMPLE_QTYS[activeTierIdx])}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--whatsapp wholesale-card__cta"
          data-roll-wa="${lineIdx}"
        >
          Orçar lote no WhatsApp (${BRAND_CONTACT.whatsappDisplay})
        </a>
      </article>
    `;
  }).join('');

  function syncTier(): void {
    switchWrap?.querySelectorAll<HTMLButtonElement>('[data-wtier]').forEach((btn) => {
      const isAct = Number(btn.dataset.wtier) === activeTierIdx;
      btn.classList.toggle('is-active', isAct);
      btn.setAttribute('aria-checked', String(isAct));
    });

    WHOLESALE_LINES.forEach((line, lineIdx) => {
      const product = CATALOG_PRODUCTS.find((p) => p.id === line.productId)!;
      const basePrice = line.tiers[0];
      const currPrice = line.tiers[activeTierIdx];
      const sampleQty = TIER_SAMPLE_QTYS[activeTierIdx];
      const savingsPct = Math.round(((basePrice - currPrice) / basePrice) * 100);
      const totalEst = currPrice * sampleQty;

      const strip = cardsWrap?.querySelector<HTMLElement>(`[data-roll-strip="${lineIdx}"]`);
      if (strip) {
        strip.style.transform = `translate3d(0, -${activeTierIdx * 20}%, 0)`;
      }

      const badge = cardsWrap?.querySelector<HTMLElement>(`[data-roll-badge="${lineIdx}"]`);
      if (badge) {
        badge.textContent = savingsPct > 0 ? `-${savingsPct}% vs. 10 un.` : 'Lote inicial';
        badge.classList.toggle('is-discount', savingsPct > 0);
      }

      const meta = cardsWrap?.querySelector<HTMLElement>(`[data-roll-meta="${lineIdx}"]`);
      if (meta) {
        meta.textContent = `Faixa ${TIER_LABELS[activeTierIdx]} • Exemplo ${sampleQty} un. = ${formatBRL(totalEst)}`;
      }

      const wa = cardsWrap?.querySelector<HTMLAnchorElement>(`[data-roll-wa="${lineIdx}"]`);
      if (wa) {
        wa.href = buildProductWhatsAppUrl(product, activeTierIdx, sampleQty);
      }
    });
  }

  switchWrap.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-wtier]');
    if (!btn) return;
    activeTierIdx = Number(btn.dataset.wtier || 0);
    syncTier();
  });

  syncTier();
}

/* ==========================================================================
   6. CHAPTER 08: CLOSING STAGE FLOATING PARALLAX CARDS
   ========================================================================== */
function initClosingParallaxStage(): void {
  const stage = document.getElementById('closing-parallax-stage');
  if (!stage || prefersReducedMotion()) return;

  const cards = Array.from(stage.querySelectorAll<HTMLElement>('[data-closing-card]'));
  if (cards.length === 0) return;

  const target = { x: 0, y: 0 };
  const curr = { x: 0, y: 0 };

  stage.addEventListener(
    'pointermove',
    (e) => {
      const r = stage.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      target.y = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    },
    { passive: true },
  );

  stage.addEventListener(
    'pointerleave',
    () => {
      target.x = 0;
      target.y = 0;
    },
    { passive: true },
  );

  subscribeFrame((timeSec) => {
    const r = stage.getBoundingClientRect();
    if (r.bottom < -80 || r.top > window.innerHeight + 80) return;

    curr.x += (target.x - curr.x) * 0.08;
    curr.y += (target.y - curr.y) * 0.08;

    cards.forEach((card, i) => {
      const depth = Number(card.dataset.depth || 18);
      const baseRot = Number(card.dataset.rot || 0);
      const bob = Math.sin(timeSec * 0.8 + i * 1.1) * 5;
      const tx = -curr.x * depth;
      const ty = -curr.y * depth * 0.75 + bob;
      card.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${(baseRot + curr.x * 2.5).toFixed(1)}deg)`;
    });
  });
}
