import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Scroll, Loader2, Flame } from 'lucide-react';
import { generateWishBlessing } from '../services/geminiService';
import { Wish, WishCategory } from '../types';

interface WishFormProps {
  onWishCreated: (wish: Wish) => void;
}

export const WishForm: React.FC<WishFormProps> = ({ onWishCreated }) => {
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);

    try {
      // Get AI analysis and blessing
      const aiResponse = await generateWishBlessing(content);

      const newWish: Wish = {
        id: crypto.randomUUID(),
        content: content,
        timestamp: Date.now(),
        likes: 0,
        authorName: author.trim() || '善信',
        category: (aiResponse.category as WishCategory) || WishCategory.KARMA,
        aiBlessing: aiResponse.blessing,
        colorTheme: aiResponse.moodColor
      };

      onWishCreated(newWish);
      setContent('');
      setAuthor('');
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to make wish", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto mb-12 relative z-20">
      {!isOpen ? (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsOpen(true)}
          className="w-full py-5 rounded-lg bg-temple-red border-2 border-temple-gold/30 text-temple-paper font-bold text-xl shadow-lg flex items-center justify-center gap-3 font-serif tracking-widest"
        >
          <Flame className="text-temple-gold animate-pulse" />
          <span>进香许愿</span>
          <Flame className="text-temple-gold animate-pulse" />
        </motion.button>
      ) : (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-temple-paper text-temple-900 rounded-lg p-1 shadow-2xl relative overflow-hidden"
        >
            {/* Border decoration */}
            <div className="border-2 border-temple-red border-double p-6 rounded h-full relative z-10">
                
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold font-serif text-temple-red tracking-widest">
                  诚心祈愿
                </h2>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="text-stone-500 hover:text-temple-red font-serif"
                >
                  [ 收起 ]
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-serif text-temple-red/70 mb-2">所求何事?</label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="愿家人平安，愿心无挂碍..."
                    className="w-full h-32 bg-transparent border-b-2 border-temple-wood/30 focus:border-temple-red text-temple-900 placeholder-stone-400 focus:outline-none resize-none transition-all font-serif text-lg leading-loose"
                    disabled={isSubmitting}
                    required
                  />
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-1">
                     <label className="block text-sm font-serif text-temple-red/70 mb-2">善信留名</label>
                     <input
                        type="text"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        placeholder="匿名"
                        className="w-full bg-transparent border-b-2 border-temple-wood/30 focus:border-temple-red text-temple-900 placeholder-stone-400 focus:outline-none py-2 font-serif"
                        disabled={isSubmitting}
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting || !content.trim()}
                    className={`px-8 rounded font-bold font-serif tracking-widest flex items-center gap-2 transition-all ${
                      isSubmitting || !content.trim()
                        ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                        : 'bg-temple-red text-temple-gold hover:bg-red-900 shadow-md'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="animate-spin" size={18} />
                        <span>祈福中...</span>
                      </>
                    ) : (
                      <>
                        <Scroll size={18} />
                        <span>供奉</span>
                      </>
                    )}
                  </button>
                </div>
                {isSubmitting && (
                   <p className="text-xs text-temple-red/60 text-center animate-pulse font-serif">
                     香烟袅袅，正在聆听大师教诲...
                   </p>
                )}
              </form>
          </div>
        </motion.div>
      )}
    </div>
  );
};