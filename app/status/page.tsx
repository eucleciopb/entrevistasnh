'use client';

import React, { useState } from 'react';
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
  Stethoscope,
  Search,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Header, BottomNav } from '@/components/Layout';
import { supabase } from '@/lib/supabase';

export default function StatusPage() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [candidate, setCandidate] = useState<any>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return;

    setLoading(true);
    setSearched(true);
    try {
      const { data, error } = await supabase
        .from('candidates')
        .select('*')
        .eq('phone', phone)
        .order('created_at', { ascending: false })
        .limit(1);

      if (error) throw error;
      setCandidate(data?.[0] || null);
    } catch (err) {
      console.error('Erro ao buscar status:', err);
      alert('Ocorreu um erro ao buscar sua candidatura.');
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { id: 1, label: 'Envio do Currículo', date: candidate ? new Date(candidate.created_at).toLocaleDateString('pt-BR') : '--', status: 'completed' },
    { id: 2, label: 'Análise técnica e Score', date: candidate ? 'Concluído' : '--', status: candidate ? 'completed' : 'pending' },
    { id: 3, label: 'Retorno da Seleção', date: candidate?.status !== 'pending' ? 'Definido' : 'Em análise', status: candidate?.status !== 'pending' ? 'completed' : 'current' },
  ];

  return (
    <div className="min-h-screen bg-surface font-sans pb-32">
      <header className="fixed top-0 left-0 w-full z-50 flex items-center px-5 h-16 bg-white border-b border-outline-variant shadow-sm backdrop-blur-md bg-white/80">
        <div className="flex items-center gap-4 w-full">
          <Link href="/" className="p-2 hover:bg-surface-container rounded-full transition-colors text-primary">
            <ArrowLeft size={24} />
          </Link>
          <div className="flex flex-col">
            <span className="text-xl font-black text-on-surface leading-none manrope">Novo Horizonte</span>
            <h1 className="font-bold text-sm tracking-tight text-primary manrope uppercase">Acompanhar Inscrição</h1>
          </div>
        </div>
      </header>
      
      <main className="pt-24 px-5 max-w-2xl mx-auto space-y-6">
        {!candidate && !loading && (
          <motion.section 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-outline-variant rounded-3xl p-8 shadow-sm text-center"
          >
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search size={32} />
            </div>
            <h2 className="text-2xl font-black text-on-surface manrope mb-2">Consulte sua vaga</h2>
            <p className="text-on-surface-variant text-sm mb-8 max-w-[280px] mx-auto font-medium">
              Digite seu celular cadastrado no momento da inscrição para acompanhar o status.
            </p>
            
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <input 
                  type="tel"
                  placeholder="Seu Celular (Apenas números)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-surface border-2 border-outline-variant rounded-2xl px-6 py-4 text-center text-lg font-bold text-on-surface outline-none focus:border-primary transition-all manrope"
                />
              </div>
              <button 
                type="submit"
                disabled={!phone}
                className="w-full bg-primary text-white py-4 rounded-2xl font-bold manrope shadow-lg hover:brightness-110 active:scale-95 transition-all text-xs tracking-[0.2em] uppercase disabled:opacity-50"
              >
                {searched ? 'Consultar Novamente' : 'Buscar Inscrição'}
              </button>
            </form>

            {searched && !candidate && (
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }}
                className="mt-6 text-red-500 text-sm font-bold manrope"
              >
                Nenhuma inscrição encontrada para este número.
              </motion.p>
            )}
          </motion.section>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="text-primary animate-spin" size={48} />
            <p className="text-on-surface-variant font-bold manrope animate-pulse">Buscando currículo...</p>
          </div>
        )}

        {candidate && !loading && (
          <AnimatePresence mode="wait">
            <motion.div 
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Job Context Card */}
              <section className="bg-white border border-outline-variant rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-surface-container-highest flex items-center justify-center text-primary">
                    {candidate.photo_url ? (
                      <div className="w-full h-full relative rounded-xl overflow-hidden">
                        <Image src={candidate.photo_url} alt="Foto" fill className="object-cover" />
                      </div>
                    ) : (
                      <Stethoscope size={28} />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-center">
                      <h2 className="text-lg font-bold text-on-surface manrope">{candidate.vacancy}</h2>
                      <button onClick={() => setCandidate(null)} className="text-[10px] font-bold text-primary uppercase tracking-widest bg-primary/5 px-2 py-1 rounded-lg">Trocar</button>
                    </div>
                    <p className="text-[13px] text-on-surface-variant font-medium">Novo Horizonte - Alumínio SP</p>
                  </div>
                </div>
              </section>

              {/* State: Approved Banner */}
              {candidate.status === 'approved' && (
                <motion.article 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-secondary-container text-on-secondary-container border border-secondary/20 rounded-3xl p-8 shadow-sm text-center flex flex-col items-center gap-4 border-2 border-dashed"
                >
                  <div className="w-20 h-20 bg-white text-secondary rounded-full flex items-center justify-center shadow-lg mb-2 ring-8 ring-secondary/5">
                    <CheckCircle2 size={48} strokeWidth={2.5} />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-black text-secondary manrope uppercase tracking-tight">Parabéns!</h3>
                    <p className="text-secondary font-bold max-w-[280px] mx-auto text-[15px] leading-relaxed manrope">
                      Você foi pré-selecionado(a). Em breve entraremos em contato.
                    </p>
                  </div>
                </motion.article>
              )}

              {/* State: Rejected */}
              {candidate.status === 'rejected' && (
                <motion.article 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white border border-outline-variant rounded-3xl p-8 shadow-sm text-center flex flex-col items-center gap-4 text-outline"
                >
                  <div className="w-16 h-16 bg-surface-container-highest text-outline rounded-full flex items-center justify-center">
                    <XCircle size={32} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold manrope">Que pena, não foi dessa vez.</h3>
                    <p className="text-sm text-on-surface-variant max-w-[240px] mx-auto leading-tight font-medium">
                      Agradecemos seu interesse! Manteremos seu currículo em nosso banco de talentos para futuras oportunidades.
                    </p>
                  </div>
                </motion.article>
              )}

              {/* State: Pending */}
              {candidate.status === 'pending' && (
                <motion.article 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-primary/5 border border-primary/20 rounded-3xl p-8 shadow-sm text-center flex flex-col items-center gap-4 text-primary"
                >
                  <div className="w-16 h-16 bg-white text-primary rounded-full flex items-center justify-center shadow-sm">
                    <Clock size={32} className="animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold manrope">Candidatura em Análise</h3>
                    <p className="text-sm text-primary/80 max-w-[240px] mx-auto leading-tight font-medium">
                      Estamos analisando seu perfil. Fique de olho no seu celular para contatos.
                    </p>
                  </div>
                </motion.article>
              )}

              {/* Progress Stepper */}
              <section className="bg-white border border-outline-variant rounded-3xl p-8 shadow-sm overflow-hidden">
                <h4 className="text-[11px] font-bold text-outline uppercase tracking-[0.2em] mb-8 manrope">Status do Processo</h4>
                <div className="space-y-0 relative">
                  {steps.map((step, idx) => (
                    <div key={step.id} className="relative pl-10 pb-8 last:pb-0">
                      {idx !== steps.length - 1 && (
                        <div className={`absolute left-[11px] top-7 w-0.5 h-full ${
                          step.status === 'completed' ? 'bg-secondary' : 'bg-outline-variant'
                        }`} />
                      )}
                      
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
                <div className="p-2 bg-primary/10 text-primary rounded-xl">
                  <Info size={24} />
                </div>
                <p className="text-sm text-on-surface-variant font-medium leading-relaxed">
                  As atualizações de status ocorrem conforme a evolução do processo de seleção interno.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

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
