import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User, MOCK_USERS, STREAMING_APPS, MUSIC_APPS, GAMES } from "../constants";
import { Tv, Music, MessageSquare, Search, Gamepad2, ArrowLeft, Send, Mic, User as UserIcon, Eye } from "lucide-react";
import { getAuraResponse } from "../services/geminiService";

interface Props {
  side: 'left' | 'right';
  isNightMode: boolean;
}

type AppType = 'streaming' | 'music' | 'aura' | 'scanner' | 'games' | null;

export default function PassengerScreen({ side, isNightMode }: Props) {
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [activeApp, setActiveApp] = useState<AppType>(null);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', parts: { text: string }[] }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: 'user' as const, parts: [{ text: input }] };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);
    
    const response = await getAuraResponse(input, messages);
    setMessages(prev => [...prev, { role: 'model' as const, parts: [{ text: response || "" }] }]);
    setIsTyping(false);
  };

  if (!selectedUser) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-8 bg-black/40">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold mb-12 hologram-text"
        >
          Selecciona tu Perfil
        </motion.h2>
        <div className="grid grid-cols-2 gap-8">
          {MOCK_USERS.map((user) => (
            <motion.button
              key={user.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedUser(user)}
              className="hologram-border p-4 rounded-2xl flex flex-col items-center gap-4 bg-white/5"
            >
              <img src={user.image} alt={user.name} className="w-32 h-32 rounded-full border-2 border-hologram-cyan object-cover" referrerPolicy="no-referrer" />
              <span className="text-xl font-semibold">{user.name}</span>
            </motion.button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col p-8 bg-black/40 relative overflow-hidden">
      {/* Background Street Simulation */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="w-full h-full bg-[linear-gradient(90deg,transparent_0%,rgba(0,242,255,0.05)_50%,transparent_100%)] animate-pulse" />
      </div>

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => activeApp ? setActiveApp(null) : setSelectedUser(null)}
            className="p-2 rounded-full hologram-border"
          >
            <ArrowLeft />
          </motion.button>
          <div>
            <h3 className="text-2xl font-bold">{activeApp ? activeApp.toUpperCase() : `Hola, ${selectedUser.name}`}</h3>
            <p className="text-xs opacity-60 uppercase tracking-widest">Pantalla {side === 'left' ? 'Izquierda' : 'Derecha'}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-xs opacity-60">
            <Eye size={14} className="text-hologram-cyan" />
            <span>Gaze Active</span>
          </div>
          <img src={selectedUser.image} className="w-10 h-10 rounded-full border border-hologram-cyan" referrerPolicy="no-referrer" />
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          {!activeApp ? (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1 }}
              className="grid grid-cols-2 gap-6 h-full"
            >
              <AppCard icon={<Tv />} label="Streaming" onClick={() => setActiveApp('streaming')} color="cyan" />
              <AppCard icon={<Music />} label="Música" onClick={() => setActiveApp('music')} color="pink" />
              <AppCard icon={<MessageSquare />} label="Aura AI" onClick={() => setActiveApp('aura')} color="blue" />
              <AppCard icon={<Search />} label="Entorno" onClick={() => setActiveApp('scanner')} color="cyan" />
              <AppCard icon={<Gamepad2 />} label="Juegos" onClick={() => setActiveApp('games')} color="pink" />
              <AppCard icon={<UserIcon />} label="Perfil" onClick={() => {}} color="blue" />
            </motion.div>
          ) : activeApp === 'aura' ? (
            <motion.div 
              key="aura"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex flex-col h-full hologram-border rounded-2xl bg-black/40 overflow-hidden"
            >
              <div className="p-4 border-b border-white/10 flex items-center gap-4 bg-hologram-blue/10">
                <div className="w-10 h-10 rounded-full bg-hologram-blue flex items-center justify-center animate-pulse">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <div className="font-bold">Aura</div>
                  <div className="text-xs opacity-60">Asistente Personal</div>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] p-3 rounded-2xl ${m.role === 'user' ? 'bg-hologram-cyan/20 border border-hologram-cyan/30' : 'bg-white/5 border border-white/10'}`}>
                      {m.parts[0].text}
                    </div>
                  </div>
                ))}
                {isTyping && <div className="text-xs opacity-40 animate-pulse">Aura está pensando...</div>}
                <div ref={chatEndRef} />
              </div>
              <div className="p-4 flex gap-2">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Habla con Aura..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 focus:outline-none focus:border-hologram-cyan"
                />
                <button onClick={handleSend} className="p-2 rounded-full bg-hologram-cyan text-black"><Send size={18} /></button>
                <button className="p-2 rounded-full border border-white/10"><Mic size={18} /></button>
              </div>
            </motion.div>
          ) : activeApp === 'streaming' ? (
            <motion.div key="streaming" className="grid grid-cols-1 gap-6">
              {STREAMING_APPS.map(app => (
                <div key={app.name} className="hologram-border p-6 rounded-2xl flex items-center justify-between bg-white/5 group hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="flex items-center gap-6">
                    <img src={app.icon} className="h-12 w-auto" alt={app.name} referrerPolicy="no-referrer" />
                    <div>
                      <div className="text-xl font-bold">{app.name}</div>
                      <div className="text-sm opacity-60">Continuar viendo: Stranger Things</div>
                    </div>
                  </div>
                  <div className="w-32 h-20 rounded-lg bg-white/10 overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
                      <div className="w-full h-1 bg-white/20 rounded-full"><div className="w-1/2 h-full bg-hologram-cyan" /></div>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : activeApp === 'music' ? (
            <motion.div key="music" className="grid grid-cols-1 gap-6">
              {MUSIC_APPS.map(app => (
                <div key={app.name} className="hologram-border p-6 rounded-2xl flex items-center justify-between bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="flex items-center gap-6">
                    <img src={app.icon} className="h-12 w-12" alt={app.name} referrerPolicy="no-referrer" />
                    <div>
                      <div className="text-xl font-bold">{app.name}</div>
                      <div className="text-sm opacity-60">Reproduciendo: Midnight City - M83</div>
                    </div>
                  </div>
                  <div className="flex gap-1 items-end h-8">
                    {[1,2,3,4,5].map(i => <motion.div key={i} animate={{ height: [10, 30, 15, 25, 10] }} transition={{ repeat: Infinity, duration: 1, delay: i*0.1 }} className="w-1 bg-hologram-pink" />)}
                  </div>
                </div>
              ))}
            </motion.div>
          ) : activeApp === 'games' ? (
            <motion.div key="games" className="grid grid-cols-3 gap-6">
              {GAMES.map(game => (
                <div key={game.name} className="hologram-border p-6 rounded-2xl flex flex-col items-center gap-4 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                  <div className="text-5xl">{game.icon}</div>
                  <div className="font-bold text-center">{game.name}</div>
                </div>
              ))}
            </motion.div>
          ) : activeApp === 'scanner' ? (
            <motion.div key="scanner" className="h-full flex flex-col gap-6">
              <div className="flex-1 hologram-border rounded-2xl relative overflow-hidden bg-white/5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 border-2 border-hologram-cyan/30 rounded-full animate-pulse" />
                  <div className="absolute w-full h-1 bg-hologram-cyan/20 animate-[scan_4s_linear_infinite]" />
                </div>
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <div className="p-3 glass-panel rounded-xl border-l-4 border-hologram-cyan">
                    <div className="font-bold text-hologram-cyan">Pino Moctezuma</div>
                    <div className="text-xs opacity-60">Especie endémica detectada a 15m</div>
                  </div>
                  <div className="p-3 glass-panel rounded-xl border-l-4 border-hologram-pink">
                    <div className="font-bold text-hologram-pink">Palacio de Bellas Artes</div>
                    <div className="text-xs opacity-60">Edificio histórico - Estilo Neoclásico</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="scanline" />
    </div>
  );
}

function AppCard({ icon, label, onClick, color }: { icon: React.ReactNode, label: string, onClick: () => void, color: 'cyan' | 'pink' | 'blue' }) {
  const colorMap = {
    cyan: 'text-hologram-cyan border-hologram-cyan/30',
    pink: 'text-hologram-pink border-hologram-pink/30',
    blue: 'text-hologram-blue border-hologram-blue/30'
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.1)' }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`hologram-border p-8 rounded-2xl flex flex-col items-center justify-center gap-4 bg-white/5 ${colorMap[color]}`}
    >
      <div className="scale-150">{icon}</div>
      <span className="text-xl font-bold text-white">{label}</span>
    </motion.button>
  );
}
