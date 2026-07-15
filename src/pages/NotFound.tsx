import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';

export const NotFound: React.FC = () => {
  return (
    <main className="min-h-screen bg-brand-dark flex items-center justify-center px-4 relative overflow-hidden bg-grid-pattern">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-purple/10 rounded-full blur-[120px] animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-blue/10 rounded-full blur-[120px] animate-pulse-slow" />

      <div className="max-w-md w-full text-center relative z-10 flex flex-col gap-6 items-center">
        <div className="relative">
          <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-blue font-sans select-none tracking-widest drop-shadow-[0_0_35px_rgba(139,92,246,0.3)]">
            404
          </h1>
          <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-slate-900 border border-slate-800 text-brand-cyan text-xs uppercase tracking-widest px-3 py-1 rounded font-bold">
            Página Não Encontrada
          </span>
        </div>

        <p className="text-slate-400 text-base leading-relaxed mt-4">
          Desculpe, a página que você está procurando não existe, foi removida ou está temporariamente indisponível.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full justify-center">
          <Link to="/">
            <Button variant="primary">
              <Home className="mr-2 w-5 h-5" />
              Ir para o Início
            </Button>
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center px-5 py-2.5 text-base font-medium rounded-lg border border-slate-700 bg-slate-900/50 hover:bg-slate-900 text-slate-300 hover:text-white transition-all transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Voltar
          </button>
        </div>
      </div>
    </main>
  );
};
