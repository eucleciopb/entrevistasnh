'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  CheckCircle2,
  FileCheck,
  ArrowLeft
} from 'lucide-react';
import { motion } from 'motion/react';
import { Header } from '@/components/Layout';

export default function SuccessPage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow flex flex-col items-center justify-center px-5 py-12 max-w-lg mx-auto w-full">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mb-8 shadow-sm ring-8 ring-secondary/5"
        >
          <CheckCircle2 size={56} />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4 mb-10"
        >
          <h1 className="text-2xl font-black manrope text-on-surface">
            Obrigado por participar do nosso processo seletivo!
          </h1>
          <div className="bg-white border border-outline-variant p-6 rounded-2xl shadow-sm space-y-4">
            <div className="flex items-center gap-3 justify-center text-primary mb-2">
              <FileCheck size={24} />
              <span className="font-bold manrope uppercase tracking-wider text-sm">Informações Recebidas</span>
            </div>
            <p className="text-on-surface-variant leading-relaxed font-medium">
              Recebemos suas informações com sucesso.
            </p>
            <p className="text-on-surface-variant leading-relaxed">
              Em até <strong className="text-primary font-bold">5 dias</strong>, caso seu perfil avance, entraremos em contato para marcar uma entrevista.
            </p>
            <p className="text-[13px] text-outline italic leading-relaxed pt-2 border-t border-surface-variant">
              Caso não receba retorno nesse período, agradecemos seu interesse em fazer parte da nossa equipe.
            </p>
          </div>
        </motion.div>

        <Link href="/">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-primary text-white font-bold text-lg py-4 rounded-2xl shadow-lg hover:brightness-110 active:scale-95 transition-all flex items-center justify-center gap-2 manrope"
          >
            <ArrowLeft size={20} />
            Voltar ao Início
          </motion.button>
        </Link>
      </main>

      <footer className="w-full py-8 text-center text-[10px] text-outline uppercase tracking-widest manrope font-bold">
        Novo Horizonte Recrutamento Farmacêutico © 2026
      </footer>
    </div>
  );
}
