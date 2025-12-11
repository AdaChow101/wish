import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';

export const WoodenFish: React.FC = () => {
  const [merit, setMerit] = useState(0);
  const [popups, setPopups] = useState<{id: number, x: number, y: number}[]>([]);
  const idRef = useRef(0);
  
  // Controls for independent parts
  const stickControls = useAnimation();
  const fishControls = useAnimation();

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    // Increment merit
    setMerit(prev => prev + 1);

    // --- Animation Physics Sequence ---
    
    // 1. The Strike (Swing Down)
    // Accelerates due to gravity/force.
    // Duration 0.1s is fast but visible.
    await stickControls.start({ 
        rotate: 0, // Hits horizontal (0 degrees)
        transition: { duration: 0.08, ease: "easeIn" } 
    });

    // 2. Impact Effect
    // Fish compresses slightly
    fishControls.start({
        scale: 0.96,
        transition: { duration: 0.04, ease: "easeOut" }
    }).then(() => {
        // Fish reverberates/settles
        fishControls.start({
            scale: 1,
            transition: { type: "spring", stiffness: 500, damping: 20 }
        });
    });

    // 3. The Rebound (Bounce)
    // Immediate recoil from the impact.
    await stickControls.start({ 
        rotate: -15, // Bounces back up partway
        transition: { duration: 0.12, ease: "easeOut" }
    });

    // 4. Return to Hover (Reset)
    // Gently floats back to starting position
    stickControls.start({ 
        rotate: -25, 
        transition: { duration: 0.3, ease: "easeInOut" } 
    });

    // Add merit popup logic
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + (Math.random() * 20 - 10); 
    const y = e.clientY - rect.top - 20;
    
    const newId = idRef.current++;
    setPopups(prev => [...prev, { id: newId, x, y }]);

    setTimeout(() => {
      setPopups(prev => prev.filter(p => p.id !== newId));
    }, 800);
  };

  return (
    <div className="flex flex-col items-center select-none">
      <div className="mb-6 text-temple-gold font-serif text-lg tracking-widest bg-temple-800/80 px-6 py-1.5 rounded-full border border-temple-wood/50 shadow-inner backdrop-blur-sm">
        功德: {merit}
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        onClick={handleClick}
        className="relative group w-56 h-48 cursor-pointer focus:outline-none appearance-none tap-highlight-transparent"
        style={{ WebkitTapHighlightColor: 'transparent' }}
      >
        {/* Fish Body Graphic (SVG) */}
        <motion.svg 
            viewBox="0 0 100 80" 
            animate={fishControls}
            className="w-full h-full drop-shadow-2xl relative z-10"
        >
           {/* Main Body */}
           <path 
             d="M10,40 Q10,10 50,10 Q90,10 90,40 Q90,70 50,70 Q10,70 10,40 Z" 
             fill="#92400e" // temple-wood
             stroke="#451a03" 
             strokeWidth="2"
           />
           {/* Carved Scale Details */}
           <path d="M50,15 Q80,15 80,40" stroke="#78350f" strokeWidth="1.5" fill="none" opacity="0.6" />
           <path d="M50,65 Q80,65 80,40" stroke="#78350f" strokeWidth="1.5" fill="none" opacity="0.6" />
           
           {/* Sound Chamber Opening (Mouth) */}
           <path d="M70,25 Q82,40 70,55" stroke="#2a0a0a" strokeWidth="3" fill="none" strokeLinecap="round" />
           
           {/* Eye */}
           <circle cx="25" cy="35" r="4" fill="#2a0a0a" />
           <circle cx="26" cy="34" r="1.5" fill="#78350f" />

           {/* Highlight */}
           <path d="M20,20 Q50,12 80,20" stroke="#b45309" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
           
           {/* Texture dots */}
           <circle cx="55" cy="30" r="1" fill="#451a03" opacity="0.4" />
           <circle cx="65" cy="50" r="1" fill="#451a03" opacity="0.4" />
           <circle cx="35" cy="55" r="1" fill="#451a03" opacity="0.4" />
        </motion.svg>
        
        {/* Stick/Knocker Container */}
        <motion.div 
           animate={stickControls}
           initial={{ rotate: -25 }}
           className="absolute w-40 h-6 z-20"
           style={{ 
               right: '-40px',
               top: '-40px',
               transformOrigin: '100% 50%' // Pivot around the very right end (handle)
           }}
        >
            {/* The Mallet Head */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-12 bg-temple-red rounded-full border-2 border-red-950 shadow-lg z-20 overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/20 to-transparent"></div>
            </div>
            
            {/* The Handle */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[90%] h-3 bg-gradient-to-l from-[#5d4037] to-[#8d6e63] rounded-r-full border border-[#3e2723] -z-10 shadow-sm"></div>
        </motion.div>

        {/* Floating Merit Text */}
        <AnimatePresence>
          {popups.map(popup => (
            <motion.div
              key={popup.id}
              initial={{ opacity: 0, y: 0, scale: 0.5 }}
              animate={{ opacity: 1, y: -60, scale: 1.2 }}
              exit={{ opacity: 0, y: -80 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute text-temple-gold font-bold text-2xl pointer-events-none whitespace-nowrap z-30 drop-shadow-md font-serif"
              style={{ left: popup.x, top: popup.y }}
            >
              功德 +1
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.button>
      
      <p className="mt-8 text-stone-500 text-xs tracking-widest opacity-60">
        轻敲木鱼 · 烦恼消除
      </p>
    </div>
  );
};