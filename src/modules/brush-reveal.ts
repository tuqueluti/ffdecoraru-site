import { gsap } from 'gsap';
import { prefersReducedMotion } from '../lib/scroll';

interface Point {
  x: number;
  y: number;
}

const SESSION_KEY = 'ffde_brush_intro_seen_v1';

/**
 * Signature Moment: Opens on the official golden FFDECORARU logo over a deep espresso
 * atelier canvas, then animates a physical atelier brush across 6 calligraphic bands,
 * erasing the dark coat with multi-bristle texture + warm orange/gold wet pigment to
 * reveal the live website layout underneath.
 */
export function initBrushReveal(onRevealed?: () => void): { replay: () => void } {
  const stage = document.getElementById('brush-stage');
  const canvas = document.getElementById('brush-canvas') as HTMLCanvasElement | null;
  const logoCard = document.getElementById('brush-logo-card');
  const progressFill = document.getElementById('brush-progress-fill');
  const progressNum = document.getElementById('brush-progress-num');
  const brushActor = document.getElementById('brush-actor');
  const skipBtn = document.getElementById('brush-skip-btn');

  if (!stage || !canvas || !logoCard || !brushActor) {
    onRevealed?.();
    return { replay: () => {} };
  }

  const stageEl = stage;
  const canvasEl = canvas;
  const logoEl = logoCard;
  const brushEl = brushActor;

  const ctx = canvasEl.getContext('2d');
  if (!ctx) {
    stageEl.hidden = true;
    onRevealed?.();
    return { replay: () => {} };
  }
  const ctx2d = ctx;

  let activeTimeline: gsap.core.Timeline | null = null;
  let isRunning = false;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let vw = window.innerWidth;
  let vh = window.innerHeight;

  // Deterministic bristle offsets so the brush leaves authentic fabric/bristle grooves
  const bristles = Array.from({ length: 15 }, (_, i) => {
    const norm = (i / 14) * 2 - 1; // -1 to 1 across brush width
    return {
      offsetRatio: norm,
      radiusScale: 0.42 + (1 - Math.abs(norm) * 0.55) * 0.48,
      jitter: ((i * 7) % 5 - 2) * 0.04,
      isAccent: i === 0 || i === 14 || i === 7,
    };
  });

  function fillAtelierGround(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    canvasEl.width = Math.round(vw * dpr);
    canvasEl.height = Math.round(vh * dpr);
    canvasEl.style.width = `${vw}px`;
    canvasEl.style.height = `${vh}px`;

    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx2d.globalCompositeOperation = 'source-over';

    // Official Espresso Cacau (#261B15) ground from FF Decoraru Brand Manual (p. 10)
    const grad = ctx2d.createRadialGradient(vw * 0.5, vh * 0.45, 20, vw * 0.5, vh * 0.5, Math.max(vw, vh) * 0.8);
    grad.addColorStop(0, '#2E211A');
    grad.addColorStop(1, '#1F1510');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, vw, vh);

    // Subtle Ouro Mel (#C69244) woven textile lines on the Espresso Cacau ground
    ctx2d.strokeStyle = 'rgba(198, 146, 68, 0.045)';
    ctx2d.lineWidth = 1;
    const step = 28;
    ctx2d.beginPath();
    for (let y = 0; y < vh; y += step) {
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(vw, y);
    }
    ctx2d.stroke();
  }

  function buildWaypoints(): Point[] {
    const padX = Math.max(110, vw * 0.12);
    return [
      { x: -padX, y: vh * 0.08 },
      { x: vw * 0.48, y: vh * 0.05 },
      { x: vw + padX, y: vh * 0.13 },
      { x: vw * 0.52, y: vh * 0.25 },
      { x: -padX, y: vh * 0.31 },
      { x: vw * 0.46, y: vh * 0.43 },
      { x: vw + padX, y: vh * 0.50 },
      { x: vw * 0.54, y: vh * 0.62 },
      { x: -padX, y: vh * 0.69 },
      { x: vw * 0.50, y: vh * 0.81 },
      { x: vw + padX, y: vh * 0.88 },
      { x: vw * 0.45, y: vh * 0.96 },
      { x: -padX, y: vh * 0.99 },
      { x: vw + padX, y: vh * 0.97 },
    ];
  }

  function samplePolyline(points: Point[], t: number): { pos: Point; angleRad: number } {
    const clamped = Math.max(0, Math.min(1, t));
    const segCount = points.length - 1;
    const scaled = clamped * segCount;
    const idx = Math.min(Math.floor(scaled), segCount - 1);
    const localT = scaled - idx;

    const p0 = points[Math.max(0, idx - 1)];
    const p1 = points[idx];
    const p2 = points[idx + 1];
    const p3 = points[Math.min(points.length - 1, idx + 2)];

    // Catmull-Rom spline interpolation for fluid organic wrist motion
    const tt = localT * localT;
    const ttt = tt * localT;
    const x =
      0.5 *
      (2 * p1.x +
        (-p0.x + p2.x) * localT +
        (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * tt +
        (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * ttt);
    const y =
      0.5 *
      (2 * p1.y +
        (-p0.y + p2.y) * localT +
        (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * tt +
        (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * ttt);

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    return { pos: { x, y }, angleRad: Math.atan2(dy, dx) };
  }

  function stampBrushDab(x: number, y: number, angleRad: number, brushHalfWidth: number): void {
    const perpX = -Math.sin(angleRad);
    const perpY = Math.cos(angleRad);

    // 1. Erase dark ground with multi-bristle profile to paint the live site into view
    ctx2d.globalCompositeOperation = 'destination-out';
    ctx2d.fillStyle = 'rgba(0, 0, 0, 0.96)';
    ctx2d.beginPath();
    ctx2d.arc(x, y, brushHalfWidth * 0.78, 0, Math.PI * 2);
    ctx2d.fill();

    for (const b of bristles) {
      const bx = x + perpX * brushHalfWidth * (b.offsetRatio + b.jitter);
      const by = y + perpY * brushHalfWidth * (b.offsetRatio + b.jitter);
      const r = brushHalfWidth * 0.34 * b.radiusScale;
      ctx2d.beginPath();
      ctx2d.arc(bx, by, r, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // 2. Official Ouro Mel (#C69244) & Coral Sublimação (#EE6C4D) / Azul Capri (#199FB1) wet watercolor rim
    ctx2d.globalCompositeOperation = 'source-over';
    for (const edgeSign of [-1, 1]) {
      const rx = x + perpX * brushHalfWidth * 0.98 * edgeSign;
      const ry = y + perpY * brushHalfWidth * 0.98 * edgeSign;
      ctx2d.fillStyle = edgeSign > 0 ? 'rgba(198, 146, 68, 0.14)' : 'rgba(238, 108, 77, 0.12)';
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, brushHalfWidth * 0.11, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }

  function finishAndUnmount(immediate = false): void {
    activeTimeline?.kill();
    activeTimeline = null;

    const completeCleanup = () => {
      isRunning = false;
      stageEl.classList.remove('is-active');
      stageEl.hidden = true;
      gsap.set([stageEl, logoEl, brushEl], { clearProps: 'willChange' });
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // Ignore private mode restrictions
      }
      document.documentElement.classList.add('is-site-painted');
      onRevealed?.();
    };

    if (immediate) {
      gsap.to(stageEl, {
        autoAlpha: 0,
        duration: 0.16,
        ease: 'power2.out',
        onComplete: completeCleanup,
      });
      return;
    }

    gsap.to(stageEl, {
      autoAlpha: 0,
      duration: 0.28,
      ease: 'power2.out',
      onComplete: completeCleanup,
    });
  }

  function runChoreography(forceFull = false): void {
    if (isRunning) return;
    isRunning = true;

    stageEl.hidden = false;
    stageEl.classList.add('is-active');
    gsap.set(stageEl, { autoAlpha: 1, willChange: 'opacity' });

    if (prefersReducedMotion()) {
      fillAtelierGround();
      gsap.set(logoEl, { autoAlpha: 1, scale: 1 });
      gsap.set(brushEl, { autoAlpha: 0 });
      if (progressFill) progressFill.style.transform = 'scaleX(1)';
      if (progressNum) progressNum.textContent = '100%';
      window.setTimeout(() => finishAndUnmount(true), 220);
      return;
    }

    const seenBefore = !forceFull && (() => {
      try {
        return sessionStorage.getItem(SESSION_KEY) === '1';
      } catch {
        return false;
      }
    })();

    fillAtelierGround();

    const logoHoldDuration = seenBefore ? 0.34 : 0.68;
    const paintDuration = seenBefore ? 0.92 : 1.48;
    const waypoints = buildWaypoints();
    const brushHalfWidth = Math.max(88, Math.hypot(vw, vh) * 0.115);

    let prevT = 0;
    let smoothAngle = 0;

    gsap.set(logoEl, {
      autoAlpha: 0,
      scale: 0.95,
      y: 10,
      willChange: 'transform, opacity',
    });
    gsap.set(brushEl, {
      autoAlpha: 0,
      x: waypoints[0].x,
      y: waypoints[0].y,
      rotation: 12,
      scale: 0.94,
      willChange: 'transform, opacity',
    });
    if (progressFill) progressFill.style.transform = 'scaleX(0)';
    if (progressNum) progressNum.textContent = '0%';

    const state = { loadProgress: 0, paintProgress: 0 };

    const tl = gsap.timeline({
      onComplete: () => finishAndUnmount(false),
    });
    activeTimeline = tl;

    const colorOverlay = document.getElementById('brush-logo-sublimacao');
    if (colorOverlay) {
      gsap.set(colorOverlay, { autoAlpha: 0 });
    }

    // Beat 1: Official FF DECORARU Ouro Mel Logo presentation & Aquarela Sublimação awakening
    tl.to(logoEl, {
      autoAlpha: 1,
      scale: 1,
      y: 0,
      duration: 0.36,
      ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
    });

    if (colorOverlay) {
      tl.to(
        colorOverlay,
        {
          autoAlpha: 1,
          duration: logoHoldDuration * 0.65,
          ease: 'power2.inOut',
        },
        '<0.18',
      );
    }

    tl.to(
      state,
      {
        loadProgress: 1,
        duration: logoHoldDuration,
        ease: 'power2.out',
        onUpdate: () => {
          if (progressFill) {
            progressFill.style.transform = `scaleX(${state.loadProgress.toFixed(3)})`;
          }
          if (progressNum) {
            progressNum.textContent = `${Math.round(state.loadProgress * 100)}%`;
          }
        },
      },
      '<0.06',
    );

    // Beat 2: Logo yields stage as the physical paintbrush sweeps in & paints the entire layout
    tl.to(
      logoEl,
      {
        autoAlpha: 0,
        scale: 1.04,
        y: -14,
        duration: 0.26,
        ease: 'power2.in',
      },
      '>-0.05',
    );

    tl.to(
      brushEl,
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.14,
        ease: 'power2.out',
      },
      '<0.05',
    );

    tl.to(
      state,
      {
        paintProgress: 1,
        duration: paintDuration,
        ease: 'power1.inOut',
        onUpdate: () => {
          const currT = state.paintProgress;
          // Dense sub-stepping so fast brush sweeps never leave un-erased gaps
          const subSteps = 22;
          let latestPos = waypoints[0];
          let latestAngle = 0;

          for (let s = 1; s <= subSteps; s++) {
            const sampleT = prevT + ((currT - prevT) * s) / subSteps;
            const { pos, angleRad } = samplePolyline(waypoints, sampleT);
            stampBrushDab(pos.x, pos.y, angleRad, brushHalfWidth);
            latestPos = pos;
            latestAngle = angleRad;
          }
          prevT = currT;

          // Orient physical SVG brush handle comfortably along wrist travel direction
          const targetDeg = (latestAngle * 180) / Math.PI * 0.22 - 32;
          smoothAngle += (targetDeg - smoothAngle) * 0.28;

          brushEl.style.transform = `translate3d(${latestPos.x.toFixed(1)}px, ${latestPos.y.toFixed(1)}px, 0) rotate(${smoothAngle.toFixed(1)}deg)`;
        },
      },
      '<',
    );

    tl.to(
      brushEl,
      {
        autoAlpha: 0,
        scale: 0.92,
        duration: 0.18,
        ease: 'power2.in',
      },
      '>-0.14',
    );
  }

  // Allow user to skip anytime with click or Escape
  skipBtn?.addEventListener('click', () => {
    if (isRunning) finishAndUnmount(true);
  });

  window.addEventListener('keydown', (e) => {
    if (isRunning && e.key === 'Escape') {
      finishAndUnmount(true);
    }
  });

  // Start after critical hero images or max 450ms ready gate so LCP never stalls
  const criticalImgs = Array.from(document.querySelectorAll<HTMLImageElement>('img[data-critical]'));
  const imgReady = Promise.all(
    criticalImgs.map((img) =>
      img.complete
        ? Promise.resolve()
        : new Promise<void>((res) => {
            img.addEventListener('load', () => res(), { once: true });
            img.addEventListener('error', () => res(), { once: true });
          }),
    ),
  );
  const maxWait = new Promise<void>((res) => window.setTimeout(res, 420));

  Promise.race([imgReady, maxWait]).then(() => {
    runChoreography(false);
  });

  return {
    replay: () => {
      runChoreography(true);
    },
  };
}
