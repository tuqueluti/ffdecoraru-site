import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from '../lib/scroll';

gsap.registerPlugin(ScrollTrigger);

export function initScrollShowcase(_onSelectProduct: (productId: string) => void): void {
  if (prefersReducedMotion()) {
    gsap.set('[data-reveal], [data-wipe-card]', { clearProps: 'all', autoAlpha: 1 });
    return;
  }

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const revealGroups = gsap.utils.toArray<HTMLElement>('[data-reveal]');
    revealGroups.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        gsap.set(el, { autoAlpha: 1, y: 0 });
        return;
      }
      gsap.from(el, {
        y: 22,
        autoAlpha: 0,
        duration: 0.72,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    });

    const wipeCards = gsap.utils.toArray<HTMLElement>('[data-wipe-card]');
    wipeCards.forEach((card, index) => {
      const media = card.querySelector<HTMLElement>('.fabric-card__visual');
      if (!media) return;
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        gsap.set(media, { clipPath: 'inset(0% 0% 0% 0%)' });
        return;
      }
      gsap.fromTo(
        media,
        { clipPath: 'inset(0% 0% 100% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.82,
          delay: (index % 2) * 0.08,
          ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            once: true,
          },
        },
      );
    });
  });
}
