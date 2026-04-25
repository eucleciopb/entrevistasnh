'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ClipboardCheck, 
  ArrowLeft, 
  Lock 
} from 'lucide-react';
import { motion } from 'motion/react';
import { Header } from '@/components/Layout';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Euclecio23') {
      localStorage.setItem('admin_auth', 'true');
      router.push('/admin');
    } else {
      alert('Senha incorreta!');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex items-center justify-center px-5 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm bg-white p-8 rounded-3xl shadow-2xl border border-outline-variant space-y-6"
        >
          <div className="text-center">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
              <Lock size={32} />
            </div>
            <h2 className="text-2xl font-bold manrope text-on-surface">Acesso Restrito</h2>
            <p className="text-on-surface-variant text-sm mt-1">Identifique-se para acessar o painel administrativo.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-outline uppercase tracking-wider ml-1">Senha do Sistema</label>
              <input 
                autoFocus
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
              />
            </div>
            
            <button 
              type="submit"
              className="w-full py-4 font-bold bg-primary text-white manrope rounded-xl shadow-md active:scale-95 transition-all text-sm uppercase tracking-widest"
            >
              Entrar no Painel
            </button>
            
            <button 
              type="button"
              onClick={() => router.push('/')}
              className="w-full py-3 font-bold text-outline manrope border border-outline-variant rounded-xl hover:bg-surface transition-all text-sm"
            >
              Voltar ao Início
            </button>
          </form>
        </motion.div>
      </main>

      <style jsx global>{`
        .manrope { font-family: var(--font-manrope); }
      `}</style>
    </div>
  );
}
