import { Search } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export function SearchHero() {
  const [searchTerm, setSearchTerm] = useState("");
  const [, setLocation] = useLocation();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const popularSearches = [
    "Fitness Coach", "Football Coach", "Personal Trainer", "Tennis Instructor"
  ];

  return (
    <div className="relative py-16 md:py-24 lg:py-32 bg-[#F9F9F9] border-b border-black/5 overflow-hidden">
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-yellow-500/10 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-2/3 bg-gradient-to-tr from-gray-200/40 to-transparent pointer-events-none rounded-tr-[100px]" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center max-w-4xl">
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#202020] tracking-tight mb-4"
        >
          Rate My Coach
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
          className="text-lg md:text-xl text-[#666666] mb-10 max-w-2xl font-medium"
        >
          Read real, honest reviews from athletes before you commit. 
          Find the perfect mentor for your journey.
        </motion.p>

        <motion.form 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          onSubmit={handleSearch}
          className="w-full max-w-2xl relative group"
        >
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Search by coach name, sport, or location..."
            className="w-full h-14 pl-12 pr-32 rounded-full border border-gray-200 shadow-sm 
                     focus:outline-none focus:border-yellow-400 focus:ring-4 focus:ring-yellow-400/20 
                     text-lg transition-all duration-200 placeholder:text-gray-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="absolute top-1.5 right-1.5 bottom-1.5">
            <button 
              type="submit"
              className="h-full px-8 rounded-full bg-[#F5C518] hover:bg-[#E6B800] 
                       text-[#111111] font-bold text-sm transition-all duration-200
                       hover:shadow-md active:scale-95"
            >
              Search
            </button>
          </div>
        </motion.form>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 flex flex-wrap justify-center gap-3"
        >
          {popularSearches.map((term, i) => (
            <button 
              key={i}
              onClick={() => {
                setSearchTerm(term);
                // Optional: auto-search on click
              }}
              className="text-sm text-[#666666] hover:text-[#F5C518] font-medium transition-colors cursor-pointer px-3 py-1 rounded-full hover:bg-white/80 border border-transparent hover:border-gray-200"
            >
              {term}
            </button>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-12 flex items-center gap-2 text-sm font-semibold text-[#333333] bg-white px-5 py-2 rounded-full shadow-sm border border-gray-100"
        >
          <span className="flex text-[#F5C518]">★★★★★</span>
          <span>Trusted by athletes across 1000+ sports</span>
        </motion.div>
      </div>
    </div>
  );
}
