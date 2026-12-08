import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type FrameSubscriber = (timeSeconds: number, velocity: number) => void;

let lenisInstance: Lenis | null = null;
let tickerBound = false;
let fallbackLastScrollY = 0;
let fallbackVelocity = 0;
const subscribers = new Set<FrameSubscriber>();

export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initScrollSpine(): Lenis | null {
  const reduced = prefersReducedMotion();

  if (!reduced) {
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.08,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
    });

    lenisInstance = lenis;
    lenis.on('scroll', ScrollTrigger.update);
  }

  if (!tickerBound) {
    tickerBound = true;
    fallbackLastScrollY = window.scrollY;
    gsap.ticker.add((time) => {
      let vel = 0;
      if (lenisInstance) {
        lenisInstance.raf(time * 1000);
        vel = lenisInstance.velocity ?? 0;
      } else {
        const dy = window.scrollY - fallbackLastScrollY;
        fallbackLastScrollY = window.scrollY;
        fallbackVelocity = fallbackVelocity * 0.8 + dy * 0.2;
        vel = fallbackVelocity;
      }
      for (const fn of subscribers) {
        fn(time, vel);
      }
    });
    gsap.ticker.lagSmoothing(0);
  }

  if (document.fonts?.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }

  let resizeTimer: number | undefined;
  window.addEventListener(
    'resize',
    () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => ScrollTrigger.refresh(), 180);
    },
    { passive: true },
  );

  return lenisInstance;
}

export function subscribeFrame(fn: FrameSubscriber): () => void {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
}

export function scrollToTarget(target: string | HTMLElement, offset = -84): void {
  const el = typeof target === 'string' ? document.querySelector<HTMLElement>(target) : target;
  if (!el) return;

  if (lenisInstance) {
    lenisInstance.scrollTo(el, { offset, duration: 1.05 });
  } else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

export function scrollToY(targetY: number, duration = 0.95): void {
  const clamped = Math.max(0, targetY);
  if (lenisInstance) {
    lenisInstance.scrollTo(clamped, { duration });
  } else {
    window.scrollTo({ top: clamped, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

export function lockPageScroll(): void {
  lenisInstance?.stop();
  document.documentElement.classList.add('is-modal-open');
}

export function unlockPageScroll(): void {
  document.documentElement.classList.remove('is-modal-open');
  lenisInstance?.start();
}
