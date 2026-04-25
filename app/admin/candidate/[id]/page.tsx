'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  Bell,
  Star,
  Zap,
  MapPin,
  ClipboardList,
  HandCoins,
  Brain,
  CheckCircle2,
  X,
  Stethoscope,
  GraduationCap
} from 'lucide-react';
import { motion } from 'motion/react';
import { Header } from '@/components/Layout';

export default function CandidateDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = React.use(params);
  const router = useRouter();

  const skills = [
    { label: 'Vendas e Atendimento', value: 85 },
    { label: 'Resiliência Clínica', value: 92 },
    { label: 'Proatividade Operacional', value: 78 },
    { label: 'Conhecimento Farmacológico', value: 96 },
  ];

  return (
    <div className="min-h-screen bg-surface font-sans pb-32">
      <header className="bg-white border-b border-outline-variant flex justify-between items-center w-full px-5 py-3 h-16 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => router.back()}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors"
          >
            <ArrowLeft size={24} className="text-on-surface" />
          </button>
          <div className="flex flex-col">
            <h1 className="font-bold text-lg text-blue-800 manrope">Detalhes do Candidato</h1>
          </div>
        </div>
        <button className="p-2 text-outline hover:bg-surface-container rounded-full transition-colors">
          <Bell size={24} />
        </button>
      </header>

      <main className="max-w-md mx-auto px-5 pt-8 space-y-6">
        {/* Profile Card */}
        <section className="bg-white rounded-2xl border border-outline-variant p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4">
            <div className="bg-secondary-container text-on-secondary-container px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm border border-secondary/20">
              <Zap size={16} fill="currentColor" />
              <span className="font-black text-[11px] manrope tracking-wider">92% MATCH</span>
            </div>
          </div>

          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="w-28 h-28 rounded-full border-4 border-white shadow-xl overflow-hidden bg-surface-container ring-1 ring-outline-variant">
                <Image 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCiT5k2mO6yI_lmT4l3_0iEHA4jN1oj59dBk7zs1sAsBfP81DmvRggPCe5VRksgkKgBE8aZwOhQ7dZ24RDO7PxfTDc1J_ur_F6Zvo8Gzw_ZCcguAdCYVgxz_BLkcdpK9NZUitbq5lE6SaJeIQstt7fmJeuN94LhfaMubPiC6bA0Zd2UxauKL9lxlFZ_CcJBnYQbdceC7r6vYO2oNQrSPp4Pb0-IUL7TcS3L7qbfA3kLxK4VAFNjaMHHNw8pCYjRbt_M3Achx3-r_5wF" 
                  alt="Candidate Image"
                  width={112}
                  height={112}
                  className="w-full h-full object-cover"
                />
              </div>
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -bottom-1 -right-1 bg-primary p-1.5 rounded-full border-4 border-white shadow-lg text-white"
              >
                <CheckCircle2 size={16} />
              </motion.div>
            </div>
            
            <div className="text-center">
              <h2 className="text-2xl font-black manrope text-on-surface">Dr. Ricardo Oliveira</h2>
              <p className="text-sm font-medium text-outline flex items-center justify-center gap-1.5 mt-1">
                <MapPin size={16} className="text-primary" /> São Paulo, SP • 8 anos exp.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-surface-container-low p-3 rounded-xl flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg shadow-sm text-primary">
                <Stethoscope size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest manrope">Cargo</p>
                <p className="text-xs font-bold manrope truncate">Farmacêutico Sênior</p>
              </div>
            </div>
            <div className="bg-surface-container-low p-3 rounded-xl flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg shadow-sm text-primary">
                <HandCoins size={20} />
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] font-bold text-outline uppercase tracking-widest manrope">Pretensão</p>
                <p className="text-xs font-bold manrope truncate">R$ 8.500/mês</p>
              </div>
            </div>
          </div>
        </section>

        {/* Competencies Section */}
        <section className="bg-white rounded-2xl border border-outline-variant p-6 shadow-sm space-y-6">
          <h3 className="text-xl font-bold manrope text-on-surface border-l-4 border-primary pl-4">Avaliação de Competências</h3>
          
          <div className="space-y-6 py-2">
            {skills.map((skill) => (
              <div key={skill.label} className="space-y-2">
                <div className="flex justify-between items-center px-1">
                  <span className="text-sm font-bold text-on-surface manrope">{skill.label}</span>
                  <span className="text-sm font-black text-primary manrope">{skill.value}/100</span>
                </div>
                <div className="w-full bg-surface-container-highest h-2.5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.value}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="bg-primary h-full rounded-full" 
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Analysis Section */}
        <section className="bg-surface-container-low rounded-2xl border border-outline-variant p-6 space-y-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Brain size={20} />
            </div>
            <h3 className="text-[11px] font-black text-on-surface uppercase tracking-widest manrope">Análise do Consultor</h3>
          </div>
          
          <div className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-primary/30 italic">
            <p className="text-[14px] text-on-surface-variant leading-relaxed font-serif">
              "O candidato demonstra um domínio técnico excepcional acima da média do mercado. Durante a simulação de conflito, apresentou alta resiliência e capacidade de negociação. É ideal para unidades de alto fluxo onde a precisão técnica e o atendimento humanizado precisam coexistir sob pressão."
            </p>
            <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
              <div className="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-[10px] text-white font-black manrope">NH</div>
              <span className="text-[11px] font-bold text-outline uppercase tracking-wider manrope">Análise por: Consultoria Novo Horizonte</span>
            </div>
          </div>
        </section>

        {/* Credentials Grid */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm flex flex-col items-center text-center gap-2">
            <div className="p-3 bg-secondary/5 text-secondary rounded-full">
              <CheckCircle2 size={32} />
            </div>
            <p className="text-sm font-bold text-on-surface manrope">CRF Ativo</p>
            <p className="text-xs text-outline font-medium tracking-wide">Verificado</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm flex flex-col items-center text-center gap-2">
            <div className="p-3 bg-primary-fixed text-primary rounded-full">
              <GraduationCap size={32} />
            </div>
            <p className="text-sm font-bold text-on-surface manrope">Pós-Graduação</p>
            <p className="text-xs text-outline font-medium tracking-wide">Farmácia Clínica</p>
          </div>
        </section>
      </main>

      {/* Action Footer */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-outline-variant px-5 h-28 flex flex-col justify-center gap-4 shadow-[0_-8px_30px_rgb(0,0,0,0.04)]">
        <div className="flex gap-4 w-full">
          <button className="flex-1 bg-surface-container-high text-error font-bold py-4 rounded-xl border border-error/10 flex items-center justify-center gap-2 active:scale-95 transition-transform manrope text-xs tracking-widest uppercase">
            <X size={18} />
            Reprovar
          </button>
          <button className="flex-[1.8] bg-primary text-white font-bold py-4 rounded-xl shadow-xl flex items-center justify-center gap-2 active:scale-95 transition-transform manrope text-xs tracking-widest uppercase hover:brightness-110">
            <CheckCircle2 size={18} />
            Aprovar para Entrevista
          </button>
        </div>
      </nav>
    </div>
  );
}
