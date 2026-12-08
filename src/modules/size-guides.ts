import {
  CATALOG_PRODUCTS,
  SCARF_SCALE_ITEMS,
  SHIRT_SIZE_TABLES,
  buildProductWhatsAppUrl,
  formatBRL,
} from '../data/catalog';

export function initSizeGuidesAndFaq(onOpenProduct: (productId: string) => void): void {
  initScarfScaleComparator(onOpenProduct);
  initShirtSizeTabs();
  initFaqAccordion();
}

function initScarfScaleComparator(onOpenProduct: (productId: string) => void): void {
  const buttonsWrap = document.getElementById('scarf-scale-controls');
  const svgStage = document.getElementById('scarf-scale-svg');
  const detailBox = document.getElementById('scarf-scale-detail');

  if (!buttonsWrap || !svgStage || !detailBox) return;

  let activeIdx = 4; // Default highlight: 90 x 90 cm

  function render(): void {
    if (!buttonsWrap || !svgStage || !detailBox) return;
    const selected = SCARF_SCALE_ITEMS[activeIdx];
    const linkedProduct = CATALOG_PRODUCTS.find((p) => p.id === selected.productId);

    buttonsWrap.innerHTML = SCARF_SCALE_ITEMS.map(
      (item, idx) => `
      <button
        type="button"
        class="scale-pill ${idx === activeIdx ? 'is-active' : ''}"
        data-scarf-idx="${idx}"
        aria-pressed="${idx === activeIdx}"
      >
        <span class="scale-pill__dot" style="background:${item.color}"></span>
        <span>${item.label}</span>
      </button>
    `,
    ).join('');

    // Proportional SVG diagram (1 cm = 1.9 SVG units inside 380x340 viewBox)
    const unit = 1.85;
    const squares = SCARF_SCALE_ITEMS.filter((i) => i.shape === 'square').sort(
      (a, b) => b.widthCm - a.widthCm,
    );
    const scarf = SCARF_SCALE_ITEMS.find((i) => i.shape === 'scarf')!;
    const bandana = SCARF_SCALE_ITEMS.find((i) => i.shape === 'triangle')!;

    const squareRects = squares
      .map((sq) => {
        const w = sq.widthCm * unit;
        const h = sq.heightCm * unit;
        const x = 18;
        const y = 22 + (90 * unit - h);
        const isSel = sq.productId === selected.productId;
        return `
          <g class="svg-scarf-item ${isSel ? 'is-highlighted' : ''}" data-svg-scarf="${sq.productId}">
            <rect
              x="${x}"
              y="${y}"
              width="${w}"
              height="${h}"
              rx="6"
              fill="${isSel ? sq.color : 'rgba(255,253,249,0.72)'}"
              fill-opacity="${isSel ? '0.26' : '0.65'}"
              stroke="${sq.color}"
              stroke-width="${isSel ? '3' : '1.4'}"
            />
            <text
              x="${x + 8}"
              y="${y + 16}"
              font-size="10.5"
              font-family="var(--font-mono)"
              font-weight="${isSel ? '700' : '500'}"
              fill="${isSel ? '#211814' : '#63554D'}"
            >${sq.widthCm}x${sq.heightCm}</text>
          </g>
        `;
      })
      .join('');

    // Echarpe 30x160 scaled proportionally beside squares (scaled 0.92x vertically to fit cleanly with clear label)
    const scarfScale = 1.72;
    const sw = scarf.widthCm * scarfScale;
    const sh = scarf.heightCm * scarfScale;
    const sx = 204;
    const sy = 22;
    const isScarfSel = selected.productId === scarf.productId;

    // Bandana 90x90x127 triangle on the right
    const bSide = 74 * unit;
    const bx = 274;
    const by = 60;
    const isBandanaSel = selected.productId === bandana.productId;

    svgStage.innerHTML = `
      <svg viewBox="0 0 430 320" role="img" aria-label="Comparativo proporcional dos tamanhos de lenços e bandana">
        <text x="18" y="14" font-size="10" font-family="var(--font-mono)" fill="#63554D">QUADRADOS (40 A 90 CM)</text>
        ${squareRects}

        <text x="${sx}" y="14" font-size="10" font-family="var(--font-mono)" fill="#63554D">30x160</text>
        <g class="svg-scarf-item ${isScarfSel ? 'is-highlighted' : ''}" data-svg-scarf="${scarf.productId}">
          <rect
            x="${sx}"
            y="${sy}"
            width="${sw}"
            height="${sh}"
            rx="6"
            fill="${isScarfSel ? scarf.color : 'rgba(255,253,249,0.72)'}"
            fill-opacity="${isScarfSel ? '0.32' : '0.65'}"
            stroke="${scarf.color}"
            stroke-width="${isScarfSel ? '3' : '1.5'}"
          />
          <text
            x="${sx + sw / 2}"
            y="${sy + sh / 2}"
            text-anchor="middle"
            font-size="10"
            font-family="var(--font-mono)"
            font-weight="700"
            fill="#211814"
            transform="rotate(-90 ${sx + sw / 2} ${sy + sh / 2})"
          >30 x 160 cm</text>
        </g>

        <text x="${bx}" y="46" font-size="10" font-family="var(--font-mono)" fill="#63554D">BANDANA DIAGONAL</text>
        <g class="svg-scarf-item ${isBandanaSel ? 'is-highlighted' : ''}" data-svg-scarf="${bandana.productId}">
          <polygon
            points="${bx},${by} ${bx + bSide},${by} ${bx + bSide / 2},${by + bSide * 0.95}"
            fill="${isBandanaSel ? bandana.color : 'rgba(255,253,249,0.72)'}"
            fill-opacity="${isBandanaSel ? '0.30' : '0.65'}"
            stroke="${bandana.color}"
            stroke-width="${isBandanaSel ? '3' : '1.5'}"
            stroke-linejoin="round"
          />
          <text
            x="${bx + bSide / 2}"
            y="${by + 36}"
            text-anchor="middle"
            font-size="10"
            font-family="var(--font-mono)"
            font-weight="700"
            fill="#211814"
          >90x90x127</text>
        </g>
      </svg>
    `;

    const waHref = linkedProduct ? buildProductWhatsAppUrl(linkedProduct, 0) : '#catalogo';
    detailBox.innerHTML = `
      <div class="scale-detail__info">
        <span class="scale-detail__kicker">Formato selecionado</span>
        <strong class="scale-detail__title">${linkedProduct ? linkedProduct.name : selected.label}</strong>
        <p class="scale-detail__spec">
          Tecido Four Way (96% Poliéster, 4% Elastano) • A partir de <strong>${formatBRL(selected.startPrice)}/un.</strong> em lotes de 300+ (pedido mínimo: 10 un.)
        </p>
      </div>
      <div class="scale-detail__actions">
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">
          Orçar ${selected.label}
        </a>
        <button type="button" class="btn btn--ghost btn--sm" data-inspect-scarf="${selected.productId}">
          Ver faixas
        </button>
      </div>
    `;
  }

  buttonsWrap.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-scarf-idx]');
    if (!btn) return;
    activeIdx = Number(btn.dataset.scarfIdx || 0);
    render();
  });

  svgStage.addEventListener('click', (e) => {
    const g = (e.target as HTMLElement).closest<SVGElement>('[data-svg-scarf]');
    if (!g) return;
    const pid = g.dataset.svgScarf;
    const idx = SCARF_SCALE_ITEMS.findIndex((i) => i.productId === pid);
    if (idx >= 0) {
      activeIdx = idx;
      render();
    }
  });

  detailBox.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-inspect-scarf]');
    if (!btn) return;
    const pid = btn.dataset.inspectScarf;
    if (pid) onOpenProduct(pid);
  });

  render();
}

function initShirtSizeTabs(): void {
  const tabBar = document.getElementById('shirt-size-tabs');
  const panel = document.getElementById('shirt-size-panel');
  if (!tabBar || !panel) return;

  let activeId: 'infantil' | 'adulto' | 'babylook' = 'adulto';

  function render(): void {
    if (!tabBar || !panel) return;
    const current = SHIRT_SIZE_TABLES.find((t) => t.id === activeId) ?? SHIRT_SIZE_TABLES[1];

    tabBar.innerHTML = SHIRT_SIZE_TABLES.map(
      (t) => `
      <button
        type="button"
        role="tab"
        aria-selected="${t.id === activeId}"
        class="size-tab ${t.id === activeId ? 'is-active' : ''}"
        data-size-tab="${t.id}"
      >${t.title}</button>
    `,
    ).join('');

    panel.innerHTML = `
      <div class="size-table-scroll">
        <table class="size-table">
          <thead>
            <tr>
              <th>Medida (cm)</th>
              ${current.sizes.map((s) => `<th class="num">${s}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Altura</strong></td>
              ${current.altura.map((v) => `<td class="num">${v} cm</td>`).join('')}
            </tr>
            <tr>
              <td><strong>Largura</strong></td>
              ${current.largura.map((v) => `<td class="num">${v} cm</td>`).join('')}
            </tr>
          </tbody>
        </table>
      </div>
      <p class="size-table__note">
        ${current.note ?? 'O tamanho pode apresentar variação de poucos centímetros na costura. Para tamanhos especiais acima do G2, consulte nosso atendimento no WhatsApp.'}
      </p>
    `;
  }

  tabBar.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-size-tab]');
    if (!btn) return;
    activeId = btn.dataset.sizeTab as 'infantil' | 'adulto' | 'babylook';
    render();
  });

  render();
}

function initFaqAccordion(): void {
  const faqList = document.getElementById('faq-list');
  if (!faqList) return;

  faqList.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('.faq-item__trigger');
    if (!btn) return;
    const item = btn.closest<HTMLElement>('.faq-item');
    if (!item) return;

    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!isOpen));
    item.classList.toggle('is-open', !isOpen);
  });
}
