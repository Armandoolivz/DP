import React, { useState } from "react";
import WindshieldHUD from "./components/WindshieldHUD";
import PassengerScreen from "./components/PassengerScreen";
import { motion, AnimatePresence } from "motion/react";
import { LayoutGrid, Monitor, UserCheck } from "lucide-react";

type View = 'windshield' | 'left' | 'right';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('windshield');
  const [isNightMode, setIsNightMode] = useState(false);

  return (
    <div className={`relative w-screen h-screen overflow-hidden transition-colors duration-1000 ${isNightMode ? 'bg-black' : 'bg-slate-900'}`}>
      {/* Night Mode Background */}
      <AnimatePresence>
        {isNightMode && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="stars-container"
          >
            {/* Simple CSS Stars */}
            {[...Array(100)].map((_, i) => (
              <div 
                key={i}
                className="absolute bg-white rounded-full"
                style={{
                  width: Math.random() * 2 + 'px',
                  height: Math.random() * 2 + 'px',
                  top: Math.random() * 100 + '%',
                  left: Math.random() * 100 + '%',
                  opacity: Math.random(),
                  animation: `pulse ${Math.random() * 3 + 2}s infinite`
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Viewport */}
      <div className="w-full h-full">
        <AnimatePresence mode="wait">
          {currentView === 'windshield' && (
            <motion.div 
              key="windshield"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full h-full"
            >
              <WindshieldHUD isNightMode={isNightMode} toggleNightMode={() => setIsNightMode(!isNightMode)} />
            </motion.div>
          )}
          {currentView === 'left' && (
            <motion.div 
              key="left"
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="w-full h-full"
            >
              <PassengerScreen side="left" isNightMode={isNightMode} />
            </motion.div>
          )}
          {currentView === 'right' && (
            <motion.div 
              key="right"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              className="w-full h-full"
            >
              <PassengerScreen side="right" isNightMode={isNightMode} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* View Switcher (Simulating physical screens) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-4 p-2 glass-panel rounded-full border border-white/20">
        <SwitcherButton 
          active={currentView === 'left'} 
          onClick={() => setCurrentView('left')}
          icon={<Monitor size={20} />}
          label="Izq"
        />
        <SwitcherButton 
          active={currentView === 'windshield'} 
          onClick={() => setCurrentView('windshield')}
          icon={<LayoutGrid size={20} />}
          label="HUD"
        />
        <SwitcherButton 
          active={currentView === 'right'} 
          onClick={() => setCurrentView('right')}
          icon={<Monitor size={20} />}
          label="Der"
        />
      </div>

      {/* Global AR Overlay Elements */}
      <div className="fixed inset-0 pointer-events-none z-40 border-[20px] border-white/5 rounded-[40px] m-4 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]" />
    </div>
  );
}

function SwitcherButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`flex items-center gap-2 px-6 py-3 rounded-full transition-all ${active ? 'bg-hologram-cyan text-black font-bold' : 'text-white/60 hover:text-white'}`}
    >
      {icon}
      <span className="text-xs uppercase tracking-widest">{label}</span>
    </motion.button>
  );
}

