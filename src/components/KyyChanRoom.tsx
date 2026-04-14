import { useState, useEffect } from 'react';
import { ArrowLeft, Heart, Utensils, Hand, Gamepad2, Sparkles, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface KyyChanRoomProps {
  friendshipLevel: number;
  onFriendshipChange: (level: number) => void;
  onBack: () => void;
}

type InteractionType = 'pet' | 'feed' | 'play' | null;

export function KyyChanRoom({ friendshipLevel, onFriendshipChange, onBack }: KyyChanRoomProps) {
  const [currentExpression, setCurrentExpression] = useState<'default' | 'happy' | 'sleeping'>('default');
  const [, setLastInteraction] = useState<InteractionType>(null);
  const [interactionCount, setInteractionCount] = useState(0);
  const [showHearts, setShowHearts] = useState(false);

  // Load interaction count from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('kyychan_interactions');
    if (saved) {
      setInteractionCount(parseInt(saved, 10));
    }
  }, []);

  const handleInteraction = (type: InteractionType) => {
    setLastInteraction(type);
    setShowHearts(true);
    setTimeout(() => setShowHearts(false), 1000);

    let message = '';
    let xpGain = 0;

    switch (type) {
      case 'pet':
        setCurrentExpression('happy');
        message = 'KyyChan loves being petted! 💕';
        xpGain = 5;
        break;
      case 'feed':
        setCurrentExpression('happy');
        message = 'Yummy! KyyChan is happy! 🍰';
        xpGain = 10;
        break;
      case 'play':
        setCurrentExpression('happy');
        message = 'So much fun playing together! 🎮';
        xpGain = 15;
        break;
    }

    // Update interaction count
    const newCount = interactionCount + 1;
    setInteractionCount(newCount);
    localStorage.setItem('kyychan_interactions', newCount.toString());

    // Check for level up
    const newFriendship = friendshipLevel + Math.floor(xpGain / 10);
    if (newFriendship > friendshipLevel) {
      onFriendshipChange(newFriendship);
      localStorage.setItem('kyychan_friendship', newFriendship.toString());
      toast.success(`🎉 Friendship Level Up! Now Level ${newFriendship}!`, {
        icon: '🌟',
      });
    }

    toast.success(message, { icon: '✨' });

    // Reset expression after delay
    setTimeout(() => {
      setCurrentExpression('default');
    }, 3000);
  };

  const getExpressionImage = () => {
    switch (currentExpression) {
      case 'happy':
        return '/kyychan-happy.png';
      case 'sleeping':
        return '/kyychan-sleeping.png';
      default:
        return '/kyychan-default.png';
    }
  };

  const getNextUnlock = () => {
    const unlocks = [
      { level: 2, reward: 'New Outfit' },
      { level: 3, reward: 'Special Sticker' },
      { level: 5, reward: 'Secret Dialogue' },
      { level: 10, reward: 'Golden KyyChan' },
    ];
    return unlocks.find(u => u.level > friendshipLevel) || null;
  };

  const nextUnlock = getNextUnlock();

  return (
    <div className="flex-1 flex flex-col h-full bg-gradient-to-b from-kawaii-cream to-kawaii-pink/10">
      {/* Header */}
      <div className="p-4 flex items-center gap-4 border-b border-kawaii-pink/20 bg-white/60 backdrop-blur-sm">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-full hover:bg-kawaii-pink/20"
        >
          <ArrowLeft className="w-5 h-5 text-kawaii-purple" />
        </Button>
        <div>
          <h2 className="font-display text-xl text-kawaii-purple">KyyChan's Room</h2>
          <p className="text-sm text-kawaii-purple/60">Take care of your kawaii companion!</p>
        </div>
      </div>

      {/* Main Room Area */}
      <div className="flex-1 relative flex items-center justify-center p-8">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 animate-float">
            <Star className="w-8 h-8 text-kawaii-yellow fill-kawaii-yellow opacity-50" />
          </div>
          <div className="absolute top-20 right-20 animate-float-delayed">
            <Heart className="w-6 h-6 text-kawaii-pink fill-kawaii-pink opacity-50" />
          </div>
          <div className="absolute bottom-32 left-20 animate-float">
            <Sparkles className="w-7 h-7 text-kawaii-blue opacity-50" />
          </div>
        </div>

        {/* KyyChan Character */}
        <div className="relative">
          {/* Hearts animation */}
          {showHearts && (
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 flex gap-1 animate-slide-up">
              {[...Array(5)].map((_, i) => (
                <Heart
                  key={i}
                  className="w-6 h-6 text-kawaii-pink fill-kawaii-pink animate-float"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          )}

          {/* Character */}
          <div 
            className={`relative transition-all duration-500 ${
              currentExpression === 'happy' ? 'scale-110' : 'scale-100'
            }`}
          >
            <img
              src={getExpressionImage()}
              alt="KyyChan"
              className="w-48 h-72 object-contain drop-shadow-2xl animate-float"
            />
            
            {/* Glow effect */}
            <div 
              className="absolute inset-0 rounded-full opacity-50"
              style={{
                background: 'radial-gradient(circle, rgba(255, 158, 181, 0.5) 0%, transparent 70%)',
                filter: 'blur(30px)',
                transform: 'scale(1.5)',
                zIndex: -1,
              }}
            />
          </div>

          {/* Speech bubble */}
          <div className="absolute -top-4 -right-32 bg-white px-4 py-3 rounded-kawaii-lg shadow-kawaii animate-pop-in">
            <p className="text-sm text-kawaii-purple font-medium">
              {currentExpression === 'happy' && 'Thank you! 💕'}
              {currentExpression === 'sleeping' && 'Zzz... 😴'}
              {currentExpression === 'default' && 'Play with me? 🎀'}
            </p>
            <div className="absolute bottom-2 -left-2 w-4 h-4 bg-white rotate-45" />
          </div>
        </div>
      </div>

      {/* Stats Panel */}
      <div className="p-4 bg-white/80 backdrop-blur-md border-t border-kawaii-pink/20">
        <div className="max-w-md mx-auto space-y-4">
          {/* Friendship Level */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-kawaii-pink fill-kawaii-pink" />
              <span className="font-display text-kawaii-purple">Friendship Level</span>
            </div>
            <span className="font-display text-xl text-kawaii-purple">{friendshipLevel}</span>
          </div>

          {/* Progress Bar */}
          <div className="h-4 bg-kawaii-pink/20 rounded-kawaii-full overflow-hidden">
            <div 
              className="h-full gradient-pink rounded-kawaii-full transition-all duration-500"
              style={{ width: `${(interactionCount % 10) * 10}%` }}
            />
          </div>

          {/* Next Unlock */}
          {nextUnlock && (
            <p className="text-sm text-kawaii-purple/60 text-center">
              Next unlock at Level {nextUnlock.level}: {nextUnlock.reward}
            </p>
          )}

          {/* Interaction Buttons */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <Button
              onClick={() => handleInteraction('pet')}
              className="flex flex-col items-center gap-2 h-auto py-4 rounded-kawaii-lg gradient-pink text-white hover:opacity-90 shadow-kawaii transition-all hover:shadow-kawaii-hover hover:scale-105"
            >
              <Hand className="w-6 h-6" />
              <span className="text-sm font-medium">Pet</span>
            </Button>
            <Button
              onClick={() => handleInteraction('feed')}
              className="flex flex-col items-center gap-2 h-auto py-4 rounded-kawaii-lg gradient-blue text-white hover:opacity-90 shadow-blue transition-all hover:shadow-lg hover:scale-105"
            >
              <Utensils className="w-6 h-6" />
              <span className="text-sm font-medium">Feed</span>
            </Button>
            <Button
              onClick={() => handleInteraction('play')}
              className="flex flex-col items-center gap-2 h-auto py-4 rounded-kawaii-lg gradient-yellow text-kawaii-purple hover:opacity-90 shadow-kawaii transition-all hover:shadow-kawaii-hover hover:scale-105"
            >
              <Gamepad2 className="w-6 h-6" />
              <span className="text-sm font-medium">Play</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
