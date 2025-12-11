import React, { useState } from 'react';
import { Background } from './components/Background';
import { WishForm } from './components/WishForm';
import { WishCard } from './components/WishCard';
import { WoodenFish } from './components/WoodenFish';
import { PrayerBeads } from './components/PrayerBeads';
import { Incense } from './components/Incense';
import { Wish, WishCategory } from './types';
import { Menu, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Mock Data for initial state
const INITIAL_PRAYERS: Wish[] = [
  {
    id: '1',
    content: "愿家人身体健康，无病无灾，平安喜乐。",
    timestamp: Date.now() - 10000000,
    likes: 108,
    category: WishCategory.PEACE,
    authorName: "张三",
    aiBlessing: "心若向阳，无畏悲伤。常怀善念，福报自来。",
    colorTheme: "#b91c1c"
  },
  {
    id: '2',
    content: "希望能顺利通过这次面试，找到心仪的工作。",
    timestamp: Date.now() - 5000000,
    likes: 66,
    category: WishCategory.WEALTH,
    authorName: "求职者",
    aiBlessing: "尽人事，听天命。耕耘有时，收获亦有时。",
    colorTheme: "#d97706"
  },
  {
    id: '3',
    content: "红尘滚滚，只求一心人，白首不相离。",
    timestamp: Date.now() - 2000000,
    likes: 99,
    category: WishCategory.RELATIONSHIPS,
    aiBlessing: "缘起缘灭，皆是定数。惜缘随缘，莫强求。",
    colorTheme: "#be123c"
  }
];

export default function App() {
  const [wishes, setWishes] = useState<Wish[]>(INITIAL_PRAYERS);
  const [filter, setFilter] = useState<string>('All');

  const handleWishCreated = (newWish: Wish) => {
    setWishes(prev => [newWish, ...prev]);
  };

  const handleLike = (id: string) => {
    setWishes(prev => prev.map(wish => 
      wish.id === id ? { ...wish, likes: wish.likes + 1 } : wish
    ));
  };

  const filteredWishes = filter === 'All' 
    ? wishes 
    : wishes.filter(w => w.category === filter);

  return (
    <div className="min-h-screen relative text-temple-paper font-serif selection:bg-temple-gold selection:text-temple-900">
      <Background />

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-4 py-6">
        
        {/* Header - Temple Roof Style */}
        <header className="flex flex-col items-center mb-10 border-b border-temple-wood/30 pb-6 relative">
          <div className="absolute top-0 left-0 text-temple-wood/50 md:block hidden">
            <span className="writing-vertical-rl text-2xl font-serif opacity-50">凡所有相，皆是虚妄</span>
          </div>
          <div className="absolute top-0 right-0 text-temple-wood/50 md:block hidden">
            <span className="writing-vertical-rl text-2xl font-serif opacity-50">应无所住，而生其心</span>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 flex items-center justify-center bg-temple-red text-temple-gold rounded-full border-2 border-temple-gold shadow-[0_0_15px_rgba(251,191,36,0.3)]">
              <span className="font-serif font-bold text-2xl">禅</span>
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-t from-temple-gold to-white drop-shadow-md calligrahy">
                云端古刹
              </h1>
            </div>
          </div>
          <p className="text-stone-400 text-sm tracking-[0.5em] uppercase border-t border-stone-600/50 pt-2 mt-2">Cyber Temple</p>
        </header>

        {/* Two Column Layout for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Column: Practice Tools (Sticky on Desktop) */}
            <aside className="lg:col-span-4 space-y-8">
                <div className="bg-temple-900/60 backdrop-blur-sm border border-temple-wood/30 rounded-xl p-6 shadow-xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-temple-gold to-transparent opacity-50"></div>
                    <h2 className="text-2xl font-serif text-center mb-8 text-temple-gold">修行</h2>
                    
                    <div className="space-y-12">
                        {/* Incense */}
                        <div className="flex justify-center">
                            <Incense />
                        </div>

                        {/* Wooden Fish */}
                        <div className="flex justify-center pt-4 border-t border-white/5">
                            <WoodenFish />
                        </div>

                        {/* Prayer Beads */}
                        <div className="flex justify-center pt-4 border-t border-white/5">
                            <PrayerBeads />
                        </div>
                    </div>
                </div>

                <div className="hidden lg:block text-center text-xs text-stone-600 font-serif leading-loose">
                    <p>电子木鱼，赛博修心</p>
                    <p>云端烧香，数据祈福</p>
                </div>
            </aside>

            {/* Right Column: Wish Pool */}
            <main className="lg:col-span-8">
                
                <div className="mb-10 text-center">
                    <h2 className="text-3xl font-serif mb-4 text-amber-100">功德池</h2>
                    <p className="text-stone-400 mb-8 max-w-lg mx-auto">
                        在此处写下心中所愿，万般带不走，唯有业随身。
                    </p>
                    <WishForm onWishCreated={handleWishCreated} />
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    <button 
                        onClick={() => setFilter('All')} 
                        className={`px-4 py-1 rounded-full border transition-all font-serif ${filter === 'All' ? 'bg-temple-gold text-temple-900 border-temple-gold' : 'border-stone-600 text-stone-400 hover:border-temple-gold hover:text-temple-gold'}`}
                    >
                        全部
                    </button>
                    {Object.values(WishCategory).map(cat => (
                        <button 
                        key={cat} 
                        onClick={() => setFilter(cat)}
                        className={`px-4 py-1 rounded-full border transition-all font-serif ${filter === cat ? 'bg-temple-gold text-temple-900 border-temple-gold' : 'border-stone-600 text-stone-400 hover:border-temple-gold hover:text-temple-gold'}`}
                        >
                        {cat}
                        </button>
                    ))}
                </div>

                <motion.div 
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                >
                    <AnimatePresence mode='popLayout'>
                    {filteredWishes.map((wish) => (
                        <WishCard key={wish.id} wish={wish} onLike={handleLike} />
                    ))}
                    </AnimatePresence>
                </motion.div>

                {filteredWishes.length === 0 && (
                    <div className="text-center py-20 text-stone-600 border-2 border-dashed border-stone-800 rounded-lg">
                    <p className="font-serif text-xl">池中无愿，心如止水</p>
                    </div>
                )}
            </main>

        </div>

        <footer className="mt-24 py-8 text-center text-stone-700 text-sm border-t border-stone-900/50 font-serif">
          <p>一切有为法，如梦幻泡影</p>
          <p className="mt-2 text-xs opacity-50">© {new Date().getFullYear()} 云端古刹</p>
        </footer>
      </div>
    </div>
  );
}