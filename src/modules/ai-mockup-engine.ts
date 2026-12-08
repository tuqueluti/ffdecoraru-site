/**
 * FF Decoraru AI Sublimation & Product Mockup Generator
 * Combines cloud Gemini Multimodal Image API (when billed quota is active) with a
 * deterministic 1024x1024 Float32 PBR Cloth-Displacement, Auto-Background-Knockout,
 * and Dye-Sublimation Fiber Renderer over real unprinted DSLR studio garments.
 */

export type AiArtStyleId = 'aquarela' | 'executivo' | 'ondas' | 'pattern' | 'esportivo';

export type LogoPlacementId = 'central' | 'peito' | 'amplo';

export interface LogoZone {
  cx: number;
  cy: number;
  maxW: number;
  maxH: number;
  angleDeg?: number;
  opacity?: number;
}

export interface AiProductTemplate {
  id: string;
  productId: string;
  name: string;
  shortSpec: string;
  brandFront: 'sublimacao' | 'personalizados';
  variationLabel: string;
  showcaseThumb: string;
  baseImage: string;
  maskImage: string;
  displacementPx: number;
  shadowGamma: number;
  defaultStyle: AiArtStyleId;
  zones: Record<LogoPlacementId, LogoZone[]>;
}

export const AI_PRODUCT_TEMPLATES: AiProductTemplate[] = [
  {
    id: 'canga',
    productId: 'canga-personalizada',
    name: 'Canga Praia 85x135',
    shortSpec: 'Four Way • Sublimação',
    brandFront: 'sublimacao',
    variationLabel: 'Variação 03 • Pintura Colorida',
    showcaseThumb: './assets/products/canga-personalizada.webp?v=4k',
    baseImage: './assets/studio-bases/base-canga.webp',
    maskImage: './assets/studio-bases/mask-canga.webp',
    displacementPx: 10.5,
    shadowGamma: 1.16,
    defaultStyle: 'aquarela',
    zones: {
      central: [{ cx: 0.5, cy: 0.51, maxW: 0.36, maxH: 0.24 }],
      peito: [{ cx: 0.63, cy: 0.72, maxW: 0.22, maxH: 0.14 }],
      amplo: [{ cx: 0.5, cy: 0.51, maxW: 0.52, maxH: 0.34 }],
    },
  },
  {
    id: 'canga-saquinho',
    productId: 'canga-com-saquinho',
    name: 'Canga + Saquinho',
    shortSpec: 'Kit Verão • Four Way',
    brandFront: 'sublimacao',
    variationLabel: 'Variação 03 • Pintura Colorida',
    showcaseThumb: './assets/products/canga-com-saquinho.webp?v=4k',
    baseImage: './assets/studio-bases/base-canga-saquinho.webp',
    maskImage: './assets/studio-bases/mask-canga-saquinho.webp',
    displacementPx: 8.5,
    shadowGamma: 1.18,
    defaultStyle: 'ondas',
    zones: {
      central: [
        { cx: 0.365, cy: 0.505, maxW: 0.25, maxH: 0.18, angleDeg: 0 },
        { cx: 0.742, cy: 0.548, maxW: 0.125, maxH: 0.10, angleDeg: 0, opacity: 0.94 },
      ],
      peito: [
        { cx: 0.365, cy: 0.64, maxW: 0.18, maxH: 0.12, angleDeg: 0 },
        { cx: 0.742, cy: 0.548, maxW: 0.115, maxH: 0.09, angleDeg: 0, opacity: 0.92 },
      ],
      amplo: [
        { cx: 0.365, cy: 0.505, maxW: 0.32, maxH: 0.24, angleDeg: 0 },
        { cx: 0.742, cy: 0.548, maxW: 0.145, maxH: 0.12, angleDeg: 0, opacity: 0.95 },
      ],
    },
  },
  {
    id: 'bolsa',
    productId: 'bolsa-35x37',
    name: 'Bolsa Oxford 35x37',
    shortSpec: 'Nylon 600 • Eventos B2B',
    brandFront: 'personalizados',
    variationLabel: 'Variação 01 • Dourada Clássica',
    showcaseThumb: './assets/products/bolsa-35x37.webp?v=4k',
    baseImage: './assets/studio-bases/base-bolsa.webp',
    maskImage: './assets/studio-bases/mask-bolsa.webp',
    displacementPx: 5.5,
    shadowGamma: 1.12,
    defaultStyle: 'executivo',
    zones: {
      central: [{ cx: 0.5, cy: 0.62, maxW: 0.31, maxH: 0.21 }],
      peito: [{ cx: 0.5, cy: 0.54, maxW: 0.22, maxH: 0.14 }],
      amplo: [{ cx: 0.5, cy: 0.62, maxW: 0.41, maxH: 0.28 }],
    },
  },
  {
    id: 'toalha',
    productId: 'toalha-personalizada',
    name: 'Toalha Praia 75x135',
    shortSpec: 'Microfibra #197 g/m²',
    brandFront: 'sublimacao',
    variationLabel: 'Variação 03 • Pintura Colorida',
    showcaseThumb: './assets/products/toalha-personalizada.webp?v=4k',
    baseImage: './assets/studio-bases/base-toalha.webp',
    maskImage: './assets/studio-bases/mask-toalha.webp',
    displacementPx: 8.5,
    shadowGamma: 1.15,
    defaultStyle: 'aquarela',
    zones: {
      central: [{ cx: 0.5, cy: 0.5, maxW: 0.38, maxH: 0.25 }],
      peito: [{ cx: 0.65, cy: 0.74, maxW: 0.23, maxH: 0.14 }],
      amplo: [{ cx: 0.5, cy: 0.5, maxW: 0.54, maxH: 0.36 }],
    },
  },
  {
    id: 'dryfit',
    productId: 'camiseta-basica-curta',
    name: 'Camiseta Dryfit UV',
    shortSpec: 'Colmeia • Equipes',
    brandFront: 'sublimacao',
    variationLabel: 'Variação 03 • Pintura Colorida',
    showcaseThumb: './assets/products/camiseta-gola-v.webp?v=4k',
    baseImage: './assets/studio-bases/base-dryfit.webp',
    maskImage: './assets/studio-bases/mask-dryfit.webp',
    displacementPx: 8.0,
    shadowGamma: 1.18,
    defaultStyle: 'esportivo',
    zones: {
      central: [{ cx: 0.5, cy: 0.41, maxW: 0.25, maxH: 0.16 }],
      peito: [{ cx: 0.585, cy: 0.345, maxW: 0.115, maxH: 0.085 }],
      amplo: [{ cx: 0.5, cy: 0.43, maxW: 0.33, maxH: 0.23 }],
    },
  },
  {
    id: 'quadro',
    productId: 'quadros-personalizados',
    name: 'Quadro Borda Infinita',
    shortSpec: '14 medidas • Velcro',
    brandFront: 'personalizados',
    variationLabel: 'Variação 01 • Dourada Clássica',
    showcaseThumb: './assets/products/quadros-personalizados.webp?v=4k',
    baseImage: './assets/studio-bases/base-quadro.webp',
    maskImage: './assets/studio-bases/mask-quadro.webp',
    displacementPx: 2.2,
    shadowGamma: 1.06,
    defaultStyle: 'executivo',
    zones: {
      central: [{ cx: 0.5, cy: 0.445, maxW: 0.27, maxH: 0.21 }],
      peito: [{ cx: 0.5, cy: 0.60, maxW: 0.18, maxH: 0.12 }],
      amplo: [{ cx: 0.5, cy: 0.445, maxW: 0.36, maxH: 0.29 }],
    },
  },
];

export interface ProcessedClientLogo {
  canvas: HTMLCanvasElement;
  previewDataUrl: string;
  base64Png: string;
  fileName: string;
  primaryColor: string;
  secondaryColor: string;
  avgLuminance: number;
  hadBgRemoved: boolean;
}

export interface AiGenerationRequest {
  template: AiProductTemplate;
  logo: ProcessedClientLogo;
  styleId: AiArtStyleId;
  placementId: LogoPlacementId;
  palette: {
    id: string;
    name: string;
    bgHex: string;
    accentHex: string;
    secondaryHex: string;
    isNaturalFabric?: boolean;
  };
  customSubtitle?: string;
  userPrompt?: string;
}

export interface AiGenerationResult {
  dataUrl: string;
  engineLabel: string;
  summaryLog: string;
}

const imageCache = new Map<string, Promise<HTMLImageElement>>();

function loadImage(src: string): Promise<HTMLImageElement> {
  const cached = imageCache.get(src);
  if (cached) return cached;
  const p = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Falha ao carregar imagem: ${src}`));
    img.src = src;
  });
  imageCache.set(src, p);
  return p;
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  const n = parseInt(full, 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

/**
 * Loads an uploaded File or URL (.png, .svg, .jpg, .webp), optionally removes flat white/solid
 * rectangular JPG backgrounds via 4-corner flood-fill alpha matting, trims empty margins,
 * and extracts the logo's dominant brand colors.
 */
export async function processClientLogoSource(
  source: File | string,
  fileName: string,
  autoRemoveSolidBg = true,
): Promise<ProcessedClientLogo> {
  const url = typeof source === 'string' ? source : URL.createObjectURL(source);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Formato de imagem inválido'));
      el.src = url;
    });

    const maxDim = 768;
    const natW = Math.max(1, img.naturalWidth || img.width || 400);
    const natH = Math.max(1, img.naturalHeight || img.height || 400);
    const scale = Math.min(1, maxDim / Math.max(natW, natH));
    const w = Math.max(1, Math.round(natW * scale));
    const h = Math.max(1, Math.round(natH * scale));

    const work = document.createElement('canvas');
    work.width = w;
    work.height = h;
    const ctx = work.getContext('2d', { willReadFrequently: true })!;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);

    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;

    // Detect whether image has an opaque uniform light/white background box
    const corners = [
      0,
      (w - 1) * 4,
      (h - 1) * w * 4,
      ((h - 1) * w + (w - 1)) * 4,
    ];
    const opaqueCorners = corners.every((idx) => d[idx + 3] > 245);
    const br = (d[corners[0]] + d[corners[1]] + d[corners[2]] + d[corners[3]]) / 4;
    const bg = (d[corners[0] + 1] + d[corners[1] + 1] + d[corners[2] + 1] + d[corners[3] + 1]) / 4;
    const bb = (d[corners[0] + 2] + d[corners[1] + 2] + d[corners[2] + 2] + d[corners[3] + 2]) / 4;
    const cornerSpread = corners.reduce(
      (mx, idx) => Math.max(mx, Math.hypot(d[idx] - br, d[idx + 1] - bg, d[idx + 2] - bb)),
      0,
    );

    let hadBgRemoved = false;
    if (autoRemoveSolidBg && opaqueCorners && cornerSpread < 26 && (br + bg + bb) / 3 > 215) {
      hadBgRemoved = true;
      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let qHead = 0;
      let qTail = 0;

      const pushIfBg = (px: number, py: number) => {
        const pIdx = py * w + px;
        if (visited[pIdx]) return;
        const o = pIdx * 4;
        const dist = Math.hypot(d[o] - br, d[o + 1] - bg, d[o + 2] - bb);
        if (dist < 44) {
          visited[pIdx] = 1;
          queue[qTail++] = pIdx;
        }
      };

      for (let x = 0; x < w; x++) {
        pushIfBg(x, 0);
        pushIfBg(x, h - 1);
      }
      for (let y = 0; y < h; y++) {
        pushIfBg(0, y);
        pushIfBg(w - 1, y);
      }

      while (qHead < qTail) {
        const curr = queue[qHead++];
        const cx = curr % w;
        const cy = (curr / w) | 0;
        const o = curr * 4;
        const dist = Math.hypot(d[o] - br, d[o + 1] - bg, d[o + 2] - bb);
        // Smooth anti-aliased alpha ramp on logo edges
        const alphaScale = dist <= 16 ? 0 : Math.min(1, (dist - 16) / 28);
        d[o + 3] = Math.round(d[o + 3] * alphaScale);

        if (cx > 0) pushIfBg(cx - 1, cy);
        if (cx + 1 < w) pushIfBg(cx + 1, cy);
        if (cy > 0) pushIfBg(cx, cy - 1);
        if (cy + 1 < h) pushIfBg(cx, cy + 1);
      }
      ctx.putImageData(imgData, 0, 0);
    }

    // Trim transparent bounding box + extract dominant logo colors
    let minX = w;
    let minY = h;
    let maxX = 0;
    let maxY = 0;
    let lumSum = 0;
    let opaqueCount = 0;
    let rAcc = 0;
    let gAcc = 0;
    let bAcc = 0;
    let chromaWeightSum = 0;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const o = (y * w + x) * 4;
        const a = d[o + 3];
        if (a > 24) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;

          const r = d[o];
          const g = d[o + 1];
          const b = d[o + 2];
          const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          lumSum += lum;
          opaqueCount++;

          const sat = Math.max(r, g, b) - Math.min(r, g, b);
          const weight = (a / 255) * (1 + sat * 0.04);
          rAcc += r * weight;
          gAcc += g * weight;
          bAcc += b * weight;
          chromaWeightSum += weight;
        }
      }
    }

    if (maxX < minX || maxY < minY) {
      minX = 0;
      minY = 0;
      maxX = w - 1;
      maxY = h - 1;
    }

    const pad = 6;
    const cropX = Math.max(0, minX - pad);
    const cropY = Math.max(0, minY - pad);
    const cropW = Math.min(w - cropX, maxX - minX + 1 + pad * 2);
    const cropH = Math.min(h - cropY, maxY - minY + 1 + pad * 2);

    const trimmed = document.createElement('canvas');
    trimmed.width = Math.max(1, cropW);
    trimmed.height = Math.max(1, cropH);
    const tCtx = trimmed.getContext('2d')!;
    tCtx.drawImage(work, cropX, cropY, cropW, cropH, 0, 0, trimmed.width, trimmed.height);

    const avgLuminance = opaqueCount > 0 ? lumSum / opaqueCount : 120;
    const primaryColor =
      chromaWeightSum > 0
        ? rgbToHex(rAcc / chromaWeightSum, gAcc / chromaWeightSum, bAcc / chromaWeightSum)
        : '#C69244';

    const previewDataUrl = trimmed.toDataURL('image/png');
    const base64Png = previewDataUrl.split(',')[1] || '';

    return {
      canvas: trimmed,
      previewDataUrl,
      base64Png,
      fileName,
      primaryColor,
      secondaryColor: avgLuminance > 170 ? '#261B15' : '#FBF6EE',
      avgLuminance,
      hadBgRemoved,
    };
  } finally {
    if (typeof source !== 'string') {
      URL.revokeObjectURL(url);
    }
  }
}

/**
 * Generates an instant crisp vector demo seal ("RESORT ATLÂNTICO" or official FF Decoraru Gold)
 * so visitors can test AI personalization in 1 click even before uploading their own file.
 */
export async function createDemoClientLogo(kind: 'ff-ouro' | 'resort-selo'): Promise<ProcessedClientLogo> {
  if (kind === 'ff-ouro') {
    return processClientLogoSource(
      './assets/brand/logo-vertical-light-gold.svg',
      'FF_Decoraru_Ouro.svg',
      false,
    );
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 520 320" width="520" height="320">
      <g fill="none" stroke="#1E3A4C" stroke-width="5">
        <circle cx="260" cy="112" r="64" stroke="#C69244" stroke-width="4.5"/>
        <path d="M214 126 C234 112, 250 112, 260 124 C272 136, 290 136, 306 122" stroke="#199FB1" stroke-width="5" stroke-linecap="round"/>
        <path d="M260 66 L260 104 M242 78 L260 104 M278 78 L260 104" stroke="#C69244" stroke-width="4.5" stroke-linecap="round"/>
      </g>
      <text x="260" y="226" text-anchor="middle" font-family="Georgia, serif" font-weight="700" font-size="40" letter-spacing="5" fill="#1E293B">VILA CORAL</text>
      <text x="260" y="264" text-anchor="middle" font-family="Arial, sans-serif" font-weight="600" font-size="17" letter-spacing="7" fill="#9A5134">BEACH RESORT • SC</text>
    </svg>
  `.trim();
  const dataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return processClientLogoSource(dataUrl, 'Logo_Vila_Coral_Resort.svg', false);
}

function applyPromptOverrides(
  prompt: string,
  baseStyle: AiArtStyleId,
  basePlacement: LogoPlacementId,
  palette: AiGenerationRequest['palette'],
): {
  style: AiArtStyleId;
  placement: LogoPlacementId;
  bgHex: string;
  accentHex: string;
  secondaryHex: string;
  isNaturalFabric: boolean;
} {
  const p = prompt.toLowerCase();
  let style = baseStyle;
  let placement = basePlacement;
  let { bgHex, accentHex, secondaryHex } = palette;
  let isNaturalFabric = Boolean(palette.isNaturalFabric);

  if (/padr[aã]o|repetid|monograma|pattern/.test(p)) style = 'pattern';
  else if (/onda|mar|praia|litoral|oceano/.test(p)) style = 'ondas';
  else if (/aquarela|tropical|folha|bot[aâ]nic|flor/.test(p)) style = 'aquarela';
  else if (/esport|corrida|time|geom[eé]tric|listra/.test(p)) style = 'esportivo';
  else if (/minimal|limpo|liso|executiv|corporativ|sobri/.test(p)) style = 'executivo';

  if (/peito|canto|discret|pequen/.test(p)) placement = 'peito';
  else if (/grand|ampl|destaque|total/.test(p)) placement = 'amplo';

  if (/azul|marinho|oceano/.test(p)) {
    bgHex = '#14324A';
    accentHex = '#199FB1';
    secondaryHex = '#E6F5F8';
    isNaturalFabric = false;
  } else if (/verde|bot[aâ]nic|folha|esmeralda/.test(p)) {
    bgHex = '#18392E';
    accentHex = '#3FA37C';
    secondaryHex = '#EAF7F1';
    isNaturalFabric = false;
  } else if (/coral|laranja|ver[aã]o|sol/.test(p)) {
    bgHex = '#FFF5EE';
    accentHex = '#EE6C4D';
    secondaryHex = '#F4B33E';
    isNaturalFabric = false;
  } else if (/rosa|magenta|madrinha/.test(p)) {
    bgHex = '#FDF2F7';
    accentHex = '#D65DB1';
    secondaryHex = '#F3E5CD';
    isNaturalFabric = false;
  } else if (/preto|escuro|cacau|noite/.test(p)) {
    bgHex = '#231A15';
    accentHex = '#C69244';
    secondaryHex = '#3B2B22';
    isNaturalFabric = false;
  } else if (/branco|cru|natural|algod[aã]o|creme|areia/.test(p)) {
    bgHex = '#FBF6EE';
    accentHex = '#C69244';
    secondaryHex = '#EFE4D4';
    isNaturalFabric = style === 'executivo';
  }

  return { style, placement, bgHex, accentHex, secondaryHex, isNaturalFabric };
}

function buildContrastAdaptedLogoCanvas(
  logoCanvas: HTMLCanvasElement,
  effectiveBgLum: number,
  avgLogoLum: number,
): HTMLCanvasElement {
  const isDarkFabric = effectiveBgLum < 108;
  const isAllWhiteOnLightFabric = effectiveBgLum > 195 && avgLogoLum > 218;
  if (!isDarkFabric && !isAllWhiteOnLightFabric) {
    return logoCanvas;
  }

  const w = logoCanvas.width;
  const h = logoCanvas.height;
  const adapted = document.createElement('canvas');
  adapted.width = w;
  adapted.height = h;
  const aCtx = adapted.getContext('2d', { willReadFrequently: true })!;
  aCtx.drawImage(logoCanvas, 0, 0);

  const imgData = aCtx.getImageData(0, 0, w, h);
  const d = imgData.data;

  for (let i = 0; i < w * h; i++) {
    const o = i * 4;
    if (d[o + 3] < 12) continue;
    const r = d[o];
    const g = d[o + 1];
    const b = d[o + 2];
    const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const sat = Math.max(r, g, b) - Math.min(r, g, b);

    if (isDarkFabric && lum < 105 && sat < 78) {
      // Pre-press textile color adaptation: convert dark ink typography/strokes to warm cream (#FBF6EE)
      // while preserving colorful emblem accents (coral, gold, teal) untouched.
      const blend = Math.min(1, ((105 - lum) / 65) * (1 - sat / 95));
      d[o] = Math.round(r + (251 - r) * blend);
      d[o + 1] = Math.round(g + (246 - g) * blend);
      d[o + 2] = Math.round(b + (238 - b) * blend);
    } else if (isAllWhiteOnLightFabric && lum > 215 && sat < 28) {
      const blend = Math.min(1, (lum - 215) / 35);
      d[o] = Math.round(r + (38 - r) * blend);
      d[o + 1] = Math.round(g + (27 - g) * blend);
      d[o + 2] = Math.round(b + (21 - b) * blend);
    }
  }

  aCtx.putImageData(imgData, 0, 0);
  return adapted;
}

function drawBotanicalLeaf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  rotRad: number,
  color: string,
  alpha: number,
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotRad);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;

  for (let i = -4; i <= 4; i++) {
    ctx.save();
    ctx.rotate(i * 0.19);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(28, -74, 6, -150 + Math.abs(i) * 14);
    ctx.quadraticCurveTo(-18, -74, 0, 0);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function synthesizeSublimationPrintCanvas(
  size: number,
  req: AiGenerationRequest,
): { canvas: HTMLCanvasElement; activeStyle: AiArtStyleId; activePlacement: LogoPlacementId } {
  const art = document.createElement('canvas');
  art.width = size;
  art.height = size;
  const ctx = art.getContext('2d')!;

  const cfg = applyPromptOverrides(
    req.userPrompt || '',
    req.styleId,
    req.placementId,
    req.palette,
  );

  const [br, bg, bb] = hexToRgb(cfg.bgHex);
  const bgLum = 0.2126 * br + 0.7152 * bg + 0.0722 * bb;

  // 1. Base Sublimation Dye Ground
  if (cfg.isNaturalFabric) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);
  } else {
    const baseGrad = ctx.createLinearGradient(0, 0, size, size);
    baseGrad.addColorStop(0, cfg.bgHex);
    baseGrad.addColorStop(1, bgLum < 120 ? cfg.bgHex : '#FFFDF9');
    ctx.fillStyle = baseGrad;
    ctx.fillRect(0, 0, size, size);
  }

  // 2. Procedural AI Sublimation Motif Layers
  if (cfg.style === 'aquarela') {
    const blobs = [
      { x: 0.16, y: 0.18, r: 0.44, col: cfg.accentHex, a: bgLum < 110 ? 0.34 : 0.24 },
      { x: 0.85, y: 0.22, r: 0.40, col: cfg.secondaryHex, a: bgLum < 110 ? 0.28 : 0.26 },
      { x: 0.18, y: 0.84, r: 0.42, col: cfg.secondaryHex, a: 0.25 },
      { x: 0.84, y: 0.82, r: 0.46, col: cfg.accentHex, a: bgLum < 110 ? 0.34 : 0.24 },
    ];
    for (const b of blobs) {
      const rg = ctx.createRadialGradient(
        b.x * size,
        b.y * size,
        size * 0.02,
        b.x * size,
        b.y * size,
        b.r * size,
      );
      const [cr, cg, cb] = hexToRgb(b.col);
      rg.addColorStop(0, `rgba(${cr}, ${cg}, ${cb}, ${b.a})`);
      rg.addColorStop(0.6, `rgba(${cr}, ${cg}, ${cb}, ${b.a * 0.42})`);
      rg.addColorStop(1, `rgba(${cr}, ${cg}, ${cb}, 0)`);
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, size, size);
    }

    drawBotanicalLeaf(ctx, size * 0.12, size * 0.26, 1.35, 0.72, cfg.accentHex, bgLum < 110 ? 0.32 : 0.20);
    drawBotanicalLeaf(ctx, size * 0.89, size * 0.22, 1.25, -0.78, cfg.accentHex, bgLum < 110 ? 0.28 : 0.18);
    drawBotanicalLeaf(ctx, size * 0.14, size * 0.88, 1.30, 0.45, cfg.accentHex, bgLum < 110 ? 0.30 : 0.19);
    drawBotanicalLeaf(ctx, size * 0.88, size * 0.87, 1.38, -0.52, cfg.accentHex, bgLum < 110 ? 0.32 : 0.21);

    // Subtle double border frame inside garment hem
    ctx.strokeStyle = cfg.accentHex;
    ctx.globalAlpha = 0.28;
    ctx.lineWidth = 4;
    ctx.strokeRect(size * 0.125, size * 0.125, size * 0.75, size * 0.75);
    ctx.globalAlpha = 1;
  } else if (cfg.style === 'ondas') {
    for (let wIdx = 0; wIdx < 6; wIdx++) {
      ctx.save();
      ctx.beginPath();
      const baseY = size * (0.18 + wIdx * 0.135);
      ctx.moveTo(0, baseY);
      for (let x = 0; x <= size; x += 32) {
        const y =
          baseY +
          Math.sin((x / size) * Math.PI * 2.2 + wIdx * 0.9) * (size * 0.042) +
          Math.cos((x / size) * Math.PI * 4.0 - wIdx) * (size * 0.015);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(size, size);
      ctx.lineTo(0, size);
      ctx.closePath();
      ctx.fillStyle = wIdx % 2 === 0 ? cfg.accentHex : cfg.secondaryHex;
      ctx.globalAlpha = bgLum < 110 ? 0.15 : 0.13;
      ctx.fill();
      ctx.restore();
    }
  } else if (cfg.style === 'esportivo') {
    ctx.save();
    for (let s = -2; s < 7; s++) {
      ctx.fillStyle = s % 2 === 0 ? cfg.accentHex : cfg.secondaryHex;
      ctx.globalAlpha = s % 2 === 0 ? 0.22 : 0.12;
      ctx.beginPath();
      const y0 = s * size * 0.18;
      ctx.moveTo(0, y0 + size * 0.22);
      ctx.lineTo(size, y0 - size * 0.12);
      ctx.lineTo(size, y0 - size * 0.03);
      ctx.lineTo(0, y0 + size * 0.31);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  } else if (cfg.style === 'pattern') {
    // Luxury diagonal watermark pattern made from the client's own uploaded logo (Manual p. 11 Pattern style)
    const tileStep = size * 0.17;
    const patW = tileStep * 0.56;
    const aspect = req.logo.canvas.width / Math.max(1, req.logo.canvas.height);
    const drawW = aspect >= 1 ? patW : patW * aspect;
    const drawH = aspect >= 1 ? patW / aspect : patW;

    ctx.save();
    ctx.globalAlpha = bgLum < 110 ? 0.16 : 0.11;
    for (let row = -1; row < 8; row++) {
      for (let col = -1; col < 8; col++) {
        const tx = col * tileStep + (row % 2 === 0 ? 0 : tileStep * 0.5);
        const ty = row * tileStep * 0.86;
        ctx.save();
        ctx.translate(tx, ty);
        ctx.rotate(-0.18);
        ctx.drawImage(req.logo.canvas, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }
    }
    ctx.restore();
  } else if (cfg.style === 'executivo' && !cfg.isNaturalFabric) {
    // Subtle architectural gold/accent frame lines
    ctx.save();
    ctx.strokeStyle = cfg.accentHex;
    ctx.globalAlpha = 0.26;
    ctx.lineWidth = 3;
    ctx.strokeRect(size * 0.15, size * 0.15, size * 0.70, size * 0.70);
    ctx.restore();
  }

  // 3. Stamp Client's Uploaded Logo across Target Garment Zones with Pre-Press Contrast Adaptation
  const zones = req.template.zones[cfg.placement] || req.template.zones.central;
  const logoAspect = req.logo.canvas.width / Math.max(1, req.logo.canvas.height);
  const effectiveBgLum = cfg.isNaturalFabric ? 242 : bgLum;
  const renderLogoCanvas = buildContrastAdaptedLogoCanvas(
    req.logo.canvas,
    effectiveBgLum,
    req.logo.avgLuminance,
  );

  for (const z of zones) {
    const boxW = z.maxW * size;
    const boxH = z.maxH * size;
    let lw = boxW;
    let lh = lw / logoAspect;
    if (lh > boxH) {
      lh = boxH;
      lw = lh * logoAspect;
    }

    ctx.save();
    ctx.translate(z.cx * size, z.cy * size);
    if (z.angleDeg) {
      ctx.rotate((z.angleDeg * Math.PI) / 180);
    }

    // Soft breathing reserve only on busy all-over monogram pattern
    if (cfg.style === 'pattern') {
      const padX = lw * 0.14;
      const padY = lh * 0.18;
      ctx.fillStyle =
        effectiveBgLum < 108
          ? 'rgba(20, 38, 54, 0.88)'
          : 'rgba(251, 246, 238, 0.90)';
      ctx.beginPath();
      ctx.roundRect(-lw / 2 - padX, -lh / 2 - padY, lw + padX * 2, lh + padY * 2, 16);
      ctx.fill();
    }

    ctx.globalAlpha = z.opacity ?? 0.98;
    ctx.drawImage(renderLogoCanvas, -lw / 2, -lh / 2, lw, lh);

    if (req.customSubtitle && req.customSubtitle.trim() && z === zones[0]) {
      const subText = req.customSubtitle.trim().toUpperCase();
      ctx.font = `600 ${Math.round(size * 0.021)}px Poppins, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = effectiveBgLum < 125 ? '#FBF6EE' : '#261B15';
      ctx.fillText(subText, 0, lh / 2 + size * 0.036);
    }

    ctx.restore();
  }

  return { canvas: art, activeStyle: cfg.style, activePlacement: cfg.placement };
}

/**
 * Renders the 1024x1024 photorealistic personalized product:
 * 1) Attempts cloud Gemini Multimodal Image API if billed server key is active
 * 2) Executes Float32 PBR Cloth-Displacement + Subtractive Dye-Sublimation Shading
 *    through sub-pixel garment masks over real DSLR studio product photography.
 */
export async function generatePersonalizedProductMockup(
  req: AiGenerationRequest,
): Promise<AiGenerationResult> {
  const OUT_SIZE = 1024;
  const [baseImg, maskImg] = await Promise.all([
    loadImage(req.template.baseImage),
    loadImage(req.template.maskImage),
  ]);

  // Prepare base product canvas
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = OUT_SIZE;
  baseCanvas.height = OUT_SIZE;
  const bCtx = baseCanvas.getContext('2d', { willReadFrequently: true })!;
  bCtx.drawImage(baseImg, 0, 0, OUT_SIZE, OUT_SIZE);

  // Optional cloud try when running against a Node/Vite API server (skipped on static GitHub Pages so zero 404/405 console noise occurs)
  const isStaticHost =
    typeof window !== 'undefined' && /\.github\.io$/i.test(window.location.hostname);
  if (!isStaticHost) {
    try {
      const smallBase = document.createElement('canvas');
      smallBase.width = 640;
      smallBase.height = 640;
      smallBase.getContext('2d')!.drawImage(baseImg, 0, 0, 640, 640);
      const prodB64 = smallBase.toDataURL('image/jpeg', 0.85).split(',')[1];

      const apiResp = await fetch('./api/generate-mockup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: req.template.name,
          productBase64: prodB64,
          logoBase64: req.logo.base64Png,
          stylePrompt: `${req.styleId}, paleta ${req.palette.name}. ${req.userPrompt || ''}`,
        }),
      });

      if (apiResp.ok) {
        const json = (await apiResp.json()) as {
          ok?: boolean;
          engine?: string;
          mimeType?: string;
          imageBase64?: string;
        };
        if (json.ok && json.imageBase64) {
          return {
            dataUrl: `data:${json.mimeType || 'image/png'};base64,${json.imageBase64}`,
            engineLabel: `Gemini Multimodal (${json.engine})`,
            summaryLog: `IA gerou fotografia personalizada de ${req.template.name} com ${req.logo.fileName}`,
          };
        }
      }
    } catch {
      // Static host or offline: proceed directly with local Float32 PBR Sublimation Engine
    }
  }

  // Synthesize high-res sublimation print sheet
  const { canvas: artCanvas, activeStyle } = synthesizeSublimationPrintCanvas(OUT_SIZE, req);
  const aCtx = artCanvas.getContext('2d', { willReadFrequently: true })!;

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = OUT_SIZE;
  maskCanvas.height = OUT_SIZE;
  const mCtx = maskCanvas.getContext('2d', { willReadFrequently: true })!;
  mCtx.drawImage(maskImg, 0, 0, OUT_SIZE, OUT_SIZE);

  const baseData = bCtx.getImageData(0, 0, OUT_SIZE, OUT_SIZE);
  const artData = aCtx.getImageData(0, 0, OUT_SIZE, OUT_SIZE);
  const maskData = mCtx.getImageData(0, 0, OUT_SIZE, OUT_SIZE);

  const bd = baseData.data;
  const ad = artData.data;
  const md = maskData.data;

  // Compute cloth luminance map & reference white point inside garment mask
  const lum = new Float32Array(OUT_SIZE * OUT_SIZE);
  let lumSum = 0;
  let maskCount = 0;

  for (let i = 0; i < OUT_SIZE * OUT_SIZE; i++) {
    const o = i * 4;
    const l = (0.2126 * bd[o] + 0.7152 * bd[o + 1] + 0.0722 * bd[o + 2]) / 255;
    lum[i] = l;
    if (md[o] > 128) {
      lumSum += l;
      maskCount++;
    }
  }

  // Reference bright fabric thread level (so bright white cloth stays vibrant, folds shade naturally)
  const avgClothLum = maskCount > 0 ? lumSum / maskCount : 0.86;
  const whiteRef = Math.min(0.98, Math.max(0.76, avgClothLum * 1.07));
  const dispStrength = req.template.displacementPx;
  const gamma = req.template.shadowGamma;

  const outData = bCtx.createImageData(OUT_SIZE, OUT_SIZE);
  const od = outData.data;

  for (let y = 0; y < OUT_SIZE; y++) {
    const yPrev = Math.max(0, y - 2);
    const yNext = Math.min(OUT_SIZE - 1, y + 2);
    for (let x = 0; x < OUT_SIZE; x++) {
      const idx = y * OUT_SIZE + x;
      const o = idx * 4;
      const maskAlpha = md[o] / 255;

      if (maskAlpha <= 0.004) {
        od[o] = bd[o];
        od[o + 1] = bd[o + 1];
        od[o + 2] = bd[o + 2];
        od[o + 3] = 255;
        continue;
      }

      // 3D Cloth Wrinkle Normal Gradient (dL/dx, dL/dy) for realistic optical UV warp
      const xPrev = Math.max(0, x - 2);
      const xNext = Math.min(OUT_SIZE - 1, x + 2);
      const gx = lum[y * OUT_SIZE + xNext] - lum[y * OUT_SIZE + xPrev];
      const gy = lum[yNext * OUT_SIZE + x] - lum[yPrev * OUT_SIZE + x];

      const sx = Math.max(0, Math.min(OUT_SIZE - 1, Math.round(x - gx * dispStrength * 3.2)));
      const sy = Math.max(0, Math.min(OUT_SIZE - 1, Math.round(y - gy * dispStrength * 3.2)));
      const so = (sy * OUT_SIZE + sx) * 4;

      const ar = ad[so] / 255;
      const ag = ad[so + 1] / 255;
      const ab = ad[so + 2] / 255;

      // Subtractive dye-sublimation cloth shading + micro-fiber specular highlight preservation
      const normShade = Math.min(1.06, Math.pow(Math.max(0.05, lum[idx] / whiteRef), gamma));
      const specSheen = Math.max(0, lum[idx] - whiteRef) * 0.48;

      const dyedR = Math.min(1, ar * normShade + specSheen) * 255;
      const dyedG = Math.min(1, ag * normShade + specSheen) * 255;
      const dyedB = Math.min(1, ab * normShade + specSheen) * 255;

      od[o] = Math.round(bd[o] * (1 - maskAlpha) + dyedR * maskAlpha);
      od[o + 1] = Math.round(bd[o + 1] * (1 - maskAlpha) + dyedG * maskAlpha);
      od[o + 2] = Math.round(bd[o + 2] * (1 - maskAlpha) + dyedB * maskAlpha);
      od[o + 3] = 255;
    }
  }

  bCtx.putImageData(outData, 0, 0);

  const styleNames: Record<AiArtStyleId, string> = {
    aquarela: 'Aquarela & Botânica',
    executivo: 'Executivo Minimalista',
    ondas: 'Ondas Costeiras',
    pattern: 'Padrão Monograma',
    esportivo: 'Geométrico Esportivo',
  };

  return {
    dataUrl: baseCanvas.toDataURL('image/webp', 0.92),
    engineLabel: 'FF Decoraru Sublimação IA (PBR 1024px)',
    summaryLog: `${req.template.name} gerado com "${req.logo.fileName}" • Estilo ${styleNames[activeStyle]} (${req.palette.name})`,
  };
}
