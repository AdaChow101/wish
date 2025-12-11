import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const PrayerBeads: React.FC = () => {
  const [rotation, setRotation] = useState(0);
  const [count, setCount] = useState(0);

  const handlePan = () => {
    // Rotate by one bead's worth (roughly)
    setRotation(prev => prev + 20);
    setCount(prev => prev + 1);
  };

  const beads = Array.from({ length: 18 }); // 18 beads is a common sub-number

  return (
    <div className="flex flex-col items-center">
      <div className="mb-4 text-temple-gold font-serif text-lg tracking-widest bg-temple-800/50 px-4 py-1 rounded-full border border-temple-wood/30">
        已盘: {count} 次
      </div>

      <div 
        className="relative w-48 h-48 cursor-grab active:cursor-grabbing touch-none select-none"
        onClick={handlePan}
      >
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="w-full h-full rounded-full border-4 border-white/5 border-dashed relative flex items-center justify-center"
        >
          {/* Central text symbol */}
          <div className="absolute text-temple-red/30 text-6xl font-serif select-none pointer-events-none">
            禅
          </div>

          {beads.map((_, i) => {
            const angle = (i / beads.length) * 360;
            const radius = 80; // Distance from center
            // Convert polar to cartesian
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);

            return (
              <div
                key={i}
                className="absolute w-6 h-6 rounded-full shadow-md bg-gradient-to-br from-amber-700 to-amber-900 border border-amber-900/50"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                {/* Shine on bead */}
                <div className="absolute top-1 left-1 w-2 h-2 bg-white/20 rounded-full blur-[1px]"></div>
              </div>
            );
          })}
          
          {/* The Guru Bead (Main bead) */}
           <div
                className="absolute w-8 h-8 rounded-full shadow-lg bg-gradient-to-br from-red-800 to-red-950 border border-red-900 z-10"
                style={{
                  transform: `translate(${80}px, ${0}px)`,
                }}
              />
        </motion.div>
      </div>
      
      <p className="mt-4 text-stone-500 text-sm">点击或转动佛珠，静心定神</p>
    </div>
  );
};