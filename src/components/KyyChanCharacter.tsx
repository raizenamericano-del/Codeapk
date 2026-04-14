import { useState, useEffect, useRef } from 'react';

interface KyyChanCharacterProps {
  expression?: 'default' | 'happy' | 'thinking' | 'sad';
  className?: string;
}

export function KyyChanCharacter({ expression = 'default', className = '' }: KyyChanCharacterProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [eyePosition, setEyePosition] = useState({ x: 0, y: 0 });
  const [isBlinking, setIsBlinking] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Eye tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const maxOffset = 8;
      const offsetX = ((e.clientX - centerX) / window.innerWidth) * maxOffset;
      const offsetY = ((e.clientY - centerY) / window.innerHeight) * maxOffset;
      
      setEyePosition({ x: offsetX, y: offsetY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Blinking animation
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 150);
    }, Math.random() * 3000 + 2000);

    return () => clearInterval(blinkInterval);
  }, []);

  const getImageSrc = () => {
    switch (expression) {
      case 'happy':
        return '/kyychan-happy.png';
      case 'thinking':
        return '/kyychan-thinking.png';
      case 'sad':
        return '/kyychan-sad.png';
      default:
        return '/kyychan-default.png';
    }
  };

  const handleClick = () => {
    // Random reaction animation
    const reactions = ['bounce', 'wiggle', 'spin'];
    const reaction = reactions[Math.floor(Math.random() * reactions.length)];
    
    if (containerRef.current) {
      containerRef.current.classList.add(`animate-${reaction}`);
      setTimeout(() => {
        containerRef.current?.classList.remove(`animate-${reaction}`);
      }, 500);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative cursor-pointer transition-all duration-300 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
    >
      {/* Glow effect */}
      <div 
        className={`absolute inset-0 rounded-full transition-opacity duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-50'
        }`}
        style={{
          background: 'radial-gradient(circle, rgba(255, 158, 181, 0.4) 0%, transparent 70%)',
          filter: 'blur(20px)',
          transform: 'scale(1.2)',
        }}
      />
      
      {/* Character image */}
      <div 
        className={`relative transition-transform duration-300 ${
          isHovered ? 'scale-110' : 'scale-100'
        }`}
        style={{
          animation: 'float 3s ease-in-out infinite',
        }}
      >
        <img
          src={getImageSrc()}
          alt="KyyChan"
          className="w-32 h-48 object-contain drop-shadow-lg"
          style={{
            filter: isBlinking ? 'brightness(0.9)' : 'none',
          }}
        />
        
        {/* Eye tracking overlay (subtle highlight effect) */}
        <div
          className="absolute top-8 left-1/2 w-4 h-4 rounded-full bg-white/30 pointer-events-none transition-transform duration-100"
          style={{
            transform: `translate(calc(-50% + ${eyePosition.x}px), ${eyePosition.y}px)`,
          }}
        />
      </div>
      
      {/* Speech bubble on hover */}
      {isHovered && (
        <div 
          className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-kawaii-lg shadow-kawaii whitespace-nowrap animate-pop-in"
        >
          <p className="text-sm text-kawaii-purple font-medium">
            {expression === 'happy' && 'Yay! ✨'}
            {expression === 'thinking' && 'Hmm... 🤔'}
            {expression === 'sad' && 'Aww... 🥺'}
            {expression === 'default' && 'Haiii! 💕'}
          </p>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45" />
        </div>
      )}
      
      {/* Sparkle effects */}
      <div className="absolute -top-2 -right-2 animate-sparkle">
        <span className="text-kawaii-yellow text-lg">✨</span>
      </div>
      <div className="absolute -bottom-2 -left-2 animate-sparkle" style={{ animationDelay: '0.5s' }}>
        <span className="text-kawaii-pink text-lg">💕</span>
      </div>
    </div>
  );
}
