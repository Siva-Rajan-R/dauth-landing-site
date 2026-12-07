import { useEffect, useRef } from 'react';

const TILE_PADDING = 12;

const ARTIFACT_KINDS = [
  'google',
  'github',
  'facebook',
  'emailOtp',
  'password',
  'secure',
  'microsoft',
  'passkey',
];

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawArtifactGlyph(ctx, kind, s, strokeColor, accentColor) {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const u = s * 0.28;

  switch (kind) {
    case 'google': {
      // Crisp 4-color Google "G" mark
      const r = u * 0.78;
      ctx.lineWidth = 2.1;

      // Top-right / red arc
      ctx.strokeStyle = '#EA4335';
      ctx.beginPath();
      ctx.arc(0, 0, r, -Math.PI * 0.85, -Math.PI * 0.18);
      ctx.stroke();

      // Left / yellow arc
      ctx.strokeStyle = '#FBBC05';
      ctx.beginPath();
      ctx.arc(0, 0, r, Math.PI * 0.72, Math.PI * 1.15);
      ctx.stroke();

      // Bottom / green arc
      ctx.strokeStyle = '#34A853';
      ctx.beginPath();
      ctx.arc(0, 0, r, Math.PI * 0.15, Math.PI * 0.75);
      ctx.stroke();

      // Right + crossbar / blue
      ctx.strokeStyle = '#4285F4';
      ctx.beginPath();
      ctx.arc(0, 0, r, -0.06, Math.PI * 0.2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(r * 0.96, 0);
      ctx.stroke();
      break;
    }

    case 'github': {
      // Recognizable GitHub Octocat silhouette
      ctx.fillStyle = '#24292F';
      ctx.strokeStyle = '#24292F';
      ctx.lineWidth = 1.2;

      ctx.beginPath();
      ctx.arc(0, u * 0.08, u * 0.74, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.beginPath();
      ctx.moveTo(-u * 0.56, -u * 0.32);
      ctx.lineTo(-u * 0.68, -u * 0.86);
      ctx.lineTo(-u * 0.2, -u * 0.6);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(u * 0.56, -u * 0.32);
      ctx.lineTo(u * 0.68, -u * 0.86);
      ctx.lineTo(u * 0.2, -u * 0.6);
      ctx.closePath();
      ctx.fill();

      // Inner white face mask & eyes
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.ellipse(0, u * 0.14, u * 0.48, u * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#24292F';
      ctx.beginPath();
      ctx.arc(-u * 0.19, u * 0.12, u * 0.1, 0, Math.PI * 2);
      ctx.arc(u * 0.19, u * 0.12, u * 0.1, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'facebook': {
      // Facebook circle + "f"
      ctx.fillStyle = '#1877F2';
      ctx.beginPath();
      ctx.arc(0, 0, u * 0.88, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(u * 0.06, u * 0.65);
      ctx.lineTo(u * 0.06, -u * 0.28);
      ctx.quadraticCurveTo(u * 0.06, -u * 0.52, u * 0.34, -u * 0.52);
      ctx.moveTo(-u * 0.18, -u * 0.06);
      ctx.lineTo(u * 0.28, -u * 0.06);
      ctx.stroke();
      break;
    }

    case 'microsoft': {
      // 4-color Microsoft grid
      const q = u * 0.72;
      const gap = u * 0.16;
      ctx.fillStyle = '#F25022';
      ctx.fillRect(-q - gap / 2, -q - gap / 2, q, q);
      ctx.fillStyle = '#7FBA00';
      ctx.fillRect(gap / 2, -q - gap / 2, q, q);
      ctx.fillStyle = '#00A4EF';
      ctx.fillRect(-q - gap / 2, gap / 2, q, q);
      ctx.fillStyle = '#FFB900';
      ctx.fillRect(gap / 2, gap / 2, q, q);
      break;
    }

    case 'emailOtp': {
      // Email OTP envelope + verification dot
      ctx.strokeStyle = strokeColor;
      ctx.fillStyle = accentColor;
      ctx.lineWidth = 1.35;

      drawRoundedRect(ctx, -u * 0.96, -u * 0.64, u * 1.92, u * 1.28, 2.5);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u * 0.92, -u * 0.54);
      ctx.lineTo(0, u * 0.12);
      ctx.lineTo(u * 0.92, -u * 0.54);
      ctx.stroke();

      // OTP badge dot
      ctx.beginPath();
      ctx.arc(u * 0.76, -u * 0.66, 2.4, 0, Math.PI * 2);
      ctx.fill();
      break;
    }

    case 'password': {
      // Password masked field + lock shackle
      ctx.strokeStyle = strokeColor;
      ctx.fillStyle = accentColor;
      ctx.lineWidth = 1.35;

      drawRoundedRect(ctx, -u * 0.98, -u * 0.42, u * 1.96, u * 0.92, 3);
      ctx.stroke();

      // 4 password dots
      const spacing = u * 0.42;
      for (let i = -1.5; i <= 1.5; i += 1) {
        ctx.beginPath();
        ctx.arc(i * spacing, u * 0.04, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }

    case 'secure': {
      // DAuth Shield + Checkmark
      ctx.strokeStyle = strokeColor;
      ctx.fillStyle = accentColor;
      ctx.lineWidth = 1.4;

      ctx.beginPath();
      ctx.moveTo(0, -u * 0.92);
      ctx.lineTo(u * 0.78, -u * 0.58);
      ctx.lineTo(u * 0.78, u * 0.06);
      ctx.quadraticCurveTo(u * 0.72, u * 0.68, 0, u * 0.95);
      ctx.quadraticCurveTo(-u * 0.72, u * 0.68, -u * 0.78, u * 0.06);
      ctx.lineTo(-u * 0.78, -u * 0.58);
      ctx.closePath();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u * 0.34, u * 0.04);
      ctx.lineTo(-u * 0.08, u * 0.3);
      ctx.lineTo(u * 0.38, -u * 0.22);
      ctx.stroke();
      break;
    }

    case 'passkey':
    default: {
      // Passkey / Keyhole security glyph
      ctx.strokeStyle = strokeColor;
      ctx.fillStyle = accentColor;
      ctx.lineWidth = 1.35;

      ctx.beginPath();
      ctx.arc(-u * 0.38, u * 0.28, u * 0.38, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-u * 0.1, 0);
      ctx.lineTo(u * 0.74, -u * 0.82);
      ctx.moveTo(u * 0.38, -u * 0.46);
      ctx.lineTo(u * 0.66, -u * 0.18);
      ctx.moveTo(u * 0.6, -u * 0.68);
      ctx.lineTo(u * 0.82, -u * 0.46);
      ctx.stroke();
      break;
    }
  }
}

function createTile(kind, size, featured, pixelRatio, palette) {
  const tile = document.createElement('canvas');
  const side = size + TILE_PADDING * 2;
  tile.width = tile.height = Math.ceil(side * pixelRatio);
  const ctx = tile.getContext('2d');
  if (!ctx) return tile;

  const scale = tile.width / side;
  const half = size / 2;
  const radius = size * 0.28;
  ctx.setTransform(scale, 0, 0, scale, tile.width / 2, tile.height / 2);

  const fill = ctx.createLinearGradient(-half, -half, half, half);
  fill.addColorStop(0, featured ? palette.soft : palette.canvas);
  fill.addColorStop(1, featured ? palette.accent : palette.tint);
  ctx.fillStyle = fill;
  ctx.shadowColor = 'rgb(0 116 132 / .24)';
  ctx.shadowBlur = 9 * scale;
  ctx.shadowOffsetY = 3 * scale;
  drawRoundedRect(ctx, -half, -half, size, size, radius);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = featured ? palette.accent : palette.line;
  ctx.lineWidth = 1;
  ctx.stroke();

  const sheen = ctx.createLinearGradient(0, -half, 0, half);
  sheen.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  sheen.addColorStop(0.75, 'rgba(255, 255, 255, 0.12)');
  ctx.strokeStyle = sheen;
  drawRoundedRect(ctx, -half + 2, -half + 2, size - 4, size - 4, radius - 2);
  ctx.stroke();

  drawArtifactGlyph(ctx, kind, size, featured ? palette.ink : palette.secondary, palette.action);
  return tile;
}

export function DAuthAntigravityField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const styles = getComputedStyle(canvas);
    const readColor = (suffix = '') => styles.getPropertyValue(`--color-brand${suffix}`).trim();
    const palette = {
      accent: readColor(), action: readColor('-action'), canvas: readColor('-canvas'),
      soft: readColor('-soft'), tint: readColor('-tint'), line: readColor('-line'),
      ink: readColor('-ink'), secondary: readColor('-secondary'),
    };

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = 0;
    let width = 0;
    let height = 0;
    let pixelRatio = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    let artifacts = [];

    // Pre-render tile gradients, shadows and glyphs once per size and pixel ratio.
    const tiles = new Map();
    const initArtifacts = () => {
      const count = Math.min(27, Math.max(10, Math.floor((width * height) / 48000)));
      artifacts = Array.from({ length: count }, (_, index) => {
        const featured = index % 3 === 0;
        const size = featured ? 42 : 28 + (index % 2) * 6;
        const kind = ARTIFACT_KINDS[index % ARTIFACT_KINDS.length];
        const key = `${kind}:${size}`;
        let tile = tiles.get(key);
        if (!tile) {
          tile = createTile(kind, size, featured, pixelRatio, palette);
          tiles.set(key, tile);
        }

        return {
          x: Math.random() * width,
          y: ((index + Math.random()) / count) * height,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -(0.16 + Math.random() * 0.24),
          size,
          angle: (Math.random() - 0.5) * 0.38,
          spin: (Math.random() - 0.5) * 0.0022,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.008 + Math.random() * 0.008,
          alpha: featured ? 0.77 : 0.51 + Math.random() * 0.13,
          tile,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = parent.clientWidth;
      const nextHeight = parent.clientHeight;
      if (width === nextWidth && height === nextHeight && pixelRatio === dpr) return;

      width = nextWidth;
      height = nextHeight;
      if (pixelRatio !== dpr) tiles.clear();
      pixelRatio = dpr;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initArtifacts();
      drawStatic();
    };

    const renderArtifact = (artifact) => {
      const side = artifact.size + TILE_PADDING * 2;
      const edge = Math.min(1, Math.abs(artifact.x / width - 0.5) * 2);
      ctx.save();
      ctx.translate(artifact.x, artifact.y);
      ctx.rotate(artifact.angle);
      ctx.globalAlpha = artifact.alpha * (0.68 + edge * 0.32);
      ctx.drawImage(artifact.tile, -side / 2, -side / 2, side, side);
      ctx.restore();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const a of artifacts) {
        renderArtifact(a);
      }
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      for (const a of artifacts) {
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          const radius = 150;
          if (distSq > 0 && distSq < radius * radius) {
            const dist = Math.sqrt(distSq);
            const force = ((radius - dist) / radius) * 0.55;
            a.x += (dx / dist) * force;
            a.y += (dy / dist) * force;
          }
        }

        a.swayPhase += a.swaySpeed;
        a.x += a.vx + Math.sin(a.swayPhase) * 0.14;
        a.y += a.vy;
        a.angle += a.spin;

        if (a.y < -a.size) {
          a.y = height + a.size;
          a.x = Math.random() * width;
        }
        if (a.x < -a.size) a.x = width + a.size;
        if (a.x > width + a.size) a.x = -a.size;

        renderArtifact(a);
      }

      animationId = window.requestAnimationFrame(tick);
    };

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      if (inside) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(parent);

    let visibilityObserver;
    if (!prefersReducedMotion) {
      visibilityObserver = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (!animationId) animationId = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(animationId);
          animationId = 0;
          handleMouseLeave();
        }
      });
      visibilityObserver.observe(canvas);
      parent.addEventListener('mousemove', handleMouseMove, { passive: true });
      parent.addEventListener('mouseleave', handleMouseLeave);
    }

    resize();
    return () => {
      window.cancelAnimationFrame(animationId);
      resizeObserver.disconnect();
      visibilityObserver?.disconnect();
      parent.removeEventListener('mousemove', handleMouseMove);
      parent.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
