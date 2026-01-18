import { Link, useLocation } from "wouter";
import logo from "@assets/Logo_1768734204427.jpeg";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Header() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#202020] h-[72px] shadow-md">
      <div className="container mx-auto px-4 h-full flex items-center justify-between max-w-7xl">
        {/* Logo Area */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative overflow-hidden rounded-lg w-10 h-10 bg-white/10 p-0.5">
            <img 
              src={logo} 
              alt="Rate My Coach" 
              className="w-full h-full object-cover rounded-md group-hover:scale-110 transition-transform duration-300" 
            />
          </div>
          <span className="text-white font-bold text-xl tracking-tight hidden sm:block">
            Rate My Coach
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/login">
            <button className="px-5 py-2.5 rounded-lg text-sm font-semibold btn-secondary-dark">
              Sign in
            </button>
          </Link>
          <Link href="/register">
            <button className="px-5 py-2.5 rounded-lg text-sm font-semibold btn-secondary-light">
              Register
            </button>
          </Link>
          <Link href="/write-review">
            <button className="px-6 py-2.5 rounded-lg text-sm font-bold btn-primary-yellow shadow-lg shadow-yellow-500/20">
              Write a Review
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-[#252525] border-t border-white/10 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-3">
              <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full py-3 rounded-lg text-sm font-semibold btn-secondary-dark">
                  Sign in
                </button>
              </Link>
              <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full py-3 rounded-lg text-sm font-semibold btn-secondary-light">
                  Register
                </button>
              </Link>
              <Link href="/write-review" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="w-full py-3 rounded-lg text-sm font-bold btn-primary-yellow">
                  Write a Review
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
