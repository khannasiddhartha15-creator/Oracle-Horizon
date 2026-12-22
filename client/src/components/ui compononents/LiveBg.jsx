
import React, { useRef, useEffect } from 'react';

export function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let stars = [];
    let frame = null;
    let lastFrame = 0;
    let isVisible = !document.hidden;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    );

    const isMobile = () => window.innerWidth <= 768;

    const createStars = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = width;
      canvas.height = height;

      const count = isMobile() ? 65 : 120;

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 1.3 + 0.2,
        opacity: Math.random() * 0.7 + 0.2,
        speed: Math.random() * 0.15 + 0.03,
        phase: Math.random() * Math.PI * 2,
      }));

      drawStatic();
    };

    const drawBackground = () => {
      ctx.fillStyle = '#0f0814';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const drawStatic = () => {
      drawBackground();

      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${star.opacity})`;
        ctx.fill();
      });
    };

    const draw = (timestamp) => {
      if (!isVisible) return;

      const fps = isMobile() ? 30 : 45;
      const interval = 1000 / fps;

      if (timestamp - lastFrame < interval) {
        frame = requestAnimationFrame(draw);
        return;
      }

      lastFrame = timestamp;

      drawBackground();

      stars.forEach((star) => {
        star.y -= star.speed;

        if (star.y < 0) {
          star.y = canvas.height;
          star.x = Math.random() * canvas.width;
        }

        const twinkle =
          0.35 + Math.abs(Math.sin(timestamp * 0.001 + star.phase)) * 0.65;

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(212, 175, 55, ${star.opacity * twinkle})`;
        ctx.fill();
      });

      frame = requestAnimationFrame(draw);
    };

    const startAnimation = () => {
      if (!isVisible || prefersReducedMotion.matches) {
        drawStatic();
        return;
      }

      if (frame !== null) return;

      lastFrame = 0;
      frame = requestAnimationFrame(draw);
    };

    const stopAnimation = () => {
      if (frame !== null) {
        cancelAnimationFrame(frame);
        frame = null;
      }
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;

      if (isVisible) {
        startAnimation();
      } else {
        stopAnimation();
      }
    };

    const handleMotionPreference = () => {
      stopAnimation();

      if (prefersReducedMotion.matches) {
        drawStatic();
      } else {
        startAnimation();
      }
    };

    let resizeTimeout;

    const handleResize = () => {
      clearTimeout(resizeTimeout);

      resizeTimeout = setTimeout(() => {
        createStars();
        stopAnimation();
        startAnimation();
      }, 150);
    };

    createStars();
    startAnimation();

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('resize', handleResize);
    prefersReducedMotion.addEventListener('change', handleMotionPreference);

    return () => {
      stopAnimation();
      clearTimeout(resizeTimeout);

      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('resize', handleResize);
      prefersReducedMotion.removeEventListener(
        'change',
        handleMotionPreference
      );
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
