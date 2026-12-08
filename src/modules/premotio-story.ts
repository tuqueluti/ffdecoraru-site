import * as THREE from 'three';
import {
  CATALOG_PRODUCTS,
  CATEGORIES,
  buildProductWhatsAppUrl,
  formatBRL,
  getLowestPrice,
  type CatalogProduct,
  type CategoryId,
} from '../data/catalog';
import { prefersReducedMotion, scrollToTarget, scrollToY, subscribeFrame } from '../lib/scroll';

interface PoolItem {
  productId: string;
  category: Exclude<CategoryId, 'todos'>;
  image: string;
  label: string;
  // Hero scattered orbit pose
  heroPos: THREE.Vector3;
  heroRot: THREE.Euler;
  heroScale: number;
  depthFactor: number;
  phase: number;
}

interface CardMeshEntry {
  item: PoolItem;
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  currPos: THREE.Vector3;
  currRot: THREE.Vector3;
  currScale: number;
  currBend: number;
  currOpacity: number;
  prevPos: THREE.Vector3;
}

const WHATSAPP_ICON_SM = `<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="currentColor"><path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.17-.48-.29Z"/></svg>`;

const CARD_VERTEX_SHADER = /* glsl */ `
  uniform float uBend;
  uniform float uTime;
  uniform float uWave;
  varying vec2 vUv;
  varying float vShade;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Cylindrical arc bend during drum convergence and carousel presets
    float angle = pos.x * uBend;
    if (abs(uBend) > 0.001) {
      float radius = 1.0 / uBend;
      pos.x = sin(angle) * radius;
      pos.z += cos(angle) * radius - radius;
    }

    // Subtle textile ripple during active motion
    pos.z += sin(uv.y * 4.2 + uTime * 1.8) * uWave * 0.035;

    vShade = clamp(0.94 + pos.z * 0.18, 0.82, 1.08);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const CARD_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uImgAspect;
  uniform float uCardAspect;
  uniform vec2 uSmear;
  uniform float uOpacity;
  uniform float uHighlight;
  varying vec2 vUv;
  varying float vShade;

  float sdRoundedBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  vec2 coverUv(vec2 uv, float imgAspect, float cardAspect) {
    vec2 s = vec2(1.0);
    if (imgAspect > cardAspect) {
      s.x = cardAspect / imgAspect;
    } else {
      s.y = imgAspect / cardAspect;
    }
    return (uv - 0.5) * s + 0.5;
  }

  void main() {
    vec2 centered = vUv - 0.5;
    float dist = sdRoundedBox(centered, vec2(0.488, 0.488), 0.062);
    float mask = 1.0 - smoothstep(-0.008, 0.008, dist);
    if (mask <= 0.002) discard;

    vec2 baseUv = coverUv(vUv, uImgAspect, uCardAspect);

    // Premotio-inspired velocity RGB chromatic fringe along movement vector
    vec2 shift = uSmear * 0.018;
    float r = texture2D(uMap, clamp(baseUv + shift, 0.002, 0.998)).r;
    float g = texture2D(uMap, clamp(baseUv, 0.002, 0.998)).g;
    float b = texture2D(uMap, clamp(baseUv - shift, 0.002, 0.998)).b;

    vec3 col = vec3(r, g, b) * vShade;

    // Subtle warm Areia Avelã border rim + active Ouro Mel (#C69244) highlight
    float rim = smoothstep(-0.022, -0.004, dist);
    vec3 rimCol = mix(vec3(0.937, 0.894, 0.831), vec3(0.776, 0.573, 0.267), uHighlight);
    col = mix(col, rimCol, rim * (0.28 + uHighlight * 0.48));

    gl_FragColor = vec4(col, mask * uOpacity);
    #include <colorspace_fragment>
  }
`;

// 20 curated FFDECORARU items distributed in an open 3D radial ring framing the Hero center void
const HERO_RING_ITEMS: Array<{
  productId: string;
  category: Exclude<CategoryId, 'todos'>;
  image: string;
  label: string;
}> = [
  { productId: 'canga-personalizada', category: 'cangas', image: './assets/products/canga-personalizada.webp?v=4k', label: 'Canga Four Way 85x135' },
  { productId: 'lenco-50x50', category: 'lencos', image: './assets/products/lenco-50x50.webp?v=4k', label: 'Lenço Azulejo 50x50' },
  { productId: 'toalha-personalizada', category: 'toalhas-praia', image: './assets/products/toalha-personalizada.webp?v=4k', label: 'Toalha Praia 75x135' },
  { productId: 'poncho-infantil', category: 'ponchos', image: './assets/products/hero-ponchos.webp?v=4k', label: 'Ponchos de Praia' },
  { productId: 'bolsa-35x37', category: 'bolsas', image: './assets/products/bolsa-35x37.webp?v=4k', label: 'Bolsa Oxford 35x37' },
  { productId: 'camiseta-basica-curta', category: 'camisetas', image: './assets/products/camiseta-basica-curta.webp?v=4k', label: 'Camiseta Dryfit' },
  { productId: 'necessaire-16x25', category: 'acessorios', image: './assets/products/hero-acessorios.webp?v=4k', label: 'Nécessaire c/ Nome' },
  { productId: 'sacochila-30x40', category: 'bolsas', image: './assets/products/hero-kits.webp?v=4k', label: 'Kit & Sacochila' },
  { productId: 'quadros-personalizados', category: 'quadros', image: './assets/products/quadros-personalizados.webp?v=4k', label: 'Quadros Borda Infinita' },
  { productId: 'canga-com-saquinho', category: 'cangas', image: './assets/products/canga-com-saquinho.webp?v=4k', label: 'Canga c/ Saquinho' },
  { productId: 'poncho-infantil', category: 'ponchos', image: './assets/products/poncho-infantil.webp?v=4k', label: 'Poncho Infantil' },
  { productId: 'lenco-70x70', category: 'lencos', image: './assets/products/lenco-70x70.webp?v=4k', label: 'Lenço 70x70 cm' },
  { productId: 'toalha-capa-cadeira', category: 'toalhas-praia', image: './assets/products/toalha-capa-cadeira.webp?v=4k2', label: 'Capa de Cadeira' },
  { productId: 'toalha-rosto-40x80', category: 'toalhas-compactas', image: './assets/products/toalha-rosto-40x80.webp?v=4k', label: 'Toalha Beach Tennis' },
  { productId: 'toalha-fitness-30x75', category: 'toalhas-compactas', image: './assets/products/toalha-fitness-30x75.webp?v=4k', label: 'Toalha Fitness' },
  { productId: 'poncho-adulto', category: 'ponchos', image: './assets/products/poncho-adulto.webp?v=4k', label: 'Poncho Adulto' },
  { productId: 'bolsa-bolsos-laterais-65x65', category: 'bolsas', image: './assets/products/bolsa-bolsos-laterais-65x65.webp?v=4k', label: 'Bolsa c/ Bolsos' },
  { productId: 'sousplat-guardanapo', category: 'acessorios', image: './assets/products/sousplat-guardanapo.webp?v=4k', label: 'Sousplat + Guardanapo' },
  { productId: 'kit-estofados-3', category: 'kits', image: './assets/products/kit-estofados-3.webp?v=4k', label: 'Kit Higienização' },
  { productId: 'tela-personalizada', category: 'quadros', image: './assets/products/tela-personalizada.webp?v=4k', label: 'Tela Personalizada' },
];

const STORY_CATEGORIES = CATEGORIES.filter(
  (c): c is { id: Exclude<CategoryId, 'todos'>; label: string; shortLabel: string } => c.id !== 'todos',
);

const CATEGORY_PRESET_NAMES: Record<Exclude<CategoryId, 'todos'>, string> = {
  cangas: 'Arco Solar 3D',
  lencos: 'Anel Radial',
  'toalhas-praia': 'Mural Editorial',
  'toalhas-compactas': 'Cilindro Ativo',
  ponchos: 'Campo Espacial',
  bolsas: 'Cascata em Perspectiva',
  acessorios: 'Órbita Dupla',
  kits: 'Tríptico Técnico',
  camisetas: 'Formação Esportiva',
  quadros: 'Galeria Borda Infinita',
};

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPoolItems(): PoolItem[] {
  const total = HERO_RING_ITEMS.length;
  return HERO_RING_ITEMS.map((raw, idx) => {
    // Golden-angle staggered radial cloud leaving center void open for typography
    const ringBand = idx % 2 === 0 ? 1.0 : 1.34;
    const angle = (idx / total) * Math.PI * 2 + 0.24;
    const rx = (3.05 + (idx % 3) * 0.48) * ringBand;
    const ry = (1.78 + ((idx + 1) % 3) * 0.34) * ringBand;
    const z = -2.2 + ((idx * 7) % 10) * 0.34;

    const x = Math.cos(angle) * rx;
    const y = Math.sin(angle) * ry;

    const rotX = ((idx % 5) - 2) * 0.11;
    const rotY = -x * 0.09;
    const rotZ = Math.sin(angle * 2.0) * 0.24 + ((idx % 2 === 0 ? 1 : -1) * 0.09);

    return {
      ...raw,
      heroPos: new THREE.Vector3(x, y, z),
      heroRot: new THREE.Euler(rotX, rotY, rotZ),
      heroScale: 0.86 + ((idx * 3) % 5) * 0.09,
      depthFactor: 0.55 + ((z + 2.5) / 4.2) * 0.85,
      phase: idx * 0.67,
    };
  });
}

function renderDynamicCategoryCards(products: CatalogProduct[]): string {
  return products
    .map((product, idx) => {
      const firstOpt = product.options[0];
      const lowestOpt = getLowestPrice(product);
      const waUrl = buildProductWhatsAppUrl(product, 0);
      // Non-uniform wave delays (choreograph rule: shrinking gaps, max ~180ms total)
      const delays = [0, 45, 85, 118, 144, 164, 180];
      const delayMs = delays[Math.min(idx, delays.length - 1)];

      return `
        <article
          class="dcat-card"
          style="--dcat-delay: ${delayMs}ms"
          data-dcat-product="${product.id}"
        >
          <button
            type="button"
            class="dcat-card__media"
            data-open-product="${product.id}"
            aria-label="Abrir simulador de lote de ${escapeHtml(product.name)}"
          >
            <img
              src="${product.image}"
              alt="${escapeHtml(product.name)}"
              width="320"
              height="320"
              loading="lazy"
              decoding="async"
            />
            <span class="dcat-card__min">${product.minOrder > 1 ? `Mín. ${product.minOrder} un.` : 'Por medida/kit'}</span>
          </button>

          <div class="dcat-card__body">
            <span class="dcat-card__dim">${escapeHtml(product.dimensions)}</span>
            <h3 class="dcat-card__title">
              <button type="button" data-open-product="${product.id}">${escapeHtml(product.name)}</button>
            </h3>
            <p class="dcat-card__fabric">${escapeHtml(product.fabric)}</p>

            <div class="dcat-card__price-line">
              <div>
                <span class="dcat-card__price-hint">${
                  lowestOpt.price < firstOpt.price ? 'A partir de (atacado)' : escapeHtml(firstOpt.shortLabel)
                }</span>
                <strong class="dcat-card__price">${formatBRL(lowestOpt.price)}<small>${lowestOpt.unitSuffix}</small></strong>
              </div>
              <button
                type="button"
                class="btn btn--ghost btn--sm dcat-card__sim-btn"
                data-open-product="${product.id}"
              >
                Lote
              </button>
            </div>

            <a
              href="${waUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--whatsapp btn--sm dcat-card__wa"
              aria-label="Atendimento no WhatsApp para ${escapeHtml(product.name)}"
            >
              ${WHATSAPP_ICON_SM}
              <span>Pedir no WhatsApp</span>
            </a>
          </div>
        </article>
      `;
    })
    .join('');
}

export function initPremotioStory(onSelectProduct: (productId: string) => void): () => void {
  const storyRoom = document.getElementById('story-experience');
  const storyStage = document.getElementById('story-stage');
  const webglCanvas = document.getElementById('story-webgl-canvas') as HTMLCanvasElement | null;
  const edgeRulerCanvas = document.getElementById('story-edge-ruler') as HTMLCanvasElement | null;
  const catRulerCanvas = document.getElementById('story-cat-ruler') as HTMLCanvasElement | null;

  const layerHero = document.getElementById('story-layer-hero');
  const heroFloatingLogo = document.getElementById('story-hero-floating-logo');
  const layerUnionBadge = document.getElementById('story-union-badge');
  const layerBridge = document.getElementById('story-layer-bridge');
  const layerCategories = document.getElementById('story-layer-categories');
  const hoverPill = document.getElementById('story-card-tooltip');

  const catListEl = document.getElementById('story-cat-list');
  const catArrowEl = document.getElementById('story-cat-arrow');
  const catMobileStrip = document.getElementById('story-cat-mobile-strip');
  const catStageHeader = document.getElementById('dcat-header');
  const catCardsTrack = document.getElementById('dcat-cards-grid');

  if (!storyRoom || !storyStage || !webglCanvas) {
    return () => {};
  }

  const reduced = prefersReducedMotion();
  const CARD_W = 1.05;
  const CARD_H = 1.32;
  const CARD_ASPECT = CARD_W / CARD_H;

  // Build Category Nav List (Left Desktop Vertical Index + Mobile Horizontal Strip)
  if (catListEl) {
    catListEl.innerHTML = STORY_CATEGORIES.map((cat, idx) => {
      const count = CATALOG_PRODUCTS.filter((p) => p.category === cat.id).length;
      return `
        <li class="story-cats__item" data-story-cat-item="${idx}">
          <button
            type="button"
            class="story-cats__pick"
            data-story-cat-btn="${idx}"
            aria-current="${idx === 0 ? 'true' : 'false'}"
          >
            <span class="story-cats__name">${escapeHtml(cat.shortLabel)}</span>
            <small class="story-cats__count">${count}</small>
          </button>
        </li>
      `;
    }).join('');
  }

  if (catMobileStrip) {
    catMobileStrip.innerHTML = STORY_CATEGORIES.map(
      (cat, idx) => `
        <button
          type="button"
          class="story-mobile-pill ${idx === 0 ? 'is-active' : ''}"
          data-story-cat-btn="${idx}"
        >${escapeHtml(cat.shortLabel)}</button>
      `,
    ).join('');
  }

  let activeCatIdx = -1;

  function setActiveCategoryUI(nextIdx: number): void {
    const clampedIdx = clamp(nextIdx, 0, STORY_CATEGORIES.length - 1);
    if (clampedIdx === activeCatIdx) return;
    activeCatIdx = clampedIdx;

    const activeCat = STORY_CATEGORIES[activeCatIdx];
    const catProducts = CATALOG_PRODUCTS.filter((p) => p.category === activeCat.id);
    const presetName = CATEGORY_PRESET_NAMES[activeCat.id];

    // Update desktop vertical list opacity falloff & sliding arrow `->`
    if (catListEl) {
      const items = catListEl.querySelectorAll<HTMLElement>('[data-story-cat-item]');
      items.forEach((li, idx) => {
        const dist = Math.abs(idx - activeCatIdx);
        const btn = li.querySelector<HTMLButtonElement>('button');
        const isCurrent = idx === activeCatIdx;
        li.classList.toggle('is-current', isCurrent);
        btn?.setAttribute('aria-current', isCurrent ? 'true' : 'false');

        // Premotio progressive distance opacity falloff
        const alpha = isCurrent ? 1 : Math.max(0.18, 0.56 - (dist - 1) * 0.11);
        li.style.opacity = alpha.toFixed(2);

        if (isCurrent && catArrowEl) {
          const offsetTop = li.offsetTop + li.offsetHeight * 0.5;
          catArrowEl.style.transform = `translate3d(0, ${offsetTop.toFixed(1)}px, 0) translateY(-50%)`;
        }
      });
    }

    // Update mobile horizontal pill bar (pure horizontal scrollTo so sticky vertical scroll never jumps)
    if (catMobileStrip) {
      catMobileStrip.querySelectorAll<HTMLButtonElement>('[data-story-cat-btn]').forEach((pill, idx) => {
        const isCurrent = idx === activeCatIdx;
        pill.classList.toggle('is-active', isCurrent);
        if (isCurrent && catMobileStrip.clientWidth > 0) {
          const targetLeft = pill.offsetLeft - catMobileStrip.clientWidth * 0.5 + pill.offsetWidth * 0.5;
          catMobileStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
        }
      });
    }

    // Render category header + dynamic animated product cards
    if (catStageHeader) {
      catStageHeader.innerHTML = `
        <div class="dcat-header__titles">
          <span class="dcat-header__preset">Coreografia 3D: ${escapeHtml(presetName)}</span>
          <h2 class="dcat-header__title">${escapeHtml(activeCat.label)} <small>(${catProducts.length} ${catProducts.length === 1 ? 'item' : 'itens'})</small></h2>
        </div>
        <a
          href="#catalogo"
          data-jump-category="${activeCat.id}"
          class="btn btn--ghost btn--sm"
        >
          Abrir na grade completa &darr;
        </a>
      `;
    }

    if (catCardsTrack) {
      catCardsTrack.innerHTML = renderDynamicCategoryCards(catProducts);
      catCardsTrack.scrollTop = 0;
      catCardsTrack.scrollLeft = 0;
    }
  }

  // Click on any category button scrolls smoothly to that category's exact scroll band
  function scrollToCategoryIndex(catIdx: number): void {
    if (!storyRoom || !storyStage) return;
    if (window.innerWidth < 900) {
      const stageTop = parseFloat(getComputedStyle(storyStage).top) || 82;
      const roomDocTop = storyRoom.getBoundingClientRect().top + window.scrollY;
      const pinnedTravel = Math.max(1, storyRoom.offsetHeight - storyStage.offsetHeight);
      const catEnd = 0.915;
      const bandWidth = (catEnd - 0.36) / STORY_CATEGORIES.length;
      const targetProgress = 0.36 + (catIdx + 0.42) * bandWidth;
      scrollToY(roomDocTop - stageTop + targetProgress * pinnedTravel, 0.9);
      return;
    }
    const roomTop = storyRoom.getBoundingClientRect().top + window.scrollY;
    const maxScroll = Math.max(1, storyRoom.offsetHeight - window.innerHeight);
    // Categories span progress [0.36 .. 0.985] on desktop
    const bandWidth = (0.985 - 0.36) / STORY_CATEGORIES.length;
    const targetProgress = 0.36 + (catIdx + 0.45) * bandWidth;
    scrollToY(roomTop + targetProgress * maxScroll, 0.95);
  }

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const catBtn = target.closest<HTMLButtonElement>('[data-story-cat-btn]');
    if (catBtn) {
      const idx = Number(catBtn.dataset.storyCatBtn || 0);
      scrollToCategoryIndex(idx);
      return;
    }

    const openProd = target.closest<HTMLElement>('[data-open-product]');
    if (openProd && openProd.dataset.openProduct) {
      onSelectProduct(openProd.dataset.openProduct);
      return;
    }

    const scrollCatsBtn = target.closest<HTMLElement>('[data-scroll-story-cats]');
    if (scrollCatsBtn) {
      e.preventDefault();
      scrollToCategoryIndex(0);
    }
  });

  setActiveCategoryUI(0);

  // ==========================================================================
  // THREE.JS r187 WEBGL SPATIAL CARD ENGINE
  // ==========================================================================
  let renderer: THREE.WebGLRenderer | null = null;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: webglCanvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    // Graceful degradation if headless/restricted WebGL context is unavailable
    return () => {};
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  camera.position.set(0, 0, 10.2);

  const sharedGeometry = new THREE.PlaneGeometry(CARD_W, CARD_H, 18, 18);
  const textureLoader = new THREE.TextureLoader();
  const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const loadedTextures: THREE.Texture[] = [];
  const poolItems = buildPoolItems();

  const entries: CardMeshEntry[] = poolItems.map((item) => {
    const mat = new THREE.ShaderMaterial({
      vertexShader: CARD_VERTEX_SHADER,
      fragmentShader: CARD_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
      side: THREE.DoubleSide,
      uniforms: {
        uMap: { value: null },
        uImgAspect: { value: 1.0 },
        uCardAspect: { value: CARD_ASPECT },
        uBend: { value: 0.0 },
        uTime: { value: 0.0 },
        uWave: { value: 0.0 },
        uSmear: { value: new THREE.Vector2(0, 0) },
        uOpacity: { value: 1.0 },
        uHighlight: { value: 0.0 },
      },
    });

    const tex = textureLoader.load(item.image, (loaded) => {
      const img = loaded.image as HTMLImageElement | undefined;
      if (img && img.naturalWidth && img.naturalHeight) {
        mat.uniforms.uImgAspect.value = img.naturalWidth / img.naturalHeight;
      }
    });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = maxAniso;
    loadedTextures.push(tex);
    mat.uniforms.uMap.value = tex;

    const mesh = new THREE.Mesh(sharedGeometry, mat);
    mesh.position.copy(item.heroPos);
    mesh.rotation.copy(item.heroRot);
    mesh.scale.setScalar(item.heroScale);
    mesh.userData = { productId: item.productId, label: item.label };
    scene.add(mesh);

    return {
      item,
      mesh,
      currPos: item.heroPos.clone(),
      currRot: new THREE.Vector3(item.heroRot.x, item.heroRot.y, item.heroRot.z),
      currScale: item.heroScale,
      currBend: 0,
      currOpacity: 1,
      prevPos: item.heroPos.clone(),
    };
  });

  // Viewport & Camera Responsiveness
  let stageW = window.innerWidth;
  let stageH = window.innerHeight;
  let isMobileViewport = stageW < 900;

  function handleResize(): void {
    if (!renderer || !storyStage) return;
    stageW = storyStage.clientWidth || window.innerWidth;
    stageH = storyStage.clientHeight || window.innerHeight;
    isMobileViewport = stageW < 900;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileViewport ? 1.5 : 2));
    renderer.setSize(stageW, stageH, false);

    camera.aspect = stageW / Math.max(1, stageH);
    camera.fov = isMobileViewport ? 48 : 38;
    camera.position.z = isMobileViewport ? 12.2 : 10.2;
    camera.updateProjectionMatrix();

    resizeRuler(edgeRulerCanvas, 26, stageH);
    resizeRuler(catRulerCanvas, 24, Math.min(520, stageH * 0.72));
  }

  function resizeRuler(cvs: HTMLCanvasElement | null, cssW: number, cssH: number): void {
    if (!cvs) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cvs.width = Math.round(cssW * dpr);
    cvs.height = Math.round(cssH * dpr);
    cvs.style.width = `${cssW}px`;
    cvs.style.height = `${Math.round(cssH)}px`;
  }

  function drawTickRuler(cvs: HTMLCanvasElement | null, normProgress: number, tickCount: number): void {
    if (!cvs) return;
    const ctx = cvs.getContext('2d');
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = cvs.width / dpr;
    const h = cvs.height / dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const padY = 16;
    const usableH = Math.max(10, h - padY * 2);

    for (let i = 0; i <= tickCount; i++) {
      const t = i / tickCount;
      const y = padY + t * usableH;
      const dist = Math.abs(t - normProgress);
      const proximity = Math.exp(-(dist * dist) / 0.0045);
      const isMajor = i % 5 === 0;

      const baseLen = isMajor ? 10 : 5.5;
      const len = baseLen + proximity * 11;

      if (proximity > 0.18) {
        ctx.strokeStyle = `rgba(217, 78, 20, ${(0.35 + proximity * 0.65).toFixed(2)})`;
        ctx.lineWidth = 1.6;
      } else {
        ctx.strokeStyle = isMajor ? 'rgba(33, 24, 20, 0.28)' : 'rgba(33, 24, 20, 0.14)';
        ctx.lineWidth = 1;
      }

      ctx.beginPath();
      ctx.moveTo(w - len, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  }

  handleResize();
  window.addEventListener('resize', handleResize, { passive: true });

  // Pointer Parallax & Raycast Hover / Click on Floating 3D Brindes
  const ptrNorm = { x: 0, y: 0 };
  const ptrSmooth = { x: 0, y: 0 };
  const ptrClient = { x: 0, y: 0 };
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2(-10, -10);
  let hoveredProductId: string | null = null;
  let pointerInsideStage = false;
  let pointerOverHeroLogo = false;
  let heroLogoHoverSmooth = 0;

  if (heroFloatingLogo) {
    heroFloatingLogo.addEventListener(
      'pointerenter',
      () => {
        pointerOverHeroLogo = true;
      },
      { passive: true },
    );
    heroFloatingLogo.addEventListener(
      'pointerleave',
      () => {
        pointerOverHeroLogo = false;
      },
      { passive: true },
    );
  }

  storyStage.addEventListener(
    'pointermove',
    (e) => {
      const rect = storyStage.getBoundingClientRect();
      pointerInsideStage = true;
      ptrClient.x = e.clientX;
      ptrClient.y = e.clientY;
      ptrNorm.x = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      ptrNorm.y = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      ndc.x = ptrNorm.x;
      ndc.y = -ptrNorm.y;
    },
    { passive: true },
  );

  storyStage.addEventListener(
    'pointerleave',
    () => {
      pointerInsideStage = false;
      ptrNorm.x = 0;
      ptrNorm.y = 0;
      ndc.set(-10, -10);
      hoveredProductId = null;
      if (hoverPill) hoverPill.hidden = true;
      storyStage.style.cursor = '';
    },
    { passive: true },
  );

  storyStage.addEventListener(
    'touchmove',
    (e) => {
      if (!isMobileViewport || e.touches.length === 0) return;
      const t = e.touches[0];
      const rect = storyStage.getBoundingClientRect();
      ptrNorm.x = clamp(((t.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 1.4, -1, 1);
      ptrNorm.y = clamp(((t.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 1.2, -1, 1);
    },
    { passive: true },
  );

  storyStage.addEventListener('click', (e) => {
    // Only trigger 3D raycast click if user didn't click an interactive DOM button/link
    const interactive = (e.target as HTMLElement).closest('a, button, input, select');
    if (interactive) return;
    if (hoveredProductId) {
      onSelectProduct(hoveredProductId);
    } else if (isMobileViewport && currentStoryProgress < 0.22) {
      const rect = storyStage.getBoundingClientRect();
      const tapNdc = new THREE.Vector2(
        ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
        -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1),
      );
      raycaster.setFromCamera(tapNdc, camera);
      const hits = raycaster.intersectObjects(
        entries.map((entry) => entry.mesh),
        false,
      );
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        const pid = hitMesh.userData.productId as string | undefined;
        if (pid) onSelectProduct(pid);
      }
    }
  });

  // Target Pose Calculator per Card across all 4 Story States
  const tmpTargetPos = new THREE.Vector3();
  const tmpTargetRot = new THREE.Vector3();
  let currentStoryProgress = 0;

  function computeCardTargetPose(
    entry: CardMeshEntry,
    idx: number,
    total: number,
    progress: number,
    timeSec: number,
  ): {
    pos: THREE.Vector3;
    rot: THREE.Vector3;
    scale: number;
    bend: number;
    opacity: number;
    highlight: number;
  } {
    const item = entry.item;
    const mobScale = isMobileViewport ? 0.76 : 1.0;

    // 1. HERO SCATTERED ORBIT POSE
    const idleAmp = reduced ? 0 : 1;
    const driftX = Math.sin(timeSec * 0.65 + item.phase) * 0.14 * idleAmp;
    const driftY = Math.cos(timeSec * 0.55 + item.phase * 1.3) * 0.13 * idleAmp;
    const driftRotZ = Math.sin(timeSec * 0.5 + item.phase) * 0.045 * idleAmp;

    // Gentle ambient figure-8 parallax on mobile so floating 3D cards feel alive like desktop mouse motion
    const effPtrX = isMobileViewport ? ptrSmooth.x + Math.sin(timeSec * 0.42) * 0.22 * idleAmp : ptrSmooth.x;
    const effPtrY = isMobileViewport ? ptrSmooth.y + Math.cos(timeSec * 0.34) * 0.18 * idleAmp : ptrSmooth.y;

    // Opposite-direction pointer parallax (foreground shifts farther than background)
    const parallaxX = -effPtrX * 0.88 * item.depthFactor;
    const parallaxY = effPtrY * 0.58 * item.depthFactor;

    const heroX = item.heroPos.x * (isMobileViewport ? 0.58 : 1.03) + driftX + parallaxX;
    const heroY =
      item.heroPos.y * (isMobileViewport ? 0.95 : 1.05) +
      (isMobileViewport ? -0.32 : 0) +
      driftY +
      parallaxY;
    const heroZ = item.heroPos.z;
    const heroRx = item.heroRot.x + effPtrY * 0.12;
    const heroRy = item.heroRot.y - effPtrX * 0.16;
    const heroRz = item.heroRot.z + driftRotZ;
    const heroS = item.heroScale * mobScale;

    // 2. CYLINDRICAL DRUM CONVERGENCE POSE (Premotio 50% union!)
    const drumRadius = isMobileViewport ? 1.85 : 2.55;
    const drumAngle = (idx / total) * Math.PI * 2 + progress * 9.5;
    const drumRowOffset = ((idx % 2) - 0.5) * 0.36;
    const drumX = Math.sin(drumAngle) * drumRadius;
    const drumY = -0.22 + drumRowOffset + Math.cos(drumAngle * 2.0) * 0.08;
    const drumZ = Math.cos(drumAngle) * drumRadius - 0.4;
    const drumRx = -0.10;
    const drumRy = drumAngle;
    const drumRz = 0.04 * Math.sin(drumAngle);
    const drumS = 0.88 * mobScale;
    const drumBend = 0.42;

    // 3. TILTED 4x5 EDITORIAL WALL ON LEFT HALF (Premotio 100% convergence!)
    const cols = 4;
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const localGx = (col - 1.5) * 1.18;
    const localGy = (2.0 - row) * 1.44 + (col % 2) * 0.28;
    // Rotate plane in 3D space so it sits as a dramatic tilted wall on the left half
    const wallCenterX = isMobileViewport ? 0 : -2.65;
    const wallCenterY = isMobileViewport ? 0.95 : 0;
    const wallTiltY = 0.38;
    const wallTiltX = -0.24;
    const wallTiltZ = 0.20;
    const wallVec = new THREE.Vector3(localGx, localGy, 0)
      .applyEuler(new THREE.Euler(wallTiltX, wallTiltY, wallTiltZ))
      .multiplyScalar(isMobileViewport ? 0.58 : 0.86);
    const wallX = wallCenterX + wallVec.x - ptrSmooth.x * 0.22;
    const wallY = wallCenterY + wallVec.y + ptrSmooth.y * 0.18;
    const wallZ = wallVec.z - 0.8;

    // 4. CATEGORY-SPECIFIC 3D SPATIAL FORMATION (background kinetic sculpture during #galeria-categorias)
    const catFloat = clamp((progress - 0.35) / 0.65, 0, 0.9999) * STORY_CATEGORIES.length;
    const catIdx = Math.floor(catFloat);
    const activeCatId = STORY_CATEGORIES[clamp(catIdx, 0, STORY_CATEGORIES.length - 1)].id;
    const isCategoryMatch = item.category === activeCatId;

    // Position 3D formation subtly framing the center/left-center gap (and centered inside the upper open 3D window on mobile!)
    const stageAnchorX = isMobileViewport ? 0.0 : -0.35;
    const stageAnchorY = isMobileViewport ? 2.55 : 0.0;
    const mobFormSpan = isMobileViewport ? 0.52 : 1.0;
    const presetMode = catIdx % 5;
    let catX = 0;
    let catY = 0;
    let catZ = -2.6;
    let catRx = 0;
    let catRy = 0;
    let catRz = 0;
    let catBend = 0;

    if (presetMode === 0) {
      // Carousel Arc
      const a = (idx / total) * Math.PI * 2 + timeSec * 0.22 * idleAmp + catFloat * 0.9;
      catX = stageAnchorX + Math.sin(a) * 2.9 * mobFormSpan;
      catY = stageAnchorY + Math.cos(a * 2) * 0.45 * mobFormSpan;
      catZ = Math.cos(a) * 2.2 - 2.4;
      catRy = a;
      catBend = 0.32;
    } else if (presetMode === 1) {
      // Pinwheel Ring
      const a = (idx / total) * Math.PI * 2 - timeSec * 0.18 * idleAmp;
      const rad = (isCategoryMatch ? 1.75 : 2.85) * mobFormSpan;
      catX = stageAnchorX + Math.cos(a) * rad;
      catY = stageAnchorY + Math.sin(a) * rad * 0.78;
      catZ = isCategoryMatch ? -1.2 : -3.2;
      catRz = a - Math.PI * 0.5;
    } else if (presetMode === 2) {
      // Angled Studio Grid
      catX = stageAnchorX + (col - 1.5) * 1.15 * mobFormSpan;
      catY = stageAnchorY + (2 - row) * 1.15 * mobFormSpan;
      catZ = isCategoryMatch ? -1.1 : -3.4;
      catRy = 0.22;
      catRx = -0.14;
    } else if (presetMode === 3) {
      // Cylindrical Vertical Roll
      const a = (idx / total) * Math.PI * 2 + catFloat * 1.4;
      catX = stageAnchorX + ((idx % 3) - 1) * 1.25 * mobFormSpan;
      catY = stageAnchorY + Math.sin(a) * 2.15 * mobFormSpan;
      catZ = Math.cos(a) * 1.8 - 2.5;
      catRx = -a;
      catBend = 0.2;
    } else {
      // Perspective Cascade Trail
      const norm = idx / total - 0.5;
      catX = stageAnchorX + norm * 4.8 * mobFormSpan;
      catY = stageAnchorY - norm * 2.4 * mobFormSpan;
      catZ = -Math.abs(norm) * 4.0 - (isCategoryMatch ? 0.9 : 2.6);
      catRy = -0.35;
      catRz = -0.08;
    }

    const catOpacity = isMobileViewport
      ? isCategoryMatch
        ? 0.96
        : 0.34
      : isCategoryMatch
        ? 0.52
        : 0.16;
    const catScale = (isCategoryMatch ? 0.92 : 0.70) * (isMobileViewport ? 0.62 : mobScale);

    // Blend smoothly across phases based on normalized story scroll `progress`
    if (progress <= 0.20) {
      // Hero Cloud -> Cylindrical Drum
      const t = smoothstep(0.05, 0.20, progress);
      tmpTargetPos.set(lerp(heroX, drumX, t), lerp(heroY, drumY, t), lerp(heroZ, drumZ, t));
      tmpTargetRot.set(lerp(heroRx, drumRx, t), lerp(heroRy, drumRy, t), lerp(heroRz, drumRz, t));
      return {
        pos: tmpTargetPos,
        rot: tmpTargetRot,
        scale: lerp(heroS, drumS, t),
        bend: lerp(0, drumBend, t),
        opacity: 1.0,
        highlight: hoveredProductId === item.productId ? 1 : 0,
      };
    }

    if (progress <= 0.34) {
      // Cylindrical Drum -> Tilted Left Wall
      const t = smoothstep(0.20, 0.33, progress);
      tmpTargetPos.set(lerp(drumX, wallX, t), lerp(drumY, wallY, t), lerp(drumZ, wallZ, t));
      tmpTargetRot.set(
        lerp(drumRx, wallTiltX, t),
        lerp(drumRy, wallTiltY, t),
        lerp(drumRz, wallTiltZ, t),
      );
      return {
        pos: tmpTargetPos,
        rot: tmpTargetRot,
        scale: lerp(drumS, 0.84 * mobScale, t),
        bend: lerp(drumBend, 0, t),
        opacity: 1.0,
        highlight: 0,
      };
    }

    // Tilted Left Wall -> Dynamic Category 3D Formations
    const t = smoothstep(0.34, 0.41, progress);
    tmpTargetPos.set(
      lerp(wallX, catX - ptrSmooth.x * 0.24, t),
      lerp(wallY, catY + ptrSmooth.y * 0.18, t),
      lerp(wallZ, catZ, t),
    );
    tmpTargetRot.set(
      lerp(wallTiltX, catRx, t),
      lerp(wallTiltY, catRy, t),
      lerp(wallTiltZ, catRz, t),
    );
    return {
      pos: tmpTargetPos,
      rot: tmpTargetRot,
      scale: lerp(0.84 * mobScale, catScale, t),
      bend: lerp(0, catBend, t),
      opacity: lerp(1.0, catOpacity, t),
      highlight: isCategoryMatch ? t * 0.85 : 0,
    };
  }

  // DOM Layer Visibility & Line-Mask Sync inside Sticky Stage
  const heroSplitLines = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-line]'));
  const heroSubBlocks = Array.from(document.querySelectorAll<HTMLElement>('[data-hero-sub]'));

  function syncDomLayers(progress: number): void {
    // 1. Hero Typography Exit (`0.00 -> 0.13`)
    if (layerHero) {
      const heroVisible = progress < 0.15;
      layerHero.classList.toggle('is-on', heroVisible);
      if (heroVisible) {
        const subExit = smoothstep(0.015, 0.085, progress);
        const headExit = smoothstep(0.04, 0.135, progress);

        heroSubBlocks.forEach((el, i) => {
          const local = clamp(subExit * 1.15 - i * 0.08, 0, 1);
          el.style.transform = `translate3d(0, ${(local * 110).toFixed(1)}%, 0)`;
          el.style.opacity = (1 - local).toFixed(3);
        });

        heroSplitLines.forEach((el, i) => {
          const local = clamp(headExit * 1.12 - i * 0.06, 0, 1);
          el.style.transform = `translate3d(0, ${(local * 108).toFixed(1)}%, 0)`;
          el.style.opacity = (1 - local * 0.95).toFixed(3);
        });
      }
    }

    // 2. 50% Cylindrical Drum Union Caption (`0.13 -> 0.25`)
    if (layerUnionBadge) {
      const showUnion = progress >= 0.12 && progress <= 0.255;
      layerUnionBadge.classList.toggle('is-on', showUnion);
      if (showUnion) {
        const enter = smoothstep(0.12, 0.16, progress);
        const leave = 1 - smoothstep(0.22, 0.255, progress);
        const alpha = Math.min(enter, leave);
        layerUnionBadge.style.opacity = alpha.toFixed(3);
        layerUnionBadge.style.transform = `translate3d(-50%, ${((1 - alpha) * 14).toFixed(1)}px, 0)`;
      }
    }

    // 3. 100% Wall Convergence Editorial Bridge (`0.255 -> 0.365`)
    if (layerBridge) {
      const showBridge = progress >= 0.25 && progress < 0.37;
      layerBridge.classList.toggle('is-on', showBridge);
      if (showBridge) {
        const enter = smoothstep(0.255, 0.295, progress);
        const leave = 1 - smoothstep(0.335, 0.37, progress);
        const alpha = Math.min(enter, leave);
        layerBridge.style.opacity = alpha.toFixed(3);
        layerBridge.style.transform = `translate3d(0, ${((1 - enter) * 24 - (1 - leave) * 18).toFixed(1)}px, 0)`;
      }
    }

    // 4. Dynamic Scroll-Coupled Category Gallery (`0.355 -> 1.00`)
    if (layerCategories) {
      const showCats = progress >= 0.355;
      layerCategories.classList.toggle('is-on', showCats);
      if (showCats) {
        const enter = smoothstep(0.355, 0.395, progress);
        layerCategories.style.opacity = enter.toFixed(3);

        const catEnd = isMobileViewport ? 0.915 : 0.985;
        const catNorm = clamp((progress - 0.36) / (catEnd - 0.36), 0, 0.9999);
        const nextCatIdx = Math.floor(catNorm * STORY_CATEGORIES.length);
        setActiveCategoryUI(nextCatIdx);
        drawTickRuler(catRulerCanvas, catNorm, 45);
      }
    }

    drawTickRuler(edgeRulerCanvas, progress, 65);
  }

  // Shared Single-Ticker Render Loop
  const unsubscribe = subscribeFrame((timeSec, scrollVelocity) => {
    if (!renderer || !storyRoom || !storyStage) return;

    const roomRect = storyRoom.getBoundingClientRect();
    // Pause GPU work when scrolled completely past the story room
    if (roomRect.bottom < -120 || roomRect.top > window.innerHeight + 120) {
      return;
    }

    let rawProgress: number;
    if (isMobileViewport) {
      const stageTop = parseFloat(getComputedStyle(storyStage).top) || 82;
      const pinnedTravel = Math.max(1, storyRoom.offsetHeight - storyStage.offsetHeight);
      rawProgress = clamp((stageTop - roomRect.top) / pinnedTravel, 0, 1);
    } else {
      const maxTravel = Math.max(1, storyRoom.offsetHeight - window.innerHeight);
      rawProgress = clamp(-roomRect.top / maxTravel, 0, 1);
    }
    currentStoryProgress += (rawProgress - currentStoryProgress) * (reduced ? 1 : 0.24);

    ptrSmooth.x += (ptrNorm.x - ptrSmooth.x) * 0.085;
    ptrSmooth.y += (ptrNorm.y - ptrSmooth.y) * 0.085;
    heroLogoHoverSmooth += ((pointerOverHeroLogo ? 1 : 0) - heroLogoHoverSmooth) * 0.14;

    syncDomLayers(currentStoryProgress);

    // Synchronized 3D Floating Hero Centerpiece Logo (phase-locked with 3D product cloud)
    if (heroFloatingLogo && currentStoryProgress < 0.155) {
      const idleAmp = reduced ? 0 : 1;
      const effPtrX = isMobileViewport ? ptrSmooth.x + Math.sin(timeSec * 0.42) * 0.22 * idleAmp : ptrSmooth.x;
      const effPtrY = isMobileViewport ? ptrSmooth.y + Math.cos(timeSec * 0.34) * 0.18 * idleAmp : ptrSmooth.y;

      const bobX = Math.sin(timeSec * 0.62 + 0.45) * 7.5 * idleAmp;
      const bobY = (Math.cos(timeSec * 0.54) * 10.5 + Math.sin(timeSec * 1.08) * 2.5) * idleAmp;
      const paraX = -effPtrX * (isMobileViewport ? 14 : 26);
      const paraY = -effPtrY * (isMobileViewport ? 11 : 19);

      const exitT = smoothstep(0.025, 0.138, currentStoryProgress);
      const scrollLiftY = -exitT * 30;
      const velTilt = reduced ? 0 : clamp(scrollVelocity * 0.08, -7, 7);

      const rotX = Math.cos(timeSec * 0.52) * 3.2 * idleAmp + effPtrY * 9.5 + velTilt;
      const rotY = Math.sin(timeSec * 0.44) * 4.4 * idleAmp - effPtrX * 12.5;
      const rotZ = Math.sin(timeSec * 0.48 + 0.25) * 1.65 * idleAmp - effPtrX * 1.8;

      const scale = (1 - exitT * 0.22) * (1 + heroLogoHoverSmooth * 0.055);
      const alpha = 1 - exitT;

      const tx = bobX + paraX;
      const ty = bobY + paraY + scrollLiftY;

      heroFloatingLogo.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      heroFloatingLogo.style.opacity = alpha.toFixed(3);

      const breatheSub = Math.pow(0.5 + 0.5 * Math.sin(timeSec * 0.58 - 0.6), 2.4) * 0.22 * idleAmp;
      const subAlpha = clamp(Math.max(breatheSub, heroLogoHoverSmooth), 0, 1);
      heroFloatingLogo.style.setProperty('--hero-logo-sub-alpha', subAlpha.toFixed(3));
    }

    // Raycast hover detection during Hero scattered phase
    if (!isMobileViewport && pointerInsideStage && !pointerOverHeroLogo && currentStoryProgress < 0.22) {
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(
        entries.map((e) => e.mesh),
        false,
      );
      if (hits.length > 0) {
        const hitMesh = hits[0].object as THREE.Mesh;
        hoveredProductId = (hitMesh.userData.productId as string) || null;
        storyStage.style.cursor = 'pointer';
        if (hoverPill) {
          hoverPill.hidden = false;
          hoverPill.textContent = `${hitMesh.userData.label} • Clique para orçar`;
          hoverPill.style.transform = `translate3d(${(ptrClient.x + 16).toFixed(0)}px, ${(ptrClient.y + 16).toFixed(0)}px, 0)`;
        }
      } else {
        hoveredProductId = null;
        storyStage.style.cursor = '';
        if (hoverPill) hoverPill.hidden = true;
      }
    } else if (hoverPill && !hoverPill.hidden) {
      hoveredProductId = null;
      storyStage.style.cursor = '';
      hoverPill.hidden = true;
    }

    // Update all 20 Three.js card meshes
    const total = entries.length;
    const damp = reduced ? 1 : 0.16;
    const velNorm = clamp(scrollVelocity * 0.015, -1.2, 1.2);

    for (let i = 0; i < total; i++) {
      const entry = entries[i];
      const target = computeCardTargetPose(entry, i, total, currentStoryProgress, timeSec);

      // Gentle magnetic lift when hovered in Hero
      const hoverBoostZ = hoveredProductId === entry.item.productId ? 0.55 : 0;

      entry.prevPos.copy(entry.currPos);
      entry.currPos.x = lerp(entry.currPos.x, target.pos.x, damp);
      entry.currPos.y = lerp(entry.currPos.y, target.pos.y, damp);
      entry.currPos.z = lerp(entry.currPos.z, target.pos.z + hoverBoostZ, damp);

      entry.currRot.x = lerp(entry.currRot.x, target.rot.x, damp);
      entry.currRot.y = lerp(entry.currRot.y, target.rot.y, damp);
      entry.currRot.z = lerp(entry.currRot.z, target.rot.z, damp);

      entry.currScale = lerp(entry.currScale, target.scale * (hoverBoostZ > 0 ? 1.07 : 1), damp);
      entry.currBend = lerp(entry.currBend, target.bend, damp);
      entry.currOpacity = lerp(entry.currOpacity, target.opacity, damp);

      entry.mesh.position.copy(entry.currPos);
      entry.mesh.rotation.set(entry.currRot.x, entry.currRot.y, entry.currRot.z);
      entry.mesh.scale.setScalar(entry.currScale);

      const dx = entry.currPos.x - entry.prevPos.x;
      const dy = entry.currPos.y - entry.prevPos.y;
      const speed = Math.hypot(dx, dy);

      const uniforms = entry.mesh.material.uniforms;
      uniforms.uBend.value = entry.currBend;
      uniforms.uTime.value = timeSec;
      uniforms.uWave.value = reduced ? 0 : clamp(speed * 6 + Math.abs(velNorm) * 0.5, 0, 1);
      uniforms.uOpacity.value = entry.currOpacity;
      uniforms.uHighlight.value = target.highlight;

      if (reduced) {
        uniforms.uSmear.value.set(0, 0);
      } else {
        uniforms.uSmear.value.set(
          clamp(dx * 5.2, -1.35, 1.35),
          clamp(dy * 5.2 + velNorm * 0.45, -1.35, 1.35),
        );
      }
    }

    renderer.render(scene, camera);
  });

  // Explicit link in bridge to jump straight past sticky story to full searchable 41-product grid
  document.querySelectorAll<HTMLElement>('[data-jump-full-catalog]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      scrollToTarget('#catalogo', -76);
    });
  });

  // Full VRAM & listener disposal per threejs/SKILL.md
  return () => {
    unsubscribe();
    window.removeEventListener('resize', handleResize);
    sharedGeometry.dispose();
    for (const tex of loadedTextures) tex.dispose();
    for (const entry of entries) entry.mesh.material.dispose();
    renderer?.dispose();
  };
}
