import { motion } from "motion/react";
import { Navigation, MapPin, Wind, Fuel, Gauge, Zap, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";

interface Props {
  isNightMode: boolean;
  toggleNightMode: () => void;
}

export default function WindshieldHUD({ isNightMode, toggleNightMode }: Props) {
  const [speed, setSpeed] = useState(85);
  const [fuel, setFuel] = useState(64);
  const [autopilot, setAutopilot] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed(s => s + (Math.random() > 0.5 ? 1 : -1));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-black/20 flex flex-col items-center justify-center">
      {/* Road Simulation */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-[60%] perspective-[1000px]">
          <div className="w-full h-full bg-[linear-gradient(transparent_0%,rgba(0,242,255,0.1)_100%)] rotate-x-60 origin-bottom" 
               style={{ backgroundSize: '40px 40px', backgroundImage: 'linear-gradient(to right, rgba(0,242,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,242,255,0.1) 1px, transparent 1px)' }}>
          </div>
        </div>
      </div>

      {/* HUD Elements */}
      <div className="relative z-10 w-full max-w-6xl h-full p-8 flex flex-col justify-between">
        {/* Top Bar: Weather & Time */}
        <div className="flex justify-between items-start">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hologram-border p-4 rounded-xl flex items-center gap-4"
          >
            <Wind className="text-hologram-cyan" />
            <div>
              <div className="text-xs uppercase opacity-60">Clima</div>
              <div className="text-xl font-bold">24°C Despejado</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="hologram-border p-4 rounded-xl flex items-center gap-4"
          >
            <div className="text-right">
              <div className="text-xs uppercase opacity-60">Ubicación</div>
              <div className="text-xl font-bold">Ciudad de México</div>
            </div>
            <MapPin className="text-hologram-cyan" />
          </motion.div>
        </div>

        {/* Center: Navigation Route */}
        <div className="flex-1 flex items-center justify-center">
          <motion.div 
            animate={{ scale: [1, 1.02, 1] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="relative"
          >
            <div className="absolute -inset-20 bg-hologram-cyan/5 blur-3xl rounded-full" />
            <div className="hologram-border p-8 rounded-full w-64 h-64 flex flex-col items-center justify-center text-center">
              <Navigation className="w-12 h-12 text-hologram-cyan mb-2 rotate-45" />
              <div className="text-2xl font-bold">500m</div>
              <div className="text-sm opacity-60">Gira a la derecha en Av. Reforma</div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar: Stats & Controls */}
        <div className="flex justify-between items-end">
          <div className="flex gap-4">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hologram-border p-4 rounded-xl flex items-center gap-4"
            >
              <Gauge className="text-hologram-cyan" />
              <div>
                <div className="text-xs uppercase opacity-60">Velocidad</div>
                <div className="text-3xl font-mono font-bold">{speed} <span className="text-sm font-sans opacity-60">km/h</span></div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hologram-border p-4 rounded-xl flex items-center gap-4"
            >
              <Fuel className="text-hologram-cyan" />
              <div>
                <div className="text-xs uppercase opacity-60">Gasolina</div>
                <div className="text-3xl font-mono font-bold">{fuel}%</div>
              </div>
            </motion.div>
          </div>

          <div className="flex gap-4">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setAutopilot(!autopilot)}
              className={`hologram-border p-4 rounded-xl flex items-center gap-4 transition-colors ${autopilot ? 'bg-hologram-cyan/20 border-hologram-cyan' : ''}`}
            >
              <Zap className={autopilot ? 'text-hologram-cyan animate-pulse' : 'text-white/40'} />
              <div className="text-left">
                <div className="text-xs uppercase opacity-60">Piloto</div>
                <div className="text-xl font-bold">{autopilot ? 'ACTIVO' : 'MANUAL'}</div>
              </div>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={toggleNightMode}
              className={`hologram-border p-4 rounded-xl flex items-center gap-4 transition-colors ${isNightMode ? 'bg-hologram-blue/20 border-hologram-blue' : ''}`}
            >
              {isNightMode ? <Moon className="text-hologram-blue" /> : <Sun className="text-yellow-400" />}
              <div className="text-left">
                <div className="text-xs uppercase opacity-60">Modo</div>
                <div className="text-xl font-bold">{isNightMode ? 'NOCHE' : 'DÍA'}</div>
              </div>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Gaze Tracking Indicator */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-20">
        <div className="w-4 h-4 border-2 border-hologram-cyan rounded-full animate-ping" />
      </div>
      
      <div className="scanline" />
    </div>
  );
}
