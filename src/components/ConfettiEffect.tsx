import { useEffect, useRef } from 'react';

interface ConfettiPiece {
  x: number;
  y: number;
  rotation: number;
  color: string;
  size: number;
  speedX: number;
  speedY: number;
  rotationSpeed: number;
}

export function ConfettiEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const piecesRef = useRef<ConfettiPiece[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Colors from kawaii palette
    const colors = [
      '#FF9EB5', // Pink
      '#A2D2FF', // Blue
      '#FDFFB6', // Yellow
      '#6C5CE7', // Purple
      '#95D5B2', // Green
      '#FF8C94', // Red
    ];

    // Initialize confetti pieces
    const createPiece = (): ConfettiPiece => ({
      x: Math.random() * canvas.width,
      y: -20,
      rotation: Math.random() * 360,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 10 + 5,
      speedX: (Math.random() - 0.5) * 4,
      speedY: Math.random() * 3 + 2,
      rotationSpeed: (Math.random() - 0.5) * 10,
    });

    // Create initial pieces
    for (let i = 0; i < 100; i++) {
      piecesRef.current.push(createPiece());
    }

    const drawPiece = (piece: ConfettiPiece) => {
      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate((piece.rotation * Math.PI) / 180);
      ctx.fillStyle = piece.color;
      
      // Draw different shapes
      const shapeType = Math.floor(Math.random() * 3);
      switch (shapeType) {
        case 0: // Rectangle
          ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
          break;
        case 1: // Circle
          ctx.beginPath();
          ctx.arc(0, 0, piece.size / 2, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 2: // Heart
          const s = piece.size / 2;
          ctx.beginPath();
          ctx.moveTo(0, -s / 4);
          ctx.bezierCurveTo(-s / 2, -s / 2, -s / 2, s / 4, 0, s / 2);
          ctx.bezierCurveTo(s / 2, s / 4, s / 2, -s / 2, 0, -s / 4);
          ctx.fill();
          break;
      }
      
      ctx.restore();
    };

    let frameCount = 0;
    const maxFrames = 180; // 3 seconds at 60fps

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      frameCount++;

      piecesRef.current.forEach((piece, index) => {
        // Update position
        piece.x += piece.speedX;
        piece.y += piece.speedY;
        piece.rotation += piece.rotationSpeed;

        // Add gravity effect
        piece.speedY += 0.1;

        // Reset piece if it goes off screen
        if (piece.y > canvas.height + 20) {
          piecesRef.current.splice(index, 1);
        }

        drawPiece(piece);
      });

      // Continue animation
      if (frameCount < maxFrames && piecesRef.current.length > 0) {
        animationRef.current = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[100]"
    />
  );
}
