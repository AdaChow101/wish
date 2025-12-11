import React from 'react';
import { motion } from 'framer-motion';
import { Wish } from '../types';
import { Sparkles, Scroll } from 'lucide-react';

interface WishCardProps {
  wish: Wish;
  onLike: (id: string) => void;
}

export const WishCard: React.FC<WishCardProps> = ({ wish, onLike }) => {
  // Styles depending on category, but maintaining a consistent Temple look
  // We use a wood texture or red paper texture feel
  const isRedPaper = wish.category === '平安' || wish.category === '姻缘';
  
  const cardBaseStyle = isRedPaper
    ? "bg-temple-red border-red-900 text-temple-paper"
    : "bg-[#3f1f14] border-temple-wood text-amber-50"; // Dark wood

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`rounded-lg border-2 p-6 shadow-xl relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300 ${cardBaseStyle}`}
    >
      {/* Vertical text layout for aesthetic if short? No, keep standard for readability but use font */}
      
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <div className="text-4xl font-serif rotate-12 select-none">
            {wish.category.substring(0, 1)}
        </div>
      </div>

      {/* Decorative Border Corners */}
      <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-current opacity-30"></div>
      <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-current opacity-30"></div>
      <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-current opacity-30"></div>
      <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-current opacity-30"></div>

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4 border-b border-white/10 pb-2">
          <span 
            className="text-sm font-serif font-bold tracking-widest px-2 py-0.5 rounded border border-current bg-black/20"
          >
            {wish.category}
          </span>
          <span className="text-xs opacity-60 font-mono">
            {new Date(wish.timestamp).toLocaleDateString()}
          </span>
        </div>

        <h3 className="text-lg font-serif mb-4 leading-relaxed tracking-wide flex-grow">
          {wish.content}
        </h3>

        {wish.aiBlessing && (
          <div className="mb-4 p-3 bg-black/20 rounded border-l-4 border-temple-gold/50 italic text-sm">
            <span className="block text-temple-gold text-xs mb-1 not-italic font-bold flex items-center gap-1">
                <Scroll size={12} /> 大师解签:
            </span>
            <span className="font-serif text-opacity-90">{wish.aiBlessing}</span>
          </div>
        )}

        <div className="flex justify-between items-center mt-auto pt-2 opacity-80">
          <div className="text-xs">
             — {wish.authorName || '善信'}
          </div>
          <button
            onClick={() => onLike(wish.id)}
            className="flex items-center gap-1.5 hover:text-temple-gold transition-colors group/btn"
          >
            <div className={`w-6 h-6 flex items-center justify-center rounded-full border border-current ${wish.likes > 0 ? 'bg-temple-gold text-temple-900 border-temple-gold' : ''}`}>
                <span className="text-xs font-serif">功</span>
            </div>
            <span className="text-sm font-serif">功德 {wish.likes}</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};