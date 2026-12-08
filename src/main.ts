import './styles/tokens.css';
import './styles/main.css';
import './styles/story.css';
import './styles/interactive-nav.css';

import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScrollSpine, lockPageScroll, scrollToTarget, unlockPageScroll } from './lib/scroll';
import { initBrushReveal } from './modules/brush-reveal';
import { initCatalogUI } from './modules/catalog-ui';
import { initInteractivePageExperience } from './modules/interactive-nav';
import { initPremotioStory } from './modules/premotio-story';
import { initScrollShowcase } from './modules/scroll-showcase';
import { initSizeGuidesAndFaq } from './modules/size-guides';

function initNavigation(onReplayBrush: () => void): void {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileClose = document.getElementById('mobile-drawer-close');
  const progressBar = document.getElementById('scroll-progress-bar');
  const floatingDock = document.querySelector<HTMLElement>('.floating-dock');

  const updateHeaderState = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 28);
    floatingDock?.classList.toggle('is-visible', y > 260);

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
  };

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  function setMobileMenu(open: boolean): void {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.hidden = !open;
    mobileDrawer.classList.toggle('is-open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      lockPageScroll();
    } else {
      unlockPageScroll();
    }
  }

  mobileToggle?.addEventListener('click', () => {
    const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenu(!isOpen);
  });

  mobileClose?.addEventListener('click', () => setMobileMenu(false));

  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) setMobileMenu(false);
  });

  document.addEventListener('click', (e) => {
    const replayTrigger = (e.target as HTMLElement).closest<HTMLElement>('[data-replay-brush]');
    if (replayTrigger) {
      e.preventDefault();
      setMobileMenu(false);
      onReplayBrush();
      return;
    }

    const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    // Skip if handled by [data-jump-category] or [data-scroll-story-cats]
    if (link.hasAttribute('data-jump-category') || link.hasAttribute('data-scroll-story-cats')) {
      setMobileMenu(false);
      return;
    }
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;

    e.preventDefault();
    setMobileMenu(false);
    scrollToTarget(target, -82);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileToggle?.getAttribute('aria-expanded') === 'true') {
      setMobileMenu(false);
    }
  });
}

function bootstrap(): void {
  initScrollSpine();
  const catalogApi = initCatalogUI();
  initPremotioStory((productId) => catalogApi.openProductModal(productId));
  initScrollShowcase((productId) => catalogApi.openProductModal(productId));
  initSizeGuidesAndFaq((productId) => catalogApi.openProductModal(productId));
  initInteractivePageExperience();

  const brushApi = initBrushReveal(() => {
    ScrollTrigger.refresh();
  });

  initNavigation(() => brushApi.replay());
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap, { once: true });
} else {
  bootstrap();
}
