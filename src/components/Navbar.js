import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, Menu, X, Activity, Sparkles } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navRef = useRef(null);

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Detection', icon: Brain },
    { path: '/chatbot', label: 'AI Assistant', icon: Activity },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      ref={navRef} 
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white/70 backdrop-blur-xl border-white/80 shadow-lg shadow-fuchsia-900/5' 
          : 'bg-white/30 backdrop-blur-md border-white/50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center animate-fadeInDown">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="p-2 rounded-xl bg-gradient-to-br from-violet-400 to-pink-400 group-hover:shadow-lg group-hover:shadow-fuchsia-300/50 transition-all duration-300 transform group-hover:scale-110">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-black text-[#edf7fb]" style={{ fontFamily: "'Space Grotesk'" }}>
                  NeuroReport
                </h1>
                <p className="text-xs text-[#8da8b5] -mt-1" style={{ fontFamily: "'Manrope'" }}>AI Brain Tumor Detection</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map(({ path, label, icon: Icon }, index) => (
              <Link
                key={path}
                to={path}
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                className={`animate-fadeInDown flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                  isActive(path)
                    ? 'bg-[#163950]/80 text-[#77e6da] border border-[#70e3d8]/25 shadow-md shadow-cyan-950/30'
                    : 'text-[#a6b9c8] hover:text-[#edf7fb] hover:bg-white/10 border border-transparent'
                }`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                <span>{label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-[#a6b9c8] hover:text-[#edf7fb] hover:bg-white/10 transition-all duration-300"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden animate-slideInDown border-t border-slate-700/50">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/65 backdrop-blur-lg">
            {navLinks.map(({ path, label, icon: Icon }, index) => (
              <Link
                key={path}
                to={path}
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                className={`animate-fadeInUp flex items-center space-x-2 px-4 py-2 rounded-lg text-base font-medium transition-all duration-300 ${
                  isActive(path)
                    ? 'bg-[#163950]/80 text-[#77e6da] border border-[#70e3d8]/25'
                    : 'text-[#a6b9c8] hover:text-[#edf7fb] hover:bg-white/10'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {Icon && <Icon className="h-5 w-5" />}
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
