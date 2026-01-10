import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Brain, Menu, X, Activity, Zap } from 'lucide-react';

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
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-slate-900/80 backdrop-blur-xl border-b border-slate-700/50 shadow-xl shadow-blue-900/10' 
          : 'bg-slate-900/40 backdrop-blur-md border-b border-slate-700/30'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center animate-fadeInDown">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 group-hover:shadow-lg group-hover:shadow-blue-500/50 transition-all duration-300 transform group-hover:scale-110">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-2xl font-black gradient-text" style={{ fontFamily: "'Space Grotesk'" }}>
                  NeuroReport
                </h1>
                <p className="text-xs text-slate-400 -mt-1" style={{ fontFamily: "'Poppins'" }}>AI Brain Tumor Detection</p>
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
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/50 shadow-lg shadow-blue-500/20'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent'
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
              className="p-2 rounded-lg text-slate-300 hover:text-slate-100 hover:bg-slate-800/50 transition-all duration-300"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden animate-slideInDown border-t border-slate-700/50">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-slate-900/50 backdrop-blur-lg">
            {navLinks.map(({ path, label, icon: Icon }, index) => (
              <Link
                key={path}
                to={path}
                style={{ animationDelay: `${0.1 + index * 0.1}s` }}
                className={`animate-fadeInUp flex items-center space-x-2 px-4 py-2 rounded-lg text-base font-medium transition-all duration-300 ${
                  isActive(path)
                    ? 'bg-blue-500/20 text-blue-300 border border-blue-500/50'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50'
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
