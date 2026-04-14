import { useEffect, useRef, useState } from 'react';
import { CheckCheck, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatMessageProps {
  message: Message;
  isLast?: boolean;
}

export function ChatMessage({ message, isLast = false }: ChatMessageProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const messageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger animation on mount
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      toast.success('Copied to clipboard! 📋');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy 😢');
    }
  };

  const isUser = message.role === 'user';
  const formattedTime = new Date(message.timestamp).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Convert newlines to JSX
  const formatContent = (content: string) => {
    return content.split('\n').map((line, index) => (
      <span key={index}>
        {line}
        {index < content.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  return (
    <div
      ref={messageRef}
      className={`flex items-start gap-3 transition-all duration-500 ${
        isUser ? 'flex-row-reverse' : ''
      } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
    >
      {/* Avatar */}
      <div className={`flex-shrink-0 ${isLast ? 'animate-pop-in' : ''}`}>
        {isUser ? (
          <div className="w-10 h-10 rounded-full gradient-purple flex items-center justify-center text-white font-display font-bold shadow-purple">
            You
          </div>
        ) : (
          <img
            src="/kyychan-avatar.png"
            alt="KyyChan"
            className="w-10 h-10 rounded-full shadow-kawaii animate-bounce-kawaii"
          />
        )}
      </div>

      {/* Message Bubble */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[80%]`}>
        <div
          className={`relative group px-5 py-3 rounded-kawaii-lg shadow-lg transition-all duration-300 hover:shadow-xl ${
            isUser
              ? 'gradient-user text-white rounded-tr-sm'
              : 'gradient-ai text-white rounded-tl-sm'
          }`}
        >
          {/* Message content */}
          <p className="text-sm leading-relaxed whitespace-pre-wrap">
            {formatContent(message.content)}
          </p>

          {/* Copy button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleCopy}
            className={`absolute -top-2 ${isUser ? '-left-2' : '-right-2'} w-6 h-6 rounded-full bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity shadow-md`}
          >
            {copied ? (
              <CheckCheck className="w-3 h-3 text-green-500" />
            ) : (
              <Copy className="w-3 h-3 text-kawaii-purple" />
            )}
          </Button>

          {/* Decorative tail */}
          <div
            className={`absolute top-0 w-4 h-4 ${
              isUser
                ? '-right-2 gradient-user rounded-br-lg'
                : '-left-2 gradient-ai rounded-bl-lg'
            }`}
            style={{
              clipPath: isUser
                ? 'polygon(0 0, 0% 100%, 100% 0)'
                : 'polygon(100% 0, 0 0, 100% 100%)',
            }}
          />
        </div>

        {/* Timestamp */}
        <span className="text-xs text-kawaii-purple/40 mt-1 px-1">
          {formattedTime}
        </span>
      </div>
    </div>
  );
}
