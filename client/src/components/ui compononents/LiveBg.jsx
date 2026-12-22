
import React, { useRef, useEffect } from 'react';

export function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let stars = [];
    let frameId;
    let lastFrameTime = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Fewer particles on mobile
    const STAR_COUNT = isMobile ? 65 : 150;

    // Limit animation workload
    const FRAME_INTERVAL = isMobile ? 1000 / 30 : 1000 / 45;

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      // Prevent excessive rendering resolution on high-DPI phones
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      stars = Array.from({ length: STAR_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.3 + 0.3,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.15 + 0.04,
      }));

      draw(0);
    };

    const draw = (time) => {
      ctx.fillStyle = '#0f0814';
      ctx.fillRect(0, 0, width, height);

      stars.forEach((star) => {
        if (!prefersReducedMotion) {
          star.y -= star.speed;

          if (star.y < 0) {
            star.y = height;
            star.x = Math.random() * width;
          }
        }

        const opacity = prefersReducedMotion
          ? 0.65
          : 0.25 + Math.abs(Math.sin(time * 0.001 + star.phase)) * 0.55;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${opacity})`;
        ctx.fill();
      });
    };

    const animate = (time) => {
      if (document.hidden) return;

      if (time - lastFrameTime >= FRAME_INTERVAL) {
        draw(time);
        lastFrameTime = time;
      }

      frameId = requestAnimationFrame(animate);
    };

    const startAnimation = () => {
      cancelAnimationFrame(frameId);

      if (!document.hidden && !prefersReducedMotion) {
        lastFrameTime = 0;
        frameId = requestAnimationFrame(animate);
      } else {
        draw(0);
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(frameId);
      } else {
        startAnimation();
      }
    };

    resizeCanvas();

    if (!prefersReducedMotion) {
      startAnimation();
    }

    window.addEventListener('resize', resizeCanvas);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resizeCanvas);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
