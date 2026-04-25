'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowRight,
  Brain,
  Timer,
  CheckCircle2,
  Zap,
  Info,
  ChevronLeft
} from 'lucide-react';
import { motion } from 'motion/react';
import { Header } from '@/components/Layout';

export default function WelcomePage() {
  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col pt-8">
        {/* Hero Welcome Section */}
        <section className="px-5 pb-6 bg-white w-full">
          <div className="max-w-md mx-auto">
            <Link href="/" className="inline-flex items-center text-outline hover:text-primary mb-4 transition-colors">
              <ChevronLeft size={20} />
              <span className="text-sm font-bold manrope">Voltar</span>
            </Link>
            <span className="text-primary font-bold text-[12px] uppercase tracking-wider mb-2 block manrope">Processo Seletivo</span>
            <h2 className="text-3xl font-extra-bold manrope text-on-background mb-4">Olá, Candidato!</h2>
            <p className="text-lg text-on-surface-variant leading-relaxed font-sans">
              Estamos felizes em ter você conosco. Para continuarmos, precisamos conhecer um pouco mais sobre seu perfil profissional.
            </p>
          </div>
        </section>

        {/* Image Banner */}
        <div className="w-full h-48 overflow-hidden relative">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKFmzAZb3FpE-24KU9RyEMuGxYjy7CyOWQnPjA-FJkD5bknk9mGqoosm55bZAdCqQMUDG1wK-gp1fBWIfr16XEThXtVMGOVfXJL05A21GalV3_HmiP95s6G26q7l1pczAX-IoUuzqhPPeF3UzvhSwkAx42dGbPSZX9nRkBqHUajcvUynHQfGDm0MQ_3Ry0aHJlY6SEzLm2ANME0vhC3-iOzSATzQ3erM8pP4AzJjCQIUQaZ7t4jDPU5HIay9qyCQh-cX1aJyvuah3_" 
            alt="Hospital environment"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
        </div>

        {/* Instructions Section */}
        <section className="px-5 py-8 space-y-6 max-w-md mx-auto w-full">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/5 rounded-lg text-primary">
              <Brain size={24} />
            </div>
            <h3 className="text-xl font-bold manrope">Teste Comportamental</h3>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-4 rounded-2xl border border-outline-variant shadow-sm flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-container flex-shrink-0 flex items-center justify-center text-primary">
                <Timer size={24} />
              </div>
              <div>
                <h4 className="text-[12px] font-bold text-on-background mb-1 uppercase manrope">DURAÇÃO ESTIMADA</h4>
                <p className="text-[14px] text-on-surface-variant leading-tight">Aproximadamente 15 minutos. Reserve um momento sem interrupções.</p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white p-4 rounded-2xl border border-outline-variant shadow-sm flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-container flex-shrink-0 flex items-center justify-center text-primary">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <h4 className="text-[12px] font-bold text-on-background mb-1 uppercase manrope">SEJA VOCÊ MESMO</h4>
                <p className="text-[14px] text-on-surface-variant leading-tight">Não existem respostas certas ou erradas. Responda com sinceridade.</p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white p-4 rounded-2xl border border-outline-variant shadow-sm flex gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-surface-container flex-shrink-0 flex items-center justify-center text-primary">
                <Zap size={24} />
              </div>
              <div>
                <h4 className="text-[12px] font-bold text-on-background mb-1 uppercase manrope">RESPOSTAS RÁPIDAS</h4>
                <p className="text-[14px] text-on-surface-variant leading-tight">Siga sua primeira intuição. Ela costuma refletir seu perfil real.</p>
              </div>
            </motion.div>
          </div>

          {/* Disclaimer */}
          <div className="p-4 rounded-2xl bg-surface-container-low border border-dashed border-outline-variant mt-4">
            <p className="text-[13px] text-on-surface-variant text-center italic">
              Ao iniciar, você concorda com o processamento de seus dados para fins de recrutamento conforme nossa política de privacidade.
            </p>
          </div>
        </section>

        {/* Bottom Action Area */}
        <div className="mt-auto p-5 bg-white border-t border-outline-variant sticky bottom-0">
          <div className="max-w-md mx-auto">
            <Link href="/quiz">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-primary hover:bg-primary-container text-white font-bold text-lg py-4 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 manrope"
              >
                Iniciar Teste
                <ArrowRight size={20} />
              </motion.button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
