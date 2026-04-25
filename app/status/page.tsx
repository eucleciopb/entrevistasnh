'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  ArrowLeft,
  Hospital,
  CheckCircle2,
  XCircle,
  FileText,
  Clock,
  Info,
  ChevronRight,
  Briefcase,
  ClipboardList,
  MessageSquare,
  User,
  Stethoscope
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Header, BottomNav } from '@/components/Layout';

export default function StatusPage() {
  const steps = [
    { id: 1, label: 'Envio do Currículo', date: '12 Out', status: 'completed' },
    { id: 2, label: 'Análise Técnica', date: '15 Out', status: 'completed' },
    { id: 3, label: 'Entrevista com RH', date: 'Aguardando agendamento', status: 'current' },
    { id: 4, label: 'Exame Admissional', date: '--', status: 'pending' },
  ];

  return (
    <div className="min-h-screen bg-surface font-sans pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-5 h-16 bg-white border-b border-outline-variant shadow-sm backdrop-blur-md bg-white/80">
        <div className="flex items-center gap-4 w-full">
          <Link href="/" className="p-2 hover:bg-surface-container rounded-full transition-colors text-blue-700">
            <ArrowLeft size={24} />
          </Link>
          <div className="flex flex-col">
            <span className="text-xl font-black text-blue-800 leading-none manrope">Novo Horizonte</span>
            <h1 className="font-bold text-sm tracking-tight text-blue-600 manrope uppercase">Status da Candidatura</h1>
          </div>
        </div>
      </header>
      
      <main className="pt-24 px-5 max-w-2xl mx-auto space-y-6">
        {/* Job Context Card */}
        <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-blue-700">
              <Stethoscope size={28} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-on-surface manrope">Farmacêutico Hospitalar</h2>
              <p className="text-[13px] text-on-surface-variant font-medium">Unidade Central • Integral</p>
            </div>
          </div>
        </section>

        {/* State: Approved Banner */}
        <motion.article 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden bg-white border border-outline-variant rounded-2xl p-8 shadow-sm text-center flex flex-col items-center gap-4"
        >
          {/* Decorative Ghost Icon */}
          <div className="absolute -top-4 -right-4 opacity-[0.03] rotate-12">
            <CheckCircle2 size={160} className="text-secondary" />
          </div>

          <div className="w-20 h-20 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center shadow-lg mb-2 ring-8 ring-secondary/5">
            <CheckCircle2 size={48} strokeWidth={2.5} />
          </div>

          <div className="space-y-2 relative">
            <h3 className="text-2xl font-bold text-secondary manrope">Candidatura Aprovada!</h3>
            <p className="text-on-surface-variant max-w-[280px] mx-auto text-sm leading-relaxed font-medium">
              Em breve entraremos em contato pelo telefone cadastrado para os próximos passos do seu processo seletivo.
            </p>
          </div>

          <div className="w-full h-px bg-outline-variant my-2"></div>
          
          <div className="w-full flex flex-col gap-3">
            <button className="w-full bg-primary text-white py-4 px-6 rounded-xl font-bold manrope hover:brightness-110 active:scale-95 transition-all text-xs tracking-widest uppercase">
              Ver detalhes da vaga
            </button>
            <button className="w-full border border-primary text-primary py-4 px-6 rounded-xl font-bold manrope hover:bg-primary/5 active:scale-95 transition-all text-xs tracking-widest uppercase">
              Atualizar currículo
            </button>
          </div>
        </motion.article>

        {/* State: Rejected (Alternative Visualization) */}
        <article className="bg-white border border-outline-variant rounded-2xl p-8 shadow-sm text-center flex flex-col items-center gap-4 opacity-50 grayscale border-dashed">
          <div className="w-16 h-16 bg-error-container text-error rounded-full flex items-center justify-center">
            <XCircle size={32} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-error manrope">Agradecemos o Interesse</h3>
            <p className="text-sm text-on-surface-variant max-w-[240px] mx-auto leading-tight">
              Manteremos seu currículo em nosso banco de talentos para futuras oportunidades.
            </p>
          </div>
          <div className="w-full bg-surface-container-highest text-on-surface-variant py-3 px-6 rounded-xl font-bold text-xs uppercase tracking-widest">
            Processo Finalizado
          </div>
        </article>

        {/* Progress Stepper */}
        <section className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm overflow-hidden">
          <h4 className="text-[11px] font-bold text-outline uppercase tracking-[0.2em] mb-8 manrope">Etapas do Processo</h4>
          <div className="space-y-0 relative">
            {steps.map((step, idx) => (
              <div key={step.id} className="relative pl-10 pb-8 last:pb-0">
                {/* Vertical Line */}
                {idx !== steps.length - 1 && (
                  <div className={`absolute left-[11px] top-7 w-0.5 h-full ${
                    step.status === 'completed' ? 'bg-secondary' : 'bg-outline-variant'
                  }`} />
                )}
                
                {/* Step Circle */}
                <div className={`absolute left-0 top-0 w-6 h-6 rounded-full flex items-center justify-center z-10 transition-colors ${
                  step.status === 'completed' 
                  ? 'bg-secondary text-white' 
                  : step.status === 'current'
                  ? 'bg-primary/10 border-2 border-primary'
                  : 'bg-white border-2 border-outline-variant'
                }`}>
                  {step.status === 'completed' ? (
                    <CheckCircle2 size={16} />
                  ) : step.status === 'current' ? (
                    <div className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
                  ) : null}
                </div>

                <div className="flex flex-col">
                  <p className={`font-bold manrope text-[15px] ${
                    step.status === 'completed' ? 'text-secondary' : step.status === 'current' ? 'text-primary' : 'text-outline'
                  }`}>
                    {step.label}
                  </p>
                  <p className="text-[12px] font-medium text-outline mt-1">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Info Banner */}
        <div className="bg-surface-container-low border border-outline-variant/30 rounded-2xl p-4 flex gap-4 items-center mb-8">
          <div className="p-2 bg-blue-50 text-blue-700 rounded-xl">
            <Info size={24} />
          </div>
          <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
            Mantenha seu perfil atualizado para aumentar suas chances em novas vagas.
          </p>
        </div>

        <div className="text-center pt-4">
          <Link 
            href="/admin/login"
            className="text-[11px] font-bold text-outline uppercase tracking-widest hover:text-primary transition-colors manrope"
          >
            Acesso Área Administrativa
          </Link>
        </div>
      </main>

      <BottomNav active="inscricoes" />
    </div>
  );
}
