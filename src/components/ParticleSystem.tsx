import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  opacity: number;
  type: 'heart' | 'star' | 'sparkle';
  rotation: number;
  rotationSpeed: number;
}

export function ParticleSystem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Initialize particles
    const createParticle = (): Particle => ({
      x: Math.random() * canvas.width,
      y: canvas.height + 20,
      size: Math.random() * 15 + 5,
      speedX: (Math.random() - 0.5) * 1,
      speedY: -(Math.random() * 1.5 + 0.5),
      opacity: Math.random() * 0.5 + 0.3,
      type: ['heart', 'star', 'sparkle'][Math.floor(Math.random() * 3)] as Particle['type'],
      rotation: Math.random() * Math.PI * 2,
      rotationSpeed: (Math.random() - 0.5) * 0.02,
    });

    // Create initial particles
    for (let i = 0; i < 15; i++) {
      particlesRef.current.push(createParticle());
    }

    const drawHeart = (x: number, y: number, size: number, opacity: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.beginPath();
      ctx.moveTo(0, -size / 4);
      ctx.bezierCurveTo(-size / 2, -size / 2, -size / 2, size / 4, 0, size / 2);
      ctx.bezierCurveTo(size / 2, size / 4, size / 2, -size / 2, 0, -size / 4);
      ctx.fillStyle = `rgba(255, 158, 181, ${opacity})`;
      ctx.fill();
      ctx.restore();
    };

    const drawStar = (x: number, y: number, size: number, opacity: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        ctx.lineTo(
          Math.cos((i * 4 * Math.PI) / 5) * size,
          Math.sin((i * 4 * Math.PI) / 5) * size
        );
      }
      ctx.closePath();
      ctx.fillStyle = `rgba(253, 255, 182, ${opacity})`;
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (x: number, y: number, size: number, opacity: number, rotation: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.beginPath();
      ctx.moveTo(0, -size);
      ctx.lineTo(size * 0.2, -size * 0.2);
      ctx.lineTo(size, 0);
      ctx.lineTo(size * 0.2, size * 0.2);
      ctx.lineTo(0, size);
      ctx.lineTo(-size * 0.2, size * 0.2);
      ctx.lineTo(-size, 0);
      ctx.lineTo(-size * 0.2, -size * 0.2);
      ctx.closePath();
      ctx.fillStyle = `rgba(162, 210, 255, ${opacity})`;
      ctx.fill();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle, index) => {
        // Update position
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        particle.rotation += particle.rotationSpeed;

        // Reset particle if it goes off screen
        if (particle.y < -50) {
          particlesRef.current[index] = createParticle();
        }

        // Draw particle
        switch (particle.type) {
          case 'heart':
            drawHeart(particle.x, particle.y, particle.size, particle.opacity);
            break;
          case 'star':
            drawStar(particle.x, particle.y, particle.size, particle.opacity, particle.rotation);
            break;
          case 'sparkle':
            drawSparkle(particle.x, particle.y, particle.size, particle.opacity, particle.rotation);
            break;
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      style={{ pointerEvents: 'none' }}
    />
  );
}
