import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface SmokeParticle {
  id: number;
  x: number;
}

export const Incense: React.FC = () => {
  const [isLit, setIsLit] = useState(false);
  const [particles, setParticles] = useState<SmokeParticle[]>([]);
  const particleId = useRef(0);

  // Smoke generation loop
  useEffect(() => {
    if (!isLit) return;

    const interval = setInterval(() => {
      const id = particleId.current++;
      // Random x offset for natural drift
      const xOffset = Math.random() * 20 - 10;
      setParticles(prev => {
          // Keep array size manageable
          const newArr = [...prev, { id, x: xOffset }];
          if (newArr.length > 20) return newArr.slice(newArr.length - 20);
          return newArr;
      });
    }, 300); // New particle every 300ms

    return () => clearInterval(interval);
  }, [isLit]);

  const handleLight = () => {
    if (!isLit) setIsLit(true);
  };

  return (
    <div 
      className="relative flex flex-col items-center cursor-pointer group pt-10"
      onClick={handleLight}
    >
      {/* Tooltip hint */}
      {!isLit && (
        <motion.div 
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute -top-2 text-xs text-temple-gold/90 font-serif bg-black/80 px-3 py-1.5 rounded-full border border-temple-gold/20 backdrop-blur-md shadow-lg"
        >
          点击上香
        </motion.div>
      )}

      {/* Smoke Container - Renders particles floating up */}
      <div className="absolute bottom-[90px] w-40 h-64 flex justify-center pointer-events-none overflow-hidden">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 100, scale: 0.4, x: 0 }}
              animate={{ 
                opacity: [0, 0.5, 0], 
                y: -150, 
                scale: [0.4, 1.5, 2.5],
                x: p.x 
              }}
              transition={{ duration: 5, ease: "easeOut" }}
              className="absolute bottom-0 w-3 h-3 bg-stone-400/30 rounded-full blur-[8px]"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Incense Stick */}
      <div className="w-1.5 h-24 bg-gradient-to-t from-[#3e2723] to-[#795548] rounded-full relative z-10 mx-auto">
        {/* Burning Ember Effect */}
        <AnimatePresence>
          {isLit && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4"
            >
              {/* White Hot Core */}
              <motion.div 
                 animate={{ scale: [1, 1.1, 1], opacity: [0.9, 1, 0.9] }}
                 transition={{ repeat: Infinity, duration: 0.2 }}
                 className="absolute top-1 left-1 w-2 h-2 bg-[#fff176] rounded-full blur-[1px] z-20"
              />
              {/* Orange Inner Glow */}
              <motion.div 
                 animate={{ scale: [1, 1.2, 1], opacity: [0.8, 0.6, 0.8] }}
                 transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                 className="absolute inset-0 bg-[#ff5722] rounded-full blur-[3px] z-10"
              />
              {/* Red Outer Halo */}
              <div className="absolute -inset-1 bg-[#b71c1c] rounded-full blur-[6px] opacity-40 animate-pulse"></div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Unlit Tip */}
        {!isLit && (
             <div className="absolute -top-0.5 left-1/2 -translate-x-1/2 w-1.5 h-3 bg-[#a1887f] rounded-t-full group-hover:bg-[#d7ccc8] transition-colors"></div>
        )}
      </div>

      {/* Burner / Censer */}
      <div className="relative z-20 -mt-2">
          <div className="w-24 h-16 bg-gradient-to-b from-[#4e342e] to-[#271c19] rounded-b-3xl rounded-t-sm shadow-2xl flex items-center justify-center border-t-[6px] border-[#3e2723] relative overflow-hidden ring-1 ring-black/20">
             
             {/* Subtle Texture Pattern */}
             <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black to-transparent"></div>
             
             {/* Character */}
             <div className={`relative z-10 font-serif text-2xl font-bold transition-all duration-1000 ${isLit ? 'text-temple-gold drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]' : 'text-[#5d4037] drop-shadow-sm'}`}>
                {isLit ? '诚' : '香'}
             </div>
          </div>
          
          {/* Burner Legs */}
          <div className="w-20 flex justify-between mx-auto -mt-2 px-1">
              <div className="w-4 h-5 bg-[#271c19] rounded-b-full shadow-lg"></div>
              <div className="w-4 h-5 bg-[#271c19] rounded-b-full shadow-lg"></div>
          </div>
      </div>
    </div>
  );
};