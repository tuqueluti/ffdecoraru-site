import {
  BRAND_CONTACT,
  CATALOG_PRODUCTS,
  CATEGORIES,
  buildProductWhatsAppUrl,
  formatBRL,
  getLowestPrice,
  resolveOptionForQuantity,
  type CatalogProduct,
  type CategoryId,
} from '../data/catalog';
import { lockPageScroll, scrollToTarget, unlockPageScroll } from '../lib/scroll';

const WHATSAPP_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor"><path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.75.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.1-.23-.17-.48-.29Z"/></svg>`;

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderCardSelector(product: CatalogProduct, selectedIndex: number): string {
  if (product.options.length <= 1) {
    return `
      <div class="product-card__single-tier">
        <span>${escapeHtml(product.options[0].label)}</span>
      </div>
    `;
  }

  if (product.pricingMode === 'sizes') {
    const opts = product.options
      .map(
        (opt, idx) =>
          `<option value="${idx}" ${idx === selectedIndex ? 'selected' : ''}>${escapeHtml(opt.label)}: ${formatBRL(opt.price)}</option>`,
      )
      .join('');
    return `
      <div class="product-card__select-wrap">
        <label class="sr-only" for="sel-${product.id}">Escolher medida de ${escapeHtml(product.name)}</label>
        <select id="sel-${product.id}" class="product-card__select" data-option-select="${product.id}">
          ${opts}
        </select>
      </div>
    `;
  }

  // Tiered pills right on the card
  const pills = product.options
    .map(
      (opt, idx) => `
      <button
        type="button"
        class="tier-pill ${idx === selectedIndex ? 'is-selected' : ''}"
        data-tier-btn="${product.id}"
        data-tier-idx="${idx}"
        aria-pressed="${idx === selectedIndex}"
      >${escapeHtml(opt.shortLabel)}</button>
    `,
    )
    .join('');

  return `<div class="product-card__tiers" role="group" aria-label="Faixas de quantidade">${pills}</div>`;
}

function renderProductCard(product: CatalogProduct, selectedIndex: number): string {
  const opt = product.options[selectedIndex] ?? product.options[0];
  const basePrice = product.options[0].price;
  const lowestOpt = getLowestPrice(product);
  const savingsPct =
    product.pricingMode === 'tiers' && opt.price < basePrice
      ? Math.round(((basePrice - opt.price) / basePrice) * 100)
      : 0;
  const waUrl = buildProductWhatsAppUrl(product, selectedIndex);

  return `
    <article class="product-card" data-product-card="${product.id}" data-category="${product.category}">
      <div class="product-card__media-wrap">
        <button
          type="button"
          class="product-card__media-btn"
          data-modal-open="${product.id}"
          aria-label="Abrir tabela completa e simulador de ${escapeHtml(product.name)}"
        >
          <img
            src="${product.image}"
            alt="${escapeHtml(product.name)} - ${escapeHtml(product.dimensions)}"
            width="480"
            height="480"
            loading="lazy"
            decoding="async"
            class="product-card__img"
          />
        </button>
        <div class="product-card__badges">
          <span class="badge badge--cat">${escapeHtml(product.categoryLabel)}</span>
          <span class="badge badge--min">${product.minOrder > 1 ? `Mín. ${product.minOrder} un.` : 'Por medida/kit'}</span>
        </div>
      </div>

      <div class="product-card__body">
        <div class="product-card__meta-row">
          <span class="product-card__dim">${escapeHtml(product.dimensions)}</span>
        </div>
        <h3 class="product-card__title">
          <button type="button" class="product-card__title-btn" data-modal-open="${product.id}">
            ${escapeHtml(product.name)}
          </button>
        </h3>
        <p class="product-card__fabric">${escapeHtml(product.fabric)}</p>
        <p class="product-card__summary">${escapeHtml(product.summary)}</p>

        ${renderCardSelector(product, selectedIndex)}

        <div class="product-card__price-box">
          <div class="product-card__price-main">
            <span class="product-card__price-label" data-price-caption="${product.id}">
              ${escapeHtml(opt.label)}
            </span>
            <div class="product-card__price-row">
              <strong class="product-card__price-val" data-price-value="${product.id}">
                ${formatBRL(opt.price)}<small>${opt.unitSuffix}</small>
              </strong>
              <span
                class="product-card__saving ${savingsPct > 0 ? 'is-visible' : ''}"
                data-price-saving="${product.id}"
              >${savingsPct > 0 ? `-${savingsPct}% no lote` : ''}</span>
            </div>
          </div>
          ${
            product.pricingMode === 'tiers' && lowestOpt.price < opt.price
              ? `<span class="product-card__floor" data-price-floor="${product.id}">Chega a ${formatBRL(lowestOpt.price)} no atacado</span>`
              : `<span class="product-card__floor" data-price-floor="${product.id}">Estampa 100% personalizada</span>`
          }
        </div>

        <div class="product-card__actions">
          <a
            href="${waUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn--whatsapp product-card__wa"
            data-wa-link="${product.id}"
            aria-label="Solicitar atendimento personalizado no WhatsApp para ${escapeHtml(product.name)}"
          >
            ${WHATSAPP_ICON}
            <span>Pedir no WhatsApp</span>
          </a>
          <button
            type="button"
            class="btn btn--ghost product-card__detail-btn"
            data-modal-open="${product.id}"
          >
            Tabela e lote
          </button>
        </div>
      </div>
    </article>
  `;
}

export function initCatalogUI(): {
  openProductModal: (productId: string) => void;
  filterByCategory: (cat: CategoryId) => void;
} {
  const tabsContainer = document.getElementById('catalog-tabs');
  const gridContainer = document.getElementById('catalog-grid');
  const countEl = document.getElementById('catalog-count');
  const searchInput = document.getElementById('catalog-search') as HTMLInputElement | null;
  const searchClearBtn = document.getElementById('catalog-search-clear');
  const emptyState = document.getElementById('catalog-empty');
  const resetFilterBtn = document.getElementById('catalog-reset-btn');
  const modal = document.getElementById('product-modal') as HTMLDialogElement | null;
  const modalBody = document.getElementById('product-modal-content');

  let activeCategory: CategoryId = 'todos';
  let searchQuery = '';
  const selectedOptions = new Map<string, number>();

  for (const p of CATALOG_PRODUCTS) {
    selectedOptions.set(p.id, 0);
  }

  function getCategoryCount(catId: CategoryId): number {
    if (catId === 'todos') return CATALOG_PRODUCTS.length;
    return CATALOG_PRODUCTS.filter((p) => p.category === catId).length;
  }

  function renderTabs(): void {
    if (!tabsContainer) return;
    tabsContainer.innerHTML = CATEGORIES.map((cat) => {
      const count = getCategoryCount(cat.id);
      const isActive = cat.id === activeCategory;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="cat-tab ${isActive ? 'is-active' : ''}"
          data-cat-tab="${cat.id}"
        >
          <span>${escapeHtml(cat.shortLabel)}</span>
          <small class="cat-tab__count">${count}</small>
        </button>
      `;
    }).join('');
  }

  function getFilteredProducts(): CatalogProduct[] {
    const q = searchQuery.trim().toLowerCase();
    return CATALOG_PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === 'todos' || p.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = `${p.name} ${p.categoryLabel} ${p.dimensions} ${p.fabric} ${p.summary}`.toLowerCase();
      return haystack.includes(q);
    });
  }

  function renderGrid(): void {
    if (!gridContainer) return;
    const filtered = getFilteredProducts();

    if (countEl) {
      countEl.textContent =
        filtered.length === 1
          ? '1 produto exibido'
          : `${filtered.length} produtos exibidos`;
    }

    if (filtered.length === 0) {
      gridContainer.innerHTML = '';
      if (emptyState) emptyState.hidden = false;
      return;
    }

    if (emptyState) emptyState.hidden = true;
    gridContainer.innerHTML = filtered
      .map((p) => renderProductCard(p, selectedOptions.get(p.id) ?? 0))
      .join('');
  }

  function updateCardSelection(productId: string, optionIdx: number): void {
    const product = CATALOG_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    selectedOptions.set(productId, optionIdx);

    const card = gridContainer?.querySelector<HTMLElement>(`[data-product-card="${productId}"]`);
    if (!card) return;

    const opt = product.options[optionIdx] ?? product.options[0];
    const basePrice = product.options[0].price;
    const lowestOpt = getLowestPrice(product);
    const savingsPct =
      product.pricingMode === 'tiers' && opt.price < basePrice
        ? Math.round(((basePrice - opt.price) / basePrice) * 100)
        : 0;

    card.querySelectorAll<HTMLButtonElement>(`[data-tier-btn="${productId}"]`).forEach((btn) => {
      const isSel = Number(btn.dataset.tierIdx) === optionIdx;
      btn.classList.toggle('is-selected', isSel);
      btn.setAttribute('aria-pressed', String(isSel));
    });

    const captionEl = card.querySelector<HTMLElement>(`[data-price-caption="${productId}"]`);
    if (captionEl) captionEl.textContent = opt.label;

    const valEl = card.querySelector<HTMLElement>(`[data-price-value="${productId}"]`);
    if (valEl) valEl.innerHTML = `${formatBRL(opt.price)}<small>${opt.unitSuffix}</small>`;

    const savEl = card.querySelector<HTMLElement>(`[data-price-saving="${productId}"]`);
    if (savEl) {
      savEl.textContent = savingsPct > 0 ? `-${savingsPct}% no lote` : '';
      savEl.classList.toggle('is-visible', savingsPct > 0);
    }

    const floorEl = card.querySelector<HTMLElement>(`[data-price-floor="${productId}"]`);
    if (floorEl) {
      floorEl.textContent =
        product.pricingMode === 'tiers' && lowestOpt.price < opt.price
          ? `Chega a ${formatBRL(lowestOpt.price)} no atacado`
          : 'Estampa 100% personalizada';
    }

    const waEl = card.querySelector<HTMLAnchorElement>(`[data-wa-link="${productId}"]`);
    if (waEl) {
      waEl.href = buildProductWhatsAppUrl(product, optionIdx);
    }
  }

  function openProductModal(productId: string): void {
    const product = CATALOG_PRODUCTS.find((p) => p.id === productId);
    if (!product || !modal || !modalBody) return;

    const currentOptIdx = selectedOptions.get(product.id) ?? 0;
    const currentOpt = product.options[currentOptIdx] ?? product.options[0];
    const defaultQty = currentOpt.minQty ?? product.minOrder;

    const rowsHtml = product.options
      .map(
        (opt, idx) => `
        <tr data-modal-row="${idx}" class="${idx === currentOptIdx ? 'is-active' : ''}">
          <td>${escapeHtml(opt.label)}</td>
          <td class="num"><strong>${formatBRL(opt.price)}</strong>${opt.unitSuffix}</td>
        </tr>
      `,
      )
      .join('');

    const simResolved =
      product.pricingMode === 'tiers'
        ? resolveOptionForQuantity(product, defaultQty)
        : {
            option: currentOpt,
            effectiveQty: defaultQty,
            totalEstimate: Number((currentOpt.price * defaultQty).toFixed(2)),
          };

    modalBody.innerHTML = `
      <div class="pmodal__grid">
        <div class="pmodal__visual">
          <img
            src="${product.image}"
            alt="${escapeHtml(product.name)}"
            width="560"
            height="560"
            class="pmodal__img"
          />
          <div class="pmodal__tags">
            <span class="badge badge--cat">${escapeHtml(product.categoryLabel)}</span>
            <span class="badge badge--min">${escapeHtml(product.minOrderLabel)}</span>
            <span class="badge">Catálogo 2026 • Pág. ${product.catalogPage}</span>
          </div>
        </div>

        <div class="pmodal__details">
          <div class="pmodal__header">
            <p class="pmodal__dim">${escapeHtml(product.dimensions)}</p>
            <h2 id="pmodal-title" class="pmodal__title">${escapeHtml(product.name)}</h2>
            <p class="pmodal__fabric">${escapeHtml(product.fabric)}</p>
          </div>

          <p class="pmodal__desc">${escapeHtml(product.summary)}</p>
          ${product.note ? `<p class="pmodal__note">${escapeHtml(product.note)}</p>` : ''}

          <div class="pmodal__simulator">
            <div class="pmodal__sim-head">
              ${
                product.pricingMode === 'sizes' || product.options.length > 1 && product.pricingMode === 'kits'
                  ? `
                  <div class="pmodal__field">
                    <label for="modal-size-select">Medida / Opção</label>
                    <select id="modal-size-select" class="pmodal__select">
                      ${product.options
                        .map(
                          (o, i) =>
                            `<option value="${i}" ${i === currentOptIdx ? 'selected' : ''}>${escapeHtml(o.label)} (${formatBRL(o.price)})</option>`,
                        )
                        .join('')}
                    </select>
                  </div>
                  `
                  : ''
              }
              <div class="pmodal__field">
                <label for="modal-qty-input">Simular quantidade (${product.minOrder > 1 ? `mín. ${product.minOrder}` : 'a partir de 1'})</label>
                <div class="pmodal__stepper">
                  <button type="button" class="stepper-btn" data-qty-step="-10" aria-label="Diminuir 10 unidades">-10</button>
                  <input
                    id="modal-qty-input"
                    type="number"
                    min="${product.minOrder}"
                    max="5000"
                    step="1"
                    value="${defaultQty}"
                    class="pmodal__qty-input"
                  />
                  <button type="button" class="stepper-btn" data-qty-step="10" aria-label="Adicionar 10 unidades">+10</button>
                  <button type="button" class="stepper-btn" data-qty-step="50" aria-label="Adicionar 50 unidades">+50</button>
                </div>
              </div>
            </div>

            <div class="pmodal__sim-result">
              <div>
                <span class="pmodal__sim-label">Valor unitário na faixa</span>
                <strong id="modal-unit-price" class="pmodal__sim-unit">${formatBRL(simResolved.option.price)}${simResolved.option.unitSuffix}</strong>
              </div>
              <div>
                <span class="pmodal__sim-label">Estimativa do lote (<span id="modal-eff-qty">${simResolved.effectiveQty}</span>)</span>
                <strong id="modal-total-price" class="pmodal__sim-total">${formatBRL(simResolved.totalEstimate)}</strong>
              </div>
            </div>
          </div>

          <div class="pmodal__table-wrap">
            <table class="pmodal__table">
              <thead>
                <tr>
                  <th>${product.pricingMode === 'sizes' ? 'Tamanho disponível' : 'Faixa de quantidade'}</th>
                  <th class="num">Valor de referência</th>
                </tr>
              </thead>
              <tbody>
                ${rowsHtml}
              </tbody>
            </table>
          </div>

          <p class="pmodal__disclaimer">
            Valores de referência do Catálogo 2026 para produção sob encomenda. Nosso designer monta a prévia da arte personalizada e a equipe confirma prazo e frete pelo WhatsApp (${BRAND_CONTACT.whatsappDisplay}).
          </p>

          <div class="pmodal__cta-row">
            <a
              id="modal-wa-cta"
              href="${buildProductWhatsAppUrl(product, currentOptIdx, defaultQty)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn--whatsapp btn--lg pmodal__wa-btn"
            >
              ${WHATSAPP_ICON}
              <span>Atendimento personalizado no WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    `;

    const qtyInput = modalBody.querySelector<HTMLInputElement>('#modal-qty-input');
    const sizeSelect = modalBody.querySelector<HTMLSelectElement>('#modal-size-select');
    const unitEl = modalBody.querySelector<HTMLElement>('#modal-unit-price');
    const effQtyEl = modalBody.querySelector<HTMLElement>('#modal-eff-qty');
    const totalEl = modalBody.querySelector<HTMLElement>('#modal-total-price');
    const waCta = modalBody.querySelector<HTMLAnchorElement>('#modal-wa-cta');

    const syncSimulator = () => {
      const rawQty = Number(qtyInput?.value || product.minOrder);
      const effQty = Math.max(product.minOrder, Math.round(rawQty));
      const optIdx = sizeSelect ? Number(sizeSelect.value) : (selectedOptions.get(product.id) ?? 0);

      if (product.pricingMode === 'tiers') {
        const res = resolveOptionForQuantity(product, effQty);
        const matchedIdx = Math.max(0, product.options.indexOf(res.option));
        selectedOptions.set(product.id, matchedIdx);
        updateCardSelection(product.id, matchedIdx);

        if (unitEl) unitEl.textContent = `${formatBRL(res.option.price)}${res.option.unitSuffix}`;
        if (effQtyEl) effQtyEl.textContent = `${res.effectiveQty} un.`;
        if (totalEl) totalEl.textContent = formatBRL(res.totalEstimate);
        if (waCta) waCta.href = buildProductWhatsAppUrl(product, matchedIdx, res.effectiveQty);

        modalBody.querySelectorAll<HTMLTableRowElement>('[data-modal-row]').forEach((tr) => {
          tr.classList.toggle('is-active', Number(tr.dataset.modalRow) === matchedIdx);
        });
      } else {
        const opt = product.options[optIdx] ?? product.options[0];
        selectedOptions.set(product.id, optIdx);
        updateCardSelection(product.id, optIdx);
        const total = Number((opt.price * effQty).toFixed(2));

        if (unitEl) unitEl.textContent = `${formatBRL(opt.price)}${opt.unitSuffix}`;
        if (effQtyEl) effQtyEl.textContent = `${effQty}`;
        if (totalEl) totalEl.textContent = formatBRL(total);
        if (waCta) waCta.href = buildProductWhatsAppUrl(product, optIdx, effQty);

        modalBody.querySelectorAll<HTMLTableRowElement>('[data-modal-row]').forEach((tr) => {
          tr.classList.toggle('is-active', Number(tr.dataset.modalRow) === optIdx);
        });
      }
    };

    qtyInput?.addEventListener('input', syncSimulator);
    sizeSelect?.addEventListener('change', syncSimulator);

    modalBody.querySelectorAll<HTMLButtonElement>('[data-qty-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!qtyInput) return;
        const delta = Number(btn.dataset.qtyStep || 0);
        const next = Math.max(product.minOrder, Number(qtyInput.value || product.minOrder) + delta);
        qtyInput.value = String(next);
        syncSimulator();
      });
    });

    lockPageScroll();
    if (!modal.open) {
      modal.showModal();
    }
  }

  function closeProductModal(): void {
    if (!modal || !modal.open) return;
    modal.close();
    unlockPageScroll();
  }

  function filterByCategory(catId: CategoryId, shouldScroll = false): void {
    activeCategory = catId;
    renderTabs();
    renderGrid();
    if (shouldScroll) {
      const catSection = document.getElementById('catalogo');
      if (catSection) scrollToTarget(catSection, -76);
    }
  }

  // Event listeners
  tabsContainer?.addEventListener('click', (e) => {
    const tab = (e.target as HTMLElement).closest<HTMLButtonElement>('[data-cat-tab]');
    if (!tab) return;
    const catId = tab.dataset.catTab as CategoryId;
    filterByCategory(catId, false);
  });

  // External category jump links (navbar / footer / showcase)
  document.addEventListener('click', (e) => {
    const jump = (e.target as HTMLElement).closest<HTMLElement>('[data-jump-category]');
    if (!jump) return;
    e.preventDefault();
    const catId = jump.dataset.jumpCategory as CategoryId;
    if (searchInput) {
      searchInput.value = '';
      searchQuery = '';
      if (searchClearBtn) searchClearBtn.hidden = true;
    }
    filterByCategory(catId, true);
  });

  gridContainer?.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const tierBtn = target.closest<HTMLButtonElement>('[data-tier-btn]');
    if (tierBtn) {
      const productId = tierBtn.dataset.tierBtn!;
      const idx = Number(tierBtn.dataset.tierIdx || 0);
      updateCardSelection(productId, idx);
      return;
    }

    const modalTrigger = target.closest<HTMLElement>('[data-modal-open]');
    if (modalTrigger) {
      const productId = modalTrigger.dataset.modalOpen!;
      openProductModal(productId);
    }
  });

  gridContainer?.addEventListener('change', (e) => {
    const sel = (e.target as HTMLElement).closest<HTMLSelectElement>('[data-option-select]');
    if (!sel) return;
    const productId = sel.dataset.optionSelect!;
    updateCardSelection(productId, Number(sel.value || 0));
  });

  searchInput?.addEventListener('input', () => {
    searchQuery = searchInput.value;
    if (searchClearBtn) {
      searchClearBtn.hidden = searchQuery.length === 0;
    }
    renderGrid();
  });

  searchClearBtn?.addEventListener('click', () => {
    if (!searchInput) return;
    searchInput.value = '';
    searchQuery = '';
    searchClearBtn.hidden = true;
    searchInput.focus();
    renderGrid();
  });

  resetFilterBtn?.addEventListener('click', () => {
    activeCategory = 'todos';
    searchQuery = '';
    if (searchInput) searchInput.value = '';
    if (searchClearBtn) searchClearBtn.hidden = true;
    renderTabs();
    renderGrid();
  });

  // Modal close handlers (backdrop click, close button, native Esc cancel)
  document.getElementById('product-modal-close')?.addEventListener('click', closeProductModal);
  modal?.addEventListener('close', () => unlockPageScroll());
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeProductModal();
    }
  });

  renderTabs();
  renderGrid();

  return { openProductModal, filterByCategory };
}
