import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-darker border-t border-slate-900 pt-16 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-slate-900">
          {/* Company Column */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center text-white font-bold text-lg">
                TN
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                Tech<span className="text-brand-purple">Nova</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mt-2">
              Acelerando a transformação digital de negócios através de tecnologias de ponta, design premium e inteligência artificial.
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="hover:text-brand-purple transition-colors" aria-label="Facebook"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-purple transition-colors" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-purple transition-colors" aria-label="Linkedin"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="hover:text-brand-purple transition-colors" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase font-sans">Links Rápidos</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><a href="#hero" className="hover:text-white transition-colors">Início</a></li>
              <li><a href="#sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Serviços</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfólio</a></li>
              <li><a href="#contato" className="hover:text-white transition-colors">Fale Conosco</a></li>
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-white font-semibold text-base mb-4 tracking-wider uppercase font-sans">Serviços</h3>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><a href="#servicos" className="hover:text-white transition-colors">Desenvolvimento de Sites</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Desenvolvimento de Sistemas</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Aplicativos Mobile</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Inteligência Artificial</a></li>
              <li><a href="#servicos" className="hover:text-white transition-colors">Cloud Computing</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold text-base tracking-wider uppercase font-sans">Newsletter</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Assine nossa newsletter para receber artigos sobre inovação e tecnologia diretamente no seu e-mail.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2 mt-2">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-purple focus:ring-1 focus:ring-brand-purple transition-all"
              />
              <button
                type="submit"
                className="bg-brand-purple hover:bg-brand-accent text-white p-2 rounded-lg transition-colors flex items-center justify-center"
                aria-label="Inscrever"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            {subscribed && (
              <span className="text-xs text-emerald-500 animate-pulse">Inscrição efetuada com sucesso!</span>
            )}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-slate-500 gap-4">
          <p>© {currentYear} TechNova. Todos os direitos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-slate-300 transition-colors">Políticas de Privacidade</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
