import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Sparkles, 
  Download, 
  Maximize2, 
  X, 
  Image as ImageIcon, 
  TrendingUp, 
  Zap,
  Globe,
  Palette,
  ArrowRight
} from 'lucide-react';

interface Wallpaper {
  id: string;
  url: string;
  prompt: string;
  category: string;
}

const CATEGORIES = ['All', 'Cosmic', 'Abstract', 'Nature', 'Urban', 'Minimalist'];

export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWallpaper, setSelectedWallpaper] = useState<Wallpaper | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // These will be replaced by generated images if available, 
  // otherwise fallback to picsum with relevant seeds
  const featuredWallpapers: Wallpaper[] = [
    { 
      id: '1', 
      url: '/cyberpunk_city_neon.png', 
      prompt: 'Cyberpunk city at night with neon lights', 
      category: 'Urban' 
    },
    { 
      id: '2', 
      url: '/ethereal_forest_mystic.png', 
      prompt: 'Mystic forest with glowing mushrooms', 
      category: 'Nature' 
    },
    { 
      id: '3', 
      url: '/cosmic_nebula_dream.png', 
      prompt: 'Cosmic nebula with distant galaxies', 
      category: 'Cosmic' 
    },
    { 
      id: '4', 
      url: '/minimal_abstract_wave.png', 
      prompt: 'Minimalist abstract wave design', 
      category: 'Minimalist' 
    },
    // Fallbacks for variety
    { 
      id: '5', 
      url: 'https://picsum.photos/seed/abstract/1600/900', 
      prompt: 'Abstract liquid metal flowing', 
      category: 'Abstract' 
    },
    { 
      id: '6', 
      url: 'https://picsum.photos/seed/nature3/1600/900', 
      prompt: 'Cinematic mountain peaks at sunset', 
      category: 'Nature' 
    },
    { 
      id: '7', 
      url: 'https://picsum.photos/seed/minimal3/1600/900', 
      prompt: 'Soft geometric shapes and shadows', 
      category: 'Minimalist' 
    },
    { 
      id: '8', 
      url: 'https://picsum.photos/seed/urban3/1600/900', 
      prompt: 'Rainy street in futuristic Tokyo', 
      category: 'Urban' 
    },
  ];

  const filteredWallpapers = featuredWallpapers.filter(wp => {
    const matchesCategory = activeCategory === 'All' || wp.category === activeCategory;
    const matchesSearch = wp.prompt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    
    setIsGenerating(true);
    // In a real app, this would call the generation API.
    // For now we simulate it then show a message or just keep searching.
    setTimeout(() => {
      setIsGenerating(false);
      // Logic for adding the new generated image would go here
    }, 3000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-secondary">
      {/* Decorative Atmosphere */}
      <div className="atmosphere" />
      
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass-surface border-b border-white/5 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Lumina</h1>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          {['Discover', 'Generator', 'Premium', 'About'].map((item) => (
            <a key={item} href="#" className="text-sm font-medium text-white/60 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </nav>

        <button className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors">
          Sign In
        </button>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto space-y-16">
        
        {/* Hero / Generator */}
        <section className="relative py-12 md:py-20 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="px-3 py-1 rounded-full bg-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-widest">
              AI Powered Art
            </span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
              Imagine your <br /> Perfect <span className="text-brand-primary">Wallpaper</span>
            </h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Generate unique, breathtaking wallpapers for any device in seconds using the world's most advanced AI.
            </p>
          </motion.div>

          <motion.form 
            onSubmit={handleGenerate}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto relative group"
          >
            <div className={`p-1 rounded-2xl bg-gradient-to-r from-brand-primary/50 to-purple-500/50 transition-all duration-500 ${isGenerating ? 'animate-pulse scale-105' : 'group-hover:scale-105'}`}>
              <div className="relative glass-surface rounded-xl overflow-hidden flex items-center pr-2">
                <div className="pl-4">
                  <Search className="w-5 h-5 text-white/40" />
                </div>
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Describe your wallpaper... (e.g. 'Abstract neon space wave')"
                  className="w-full bg-transparent border-none outline-none py-4 px-3 text-white placeholder:text-white/30"
                />
                <button 
                  type="submit"
                  disabled={isGenerating}
                  className="bg-brand-primary px-6 py-2.5 rounded-lg flex items-center gap-2 font-bold hover:bg-brand-primary/90 transition-colors disabled:opacity-50"
                >
                  {isGenerating ? 'Generating...' : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Create
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.form>

          {/* Quick Tags */}
          <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
            {['Cyberpunk', '8K', 'Minimal', 'Cinematic', 'Realistic', 'Artistic'].map(tag => (
              <button 
                key={tag}
                onClick={() => setSearchQuery(tag)}
                className="text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/30 transition-colors text-white/50 hover:text-white"
              >
                #{tag}
              </button>
            ))}
          </div>
        </section>

        {/* Filters & Tools */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-brand-primary" />
                Trending Wallpapers
              </h3>
              <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                      activeCategory === cat 
                        ? 'bg-white text-black' 
                        : 'bg-white/5 text-white/60 hover:bg-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex gap-4">
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-xs font-bold uppercase tracking-wider">
                <Globe className="w-4 h-4" />
                Region: Global
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-xl glass-card text-xs font-bold uppercase tracking-wider">
                <Palette className="w-4 h-4" />
                Resolution: 4K
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredWallpapers.map((wp, idx) => (
                <motion.div
                  key={wp.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group relative aspect-[16/9] rounded-2xl overflow-hidden glass-card cursor-pointer"
                  onClick={() => setSelectedWallpaper(wp)}
                >
                  <img 
                    src={wp.url} 
                    alt={wp.prompt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${wp.id}/1600/900`;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <p className="text-sm font-medium text-white line-clamp-1 mb-2">
                      {wp.prompt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-widest text-white/60">
                        {wp.category}
                      </span>
                      <div className="flex gap-2">
                        <button className="p-2 rounded-full bg-white/20 hover:bg-brand-primary transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-2 rounded-full bg-white/20 hover:bg-brand-primary transition-colors">
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {/* Empty State */}
            {filteredWallpapers.length === 0 && (
              <div className="col-span-full py-20 text-center space-y-4">
                <ImageIcon className="w-12 h-12 text-white/10 mx-auto" />
                <p className="text-white/40">No wallpapers found for this query.</p>
              </div>
            )}
          </div>
          
          <div className="text-center pt-8">
            <button className="inline-flex items-center gap-2 group text-white/40 hover:text-white transition-colors">
              View All Wallpapers
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* Features / Bento */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-8 rounded-3xl glass-card space-y-4 md:col-span-2">
            <div className="w-12 h-12 rounded-2xl bg-orange-500/20 flex items-center justify-center text-orange-500">
              <Zap className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-bold">Ultra Fast Generation</h4>
            <p className="text-white/60">Our cloud GPUs process millions of parameters in milliseconds to deliver high-fidelity art at lightspeed.</p>
          </div>
          <div className="p-8 rounded-3xl glass-card border-brand-primary/30 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 flex items-center justify-center text-brand-primary">
              <ImageIcon className="w-6 h-6" />
            </div>
            <h4 className="text-2xl font-bold">8K Native Support</h4>
            <p className="text-white/60">Crystal clear details for everything from mobile to desktop ultra-wide monitors.</p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-white/5 glass-surface text-center">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-center gap-2">
            <div className="w-6 h-6 rounded bg-brand-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tighter">Lumina</span>
          </div>
          <p className="text-white/40 text-sm">
            Designed for those who crave beauty in every pixel. <br />
            © {new Date().getFullYear()} Lumina AI Wallpapers. Crafted with passion.
          </p>
        </div>
      </footer>

      {/* Modal / Overlay */}
      <AnimatePresence>
        {selectedWallpaper && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12 pointer-events-none"
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-2xl pointer-events-auto" onClick={() => setSelectedWallpaper(null)} />
            
            <motion.div
              layoutId={selectedWallpaper.id}
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-6xl aspect-video rounded-3xl overflow-hidden glass-card shadow-2xl pointer-events-auto"
            >
              <img 
                src={selectedWallpaper.url} 
                alt={selectedWallpaper.prompt} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${selectedWallpaper.id}/1600/900`;
                }}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="px-2 py-1 rounded bg-brand-primary text-[10px] font-bold uppercase tracking-widest">
                      AI Masterpiece
                    </span>
                    <h2 className="text-2xl font-bold">{selectedWallpaper.category}</h2>
                  </div>
                  <button 
                    onClick={() => setSelectedWallpaper(null)}
                    className="p-3 rounded-full glass-surface hover:bg-white/20 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <p className="text-white/60 text-sm italic">Generated from prompt:</p>
                    <h3 className="text-xl md:text-2xl font-medium tracking-tight">
                      "{selectedWallpaper.prompt}"
                    </h3>
                  </div>
                  
                  <div className="flex gap-4">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-white text-black font-bold hover:bg-white/90 transition-colors">
                      <Download className="w-5 h-5" />
                      Free Download
                    </button>
                    <button className="flex items-center justify-center p-3 rounded-xl glass-surface hover:bg-brand-primary transition-colors">
                      <Maximize2 className="w-6 h-6" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
