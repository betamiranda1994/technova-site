import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useScroll } from '../hooks/useScroll';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const isScrolled = useScroll(10);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Início', to: 'hero' },
    { label: 'Sobre', to: 'sobre' },
    { label: 'Serviços', to: 'servicos' },
    { label: 'Diferenciais', to: 'diferenciais' },
    { label: 'Portfólio', to: 'portfolio' },
    { label: 'Preços', to: 'precos' },
    { label: 'FAQ', to: 'faq' },
    { label: 'Blog', to: 'blog-section' },
    { label: 'Contato', to: 'contato' },
  ];

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const handleNavClick = (sectionId: string) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollTo: sectionId } });
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handle scrolling after navigating from another page
  useEffect(() => {
    if (location.pathname === '/' && location.state && (location.state as any).scrollTo) {
      const sectionId = (location.state as any).scrollTo;
      // Clear state
      window.history.replaceState({}, document.title);
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glassmorphism py-3 shadow-[0_4px_30px_rgba(0,0,0,0.3)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link
              to="/"
              onClick={() => handleNavClick('hero')}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center text-white font-bold text-xl shadow-[0_0_15px_rgba(139,92,246,0.3)] group-hover:scale-105 transition-all">
                TN
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans">
                Tech<span className="text-brand-purple">Nova</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.to}
                onClick={() => handleNavClick(link.to)}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors hover:text-white ${
                  location.pathname === '/' 
                    ? 'text-slate-300 hover:bg-slate-800/40' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
            
            {/* CTA Button */}
            <div className="ml-4">
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleNavClick('contato')}
              >
                Orçamento
                <ArrowUpRight className="ml-1.5 w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-800/60 focus:outline-none"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-[64px] bottom-0 z-40 bg-brand-darker/98 border-t border-slate-800/60 p-6 flex flex-col gap-4 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <button
              key={link.to}
              onClick={() => handleNavClick(link.to)}
              className="text-left py-3 px-4 text-lg font-medium text-slate-300 hover:text-white hover:bg-slate-800/40 rounded-lg transition-colors"
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="mt-auto pt-6 border-t border-slate-850">
          <Button
            variant="primary"
            fullWidth
            onClick={() => handleNavClick('contato')}
          >
            Solicitar Orçamento
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};
