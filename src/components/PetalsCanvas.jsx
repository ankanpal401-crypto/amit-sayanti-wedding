import React, { useEffect, useRef } from 'react';

export default function PetalsCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const COLORS = [
      'rgba(212, 175, 55, 0.55)',
      'rgba(244, 228, 183, 0.50)',
      'rgba(217, 102, 117, 0.45)',
      'rgba(235, 168, 52, 0.45)'
    ];

    const count = Math.min(28, Math.max(14, Math.floor(width / 55)));
    const particles = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 3.5 + Math.random() * 5.5,
      speedY: 0.45 + Math.random() * 0.85,
      speedX: (Math.random() - 0.5) * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      isSparkle: idx % 3 === 0,
      color: COLORS[idx % COLORS.length]
    }));

    let rafId;
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.28;
        p.angle += p.spin;

        if (p.y > height + 16) {
          p.y = -16;
          p.x = Math.random() * width;
        }
        if (p.x > width + 16) p.x = -16;
        if (p.x < -16) p.x = width + 16;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;

        if (p.isSparkle) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} id="petalsCanvas" aria-hidden="true" />;
}
