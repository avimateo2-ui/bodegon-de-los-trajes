import React, { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function ParticleCanvas() {
  const canvasRef = useRef(null);
  const { activeSeason } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      canvas.height = canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles based on type
    const particleCount = 45;
    const particles = [];

    const type = activeSeason.particleType || 'sparkles';

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 6 + 2,
        speedX: (Math.random() - 0.5) * 0.8,
        speedY: type === 'bubbles' ? -(Math.random() * 0.8 + 0.3) : Math.random() * 0.8 + 0.2,
        opacity: Math.random() * 0.7 + 0.3,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.04,
        color: type === 'rose_petals' 
          ? `hsla(${340 + Math.random() * 20}, 90%, 65%, ${Math.random() * 0.6 + 0.3})`
          : type === 'marigold_petals'
          ? `hsla(${40 + Math.random() * 15}, 100%, 55%, ${Math.random() * 0.7 + 0.3})`
          : type === 'bats'
          ? `rgba(168, 85, 247, ${Math.random() * 0.5 + 0.3})`
          : type === 'confetti'
          ? `hsl(${Math.random() * 360}, 90%, 65%)`
          : type === 'bubbles'
          ? `rgba(56, 189, 248, ${Math.random() * 0.4 + 0.2})`
          : `rgba(255, 255, 255, ${Math.random() * 0.6 + 0.2})`
      });
    }

    const drawParticle = (p) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      ctx.strokeStyle = p.color;

      if (type === 'snow') {
        // Draw Snowflake
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'bats') {
        // Draw Spooky Bat shape
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-p.size, -p.size, -p.size * 1.5, 0);
        ctx.quadraticCurveTo(-p.size * 0.5, p.size * 0.5, 0, 0);
        ctx.quadraticCurveTo(p.size * 0.5, p.size * 0.5, p.size * 1.5, 0);
        ctx.quadraticCurveTo(p.size, -p.size, 0, 0);
        ctx.fill();
      } else if (type === 'rose_petals' || type === 'marigold_petals' || type === 'leaves') {
        // Draw Leaf / Petal shape
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 'bubbles') {
        // Draw Bubble
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-p.size * 0.3, -p.size * 0.3, p.size * 0.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fill();
      } else if (type === 'confetti') {
        // Draw Confetti Ribbon
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        // Sparkle / Star / Sunbeam
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        // Wrap around boundaries
        if (p.y > canvas.height + 20) {
          p.y = -20;
          p.x = Math.random() * canvas.width;
        } else if (p.y < -20) {
          p.y = canvas.height + 20;
          p.x = Math.random() * canvas.width;
        }

        if (p.x > canvas.width + 20) p.x = -20;
        if (p.x < -20) p.x = canvas.width + 20;

        drawParticle(p);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeSeason]);

  return (
    <canvas 
      ref={canvasRef} 
      className="particle-canvas"
      aria-hidden="true"
    />
  );
}
