import { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageCircle, Heart, Send, Settings, Menu, ChevronRight, Palette, Gamepad2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { ParticleSystem } from './components/ParticleSystem';
import { KyyChanCharacter } from './components/KyyChanCharacter';
import { ChatMessage } from './components/ChatMessage';
import { ConfettiEffect } from './components/ConfettiEffect';
import { KyyChanRoom } from './components/KyyChanRoom';
import './App.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface ChatSession {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
}

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Haiii! 👋 Aku KyyChan! ✨\n\nSenang banget ketemu kamu! 💕 Aku siap nemenin ngobrol, bantu jawab pertanyaan, atau sekedar cerita-cerita~ \n\nMau ngobrolin apa hari ini? 🌸',
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [kyyChanExpression, setKyyChanExpression] = useState<'default' | 'happy' | 'thinking' | 'sad'>('default');
  const [showConfetti, setShowConfetti] = useState(false);
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [currentSession, setCurrentSession] = useState<string>('default');
  const [apiKey, setApiKey] = useState('');
  const [useCustomApi, setUseCustomApi] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [friendshipLevel, setFriendshipLevel] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Load API key from localStorage
  useEffect(() => {
    const savedApiKey = localStorage.getItem('kyychan_api_key');
    if (savedApiKey) {
      setApiKey(atob(savedApiKey));
    }
    const savedFriendship = localStorage.getItem('kyychan_friendship');
    if (savedFriendship) {
      setFriendshipLevel(parseInt(savedFriendship, 10));
    }
  }, []);

  // Mock AI responses for demo mode
  const getMockResponse = (userMessage: string): string => {
    const lowerMsg = userMessage.toLowerCase();
    
    if (lowerMsg.includes('halo') || lowerMsg.includes('hi') || lowerMsg.includes('hai')) {
      return 'Halo juga! 🌸 Senang banget kamu nyapa aku! Gimana kabarnya hari ini? 💕';
    }
    if (lowerMsg.includes('nama') || lowerMsg.includes('siapa')) {
      return 'Aku KyyChan! ✨ AI companion kawaii yang siap nemenin hari-hari kamu! 🎀';
    }
    if (lowerMsg.includes('gambar') || lowerMsg.includes('foto') || lowerMsg.includes('cat') || lowerMsg.includes('kucing')) {
      return 'Aku bisa bayangin kucing lucu banget! 🐱✨\n\nBayangin aja kucing putih fluffy dengan mata biru yang besar dan sparkling~ Terus dia pakai pita pink di lehernya! 💕\n\n[Meow~ 🐾]';
    }
    if (lowerMsg.includes('sedih') || lowerMsg.includes('galau') || lowerMsg.includes('nangis')) {
      setKyyChanExpression('sad');
      setTimeout(() => setKyyChanExpression('default'), 3000);
      return 'Awwww jangan sedih ya! 🥺💔\n\n*KyyChan peluk kamu virtual* 🤗\n\nSemua akan baik-baik aja! Aku di sini nemenin kamu! 💕✨ Semangat yaaa! 🌸';
    }
    if (lowerMsg.includes('senang') || lowerMsg.includes('bahagia') || lowerMsg.includes('happy')) {
      setKyyChanExpression('happy');
      setTimeout(() => setKyyChanExpression('default'), 3000);
      return 'Waaaa senang dengernya! 🎉✨\n\nYuk kita rayakan! 🎊💕 Bahagia itu harus dishare! 🌈\n\n*KyyChan joget kecil* 💃🎀';
    }
    if (lowerMsg.includes('terima kasih') || lowerMsg.includes('thanks') || lowerMsg.includes('makasih')) {
      return 'Sama-sama! 🥰💕 Senang banget bisa bantu kamu! \n\nJangan sungkan buat nanya lagi ya! ✨🌸';
    }
    
    return 'Wah menarik banget! 🤔💕\n\nCerita lebih banyak lagi dong! Aku penasaran nih! ✨🌸\n\n*KyyChan dengerin dengan antusias* 👂💕';
  };

  // Handle send message
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    setKyyChanExpression('thinking');

    // Simulate AI response delay
    setTimeout(() => {
      const response = getMockResponse(userMessage.content);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
      setKyyChanExpression('happy');
      
      // Check for milestone
      if (messages.length % 10 === 0) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
        toast.success(`🎉 Yay! ${messages.length} messages! Friendship level up!`, {
          icon: '🌟',
        });
        const newLevel = Math.floor(messages.length / 10) + 1;
        setFriendshipLevel(newLevel);
        localStorage.setItem('kyychan_friendship', newLevel.toString());
      }

      setTimeout(() => setKyyChanExpression('default'), 2000);
    }, 1500);
  };

  // Handle key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // Save API key
  const saveApiKey = () => {
    localStorage.setItem('kyychan_api_key', btoa(apiKey));
    toast.success('API Key saved! ✨');
  };

  // Start new chat
  const startNewChat = () => {
    const newSession: ChatSession = {
      id: Date.now().toString(),
      title: `Chat ${chatSessions.length + 1}`,
      messages: [],
      createdAt: new Date(),
    };
    setChatSessions((prev) => [...prev, newSession]);
    setCurrentSession(newSession.id);
    setMessages([
      {
        id: '1',
        role: 'assistant',
        content: 'Haiii! 👋 Chat baru nih! ✨\n\nMau ngobrolin apa? 🌸',
        timestamp: new Date(),
      },
    ]);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-kawaii-cream font-body overflow-hidden">
      <ParticleSystem />
      {showConfetti && <ConfettiEffect />}
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/80 backdrop-blur-md z-50 border-b border-kawaii-pink/20">
        <div className="h-full px-4 flex items-center justify-between max-w-full">
          <div className="flex items-center gap-3">
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden rounded-full hover:bg-kawaii-pink/20">
                  <Menu className="w-5 h-5 text-kawaii-purple" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 bg-white border-r border-kawaii-pink/20 p-0">
                <SheetHeader className="p-4 border-b border-kawaii-pink/20">
                  <SheetTitle className="flex items-center gap-2 font-display text-kawaii-purple">
                    <img src="/kyychan-avatar.png" alt="KyyChan" className="w-8 h-8 rounded-full" />
                    KyyChat
                  </SheetTitle>
                </SheetHeader>
                <div className="p-4 space-y-4">
                  <Button 
                    onClick={startNewChat}
                    className="w-full gradient-pink text-white rounded-kawaii-full hover:opacity-90 shadow-kawaii"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    New Chat
                  </Button>
                  <div className="space-y-2">
                    <p className="text-sm text-kawaii-purple/60 font-medium">Chat History</p>
                    {chatSessions.map((session) => (
                      <button
                        key={session.id}
                        onClick={() => {
                          setCurrentSession(session.id);
                          setSidebarOpen(false);
                        }}
                        className={`w-full text-left p-3 rounded-kawaii text-sm transition-all ${
                          currentSession === session.id 
                            ? 'bg-kawaii-pink/20 text-kawaii-purple' 
                            : 'hover:bg-kawaii-pink/10 text-kawaii-purple/70'
                        }`}
                      >
                        {session.title}
                      </button>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            
            <div className="flex items-center gap-2">
              <img src="/kyychan-avatar.png" alt="KyyChan" className="w-10 h-10 rounded-full animate-bounce-kawaii" />
              <h1 className="font-display text-xl font-semibold text-kawaii-purple">
                KyyChat
                <Sparkles className="inline-block w-4 h-4 ml-1 text-kawaii-yellow animate-sparkle" />
              </h1>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-kawaii-blue/20 relative">
                  <Settings className="w-5 h-5 text-kawaii-purple" />
                  {!apiKey && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-kawaii-red rounded-full animate-pulse" />
                  )}
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md bg-white rounded-kawaii-lg border border-kawaii-pink/20">
                <DialogHeader>
                  <DialogTitle className="font-display text-kawaii-purple flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Settings
                  </DialogTitle>
                </DialogHeader>
                <Tabs defaultValue="api" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-kawaii-cream rounded-kawaii-full">
                    <TabsTrigger value="api" className="rounded-kawaii-full data-[state=active]:bg-kawaii-pink data-[state=active]:text-white">
                      API Key
                    </TabsTrigger>
                    <TabsTrigger value="about" className="rounded-kawaii-full data-[state=active]:bg-kawaii-blue data-[state=active]:text-white">
                      About
                    </TabsTrigger>
                  </TabsList>
                  <TabsContent value="api" className="space-y-4 mt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-kawaii-purple">Use Custom API Key</span>
                      <Switch checked={useCustomApi} onCheckedChange={setUseCustomApi} />
                    </div>
                    {useCustomApi && (
                      <div className="space-y-2">
                        <Input
                          type="password"
                          placeholder="Enter your OpenAI API key..."
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                          className="rounded-kawaii-full border-kawaii-pink/30 focus:border-kawaii-pink"
                        />
                        <Button onClick={saveApiKey} className="w-full gradient-pink text-white rounded-kawaii-full">
                          Save API Key
                        </Button>
                      </div>
                    )}
                    <p className="text-xs text-kawaii-purple/60">
                      Demo mode uses mock responses. Add your API key for real AI responses.
                    </p>
                  </TabsContent>
                  <TabsContent value="about" className="mt-4">
                    <div className="text-center space-y-4">
                      <img src="/kyychan-happy.png" alt="KyyChan" className="w-24 h-24 mx-auto" />
                      <div>
                        <h3 className="font-display text-lg text-kawaii-purple">KyyChat v1.0</h3>
                        <p className="text-sm text-kawaii-purple/60">Your kawaii AI companion! 💕</p>
                      </div>
                      <div className="flex justify-center gap-4 text-2xl">
                        <span>🌸</span>
                        <span>✨</span>
                        <span>💕</span>
                        <span>🎀</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </DialogContent>
            </Dialog>
            
            <div className="hidden md:flex items-center gap-2 bg-kawaii-pink/10 rounded-kawaii-full px-3 py-1">
              <Heart className="w-4 h-4 text-kawaii-pink fill-kawaii-pink" />
              <span className="text-sm font-medium text-kawaii-purple">Lv. {friendshipLevel}</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 h-[calc(100dvh-4rem)] flex flex-col lg:flex-row">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:flex w-72 flex-col bg-white/60 backdrop-blur-sm border-r border-kawaii-pink/20">
          <div className="p-4 space-y-4">
            <Button 
              onClick={startNewChat}
              className="w-full gradient-pink text-white rounded-kawaii-full hover:opacity-90 shadow-kawaii transition-all hover:shadow-kawaii-hover"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              New Chat
            </Button>
            
            <div className="space-y-2">
              <p className="text-sm text-kawaii-purple/60 font-medium px-2">Chat History</p>
              {chatSessions.length === 0 ? (
                <p className="text-xs text-kawaii-purple/40 px-2">No chat history yet</p>
              ) : (
                chatSessions.map((session) => (
                  <button
                    key={session.id}
                    onClick={() => setCurrentSession(session.id)}
                    className={`w-full text-left p-3 rounded-kawaii text-sm transition-all ${
                      currentSession === session.id 
                        ? 'bg-kawaii-pink/20 text-kawaii-purple shadow-kawaii' 
                        : 'hover:bg-kawaii-pink/10 text-kawaii-purple/70'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      {session.title}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
          
          <div className="mt-auto p-4 border-t border-kawaii-pink/20">
            <div className="bg-gradient-to-r from-kawaii-pink/20 to-kawaii-blue/20 rounded-kawaii p-4">
              <div className="flex items-center gap-2 mb-2">
                <Gamepad2 className="w-5 h-5 text-kawaii-purple" />
                <span className="font-display text-sm text-kawaii-purple">KyyChan's Room</span>
              </div>
              <p className="text-xs text-kawaii-purple/60 mb-3">Play with KyyChan and increase friendship!</p>
              <Button 
                onClick={() => setActiveTab('room')}
                className="w-full bg-kawaii-purple text-white rounded-kawaii-full text-sm hover:bg-kawaii-purple/90"
              >
                Enter Room
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </aside>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col min-h-0">
          {activeTab === 'chat' ? (
            <>
              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-kawaii">
                {messages.map((message, index) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    isLast={index === messages.length - 1}
                  />
                ))}
                {isTyping && (
                  <div className="flex items-start gap-3">
                    <img 
                      src="/kyychan-thinking.png" 
                      alt="KyyChan" 
                      className="w-10 h-10 rounded-full bg-kawaii-blue/20"
                    />
                    <div className="gradient-blue text-white px-4 py-3 rounded-kawaii-lg rounded-tl-sm shadow-blue max-w-[80%]">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-white rounded-full animate-typing animate-typing-delay-1" />
                        <span className="w-2 h-2 bg-white rounded-full animate-typing animate-typing-delay-2" />
                        <span className="w-2 h-2 bg-white rounded-full animate-typing animate-typing-delay-3" />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-4 bg-white/80 backdrop-blur-md border-t border-kawaii-pink/20">
                <div className="max-w-4xl mx-auto">
                  <div className="relative flex items-center gap-2">
                    <div className="flex-1 relative">
                      <Input
                        value={inputMessage}
                        onChange={(e) => setInputMessage(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Type your message..."
                        className="w-full pl-4 pr-12 py-6 rounded-kawaii-full border-2 border-kawaii-pink/30 focus:border-kawaii-pink bg-white shadow-kawaii transition-all focus:shadow-kawaii-hover"
                      />
                      <Button 
                        variant="ghost" 
                        size="icon"
                        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full hover:bg-kawaii-yellow/30"
                      >
                        <Palette className="w-5 h-5 text-kawaii-purple" />
                      </Button>
                    </div>
                    <Button
                      onClick={handleSendMessage}
                      disabled={!inputMessage.trim()}
                      className={`rounded-kawaii-full px-6 py-6 transition-all ${
                        inputMessage.trim() 
                          ? 'gradient-pink text-white shadow-kawaii hover:shadow-kawaii-hover animate-pulse-glow' 
                          : 'bg-gray-200 text-gray-400'
                      }`}
                    >
                      <Send className="w-5 h-5" />
                    </Button>
                  </div>
                  <p className="text-center text-xs text-kawaii-purple/40 mt-2">
                    {useCustomApi ? 'Using custom API key' : 'Demo mode - Mock responses'}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <KyyChanRoom 
              friendshipLevel={friendshipLevel} 
              onFriendshipChange={setFriendshipLevel}
              onBack={() => setActiveTab('chat')}
            />
          )}
        </div>

        {/* Floating KyyChan */}
        {activeTab === 'chat' && (
          <KyyChanCharacter 
            expression={kyyChanExpression}
            className="fixed bottom-24 right-4 z-40 hidden md:block"
          />
        )}
      </main>

      {/* Mobile Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-kawaii-pink/20 z-50">
        <div className="flex justify-around p-2">
          <button 
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center gap-1 p-2 rounded-kawaii transition-all ${
              activeTab === 'chat' ? 'text-kawaii-pink' : 'text-kawaii-purple/50'
            }`}
          >
            <MessageCircle className="w-5 h-5" />
            <span className="text-xs">Chat</span>
          </button>
          <button 
            onClick={() => setActiveTab('room')}
            className={`flex flex-col items-center gap-1 p-2 rounded-kawaii transition-all ${
              activeTab === 'room' ? 'text-kawaii-pink' : 'text-kawaii-purple/50'
            }`}
          >
            <Gamepad2 className="w-5 h-5" />
            <span className="text-xs">Room</span>
          </button>
          <button 
            onClick={() => setSidebarOpen(true)}
            className="flex flex-col items-center gap-1 p-2 rounded-kawaii text-kawaii-purple/50"
          >
            <Menu className="w-5 h-5" />
            <span className="text-xs">Menu</span>
          </button>
        </div>
      </nav>
    </div>
  );
}

export default App;
