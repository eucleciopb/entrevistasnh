'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  ArrowRight, 
  Wallet, 
  Clock, 
  CheckCircle2, 
  AlertTriangle,
  Calendar,
  ShieldCheck,
  ArrowLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from '@/components/Layout';

export default function ConfirmationPage() {
  const router = useRouter();
  const [candidate, setCandidate] = useState<any>(null);
  const [salaryAgreement, setSalaryAgreement] = useState<boolean | null>(null);
  const [availability, setAvailability] = useState<string>('');
  const [conditionsAccepted, setConditionsAccepted] = useState(false);

  useEffect(() => {
    const draft = localStorage.getItem('candidate_draft');
    if (!draft) {
      router.push('/');
      return;
    }
    setCandidate(JSON.parse(draft));
  }, [router]);

  if (!candidate) return null;

  const isBalconista = candidate.vacancy === 'balconista';
  const salaryValue = isBalconista ? 'R$ 2.756,00 + comissões' : 'R$ 1.609,00 + comissões';
  const vacancyTitle = isBalconista ? 'Balconista' : 'Caixa / Perfumista';

  const handleContinue = () => {
    if (salaryAgreement === true && availability && conditionsAccepted) {
      const updatedDraft = {
        ...candidate,
        salary_presented: salaryValue,
        salary_accepted: true,
        availability_horary: availability,
        conditions_accepted: true,
        acceptance_timestamp: new Date().toISOString()
      };
      localStorage.setItem('candidate_draft', JSON.stringify(updatedDraft));
      router.push('/welcome');
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow w-full max-w-2xl mx-auto px-5 py-8 pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="text-center">
            <h1 className="text-2xl font-black text-on-surface manrope leading-tight">
              Olá, <span className="text-primary">{candidate.firstName}</span>!
            </h1>
            <p className="text-on-surface-variant mt-2 font-medium">
              Antes de iniciar o teste, confirme as informações da vaga selecionada.
            </p>
          </div>

          {/* Seção Salário */}
          <section className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-4 border-b border-outline-variant pb-4">
              <div className="bg-green-50 p-2.5 rounded-xl text-green-700">
                <Wallet size={24} />
              </div>
              <div>
                <h2 className="text-[11px] font-black text-outline uppercase tracking-wider manrope">Condições Salariais</h2>
                <p className="text-lg font-bold text-on-surface manrope">{vacancyTitle}</p>
              </div>
            </div>

            <div className="p-4 bg-surface-container-low rounded-xl">
              <p className="text-sm text-on-surface-variant font-medium">Salário base:</p>
              <p className="text-xl font-black text-secondary manrope">{salaryValue}</p>
            </div>

            <div className="space-y-3">
              <p className="text-[13px] font-bold text-on-surface manrope">Você está de acordo com as condições salariais desta vaga?</p>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setSalaryAgreement(true)}
                  className={`py-3 rounded-xl font-bold manrope text-sm border-2 transition-all ${
                    salaryAgreement === true 
                    ? 'border-primary bg-primary text-white' 
                    : 'border-outline-variant text-outline hover:border-primary-container'
                  }`}
                >
                  Sim, estou de acordo
                </button>
                <button
                  onClick={() => setSalaryAgreement(false)}
                  className={`py-3 rounded-xl font-bold manrope text-sm border-2 transition-all ${
                    salaryAgreement === false 
                    ? 'border-error bg-error text-white' 
                    : 'border-outline-variant text-outline hover:border-error-container'
                  }`}
                >
                  Não estou de acordo
                </button>
              </div>
            </div>

            {salaryAgreement === false && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="p-4 bg-error-container/20 border border-error/20 rounded-xl flex items-start gap-4"
              >
                <AlertTriangle className="text-error flex-shrink-0" size={24} />
                <p className="text-sm font-bold text-error leading-snug">
                  Agradecemos seu interesse. Neste momento, seguiremos apenas com candidatos alinhados às condições da vaga.
                </p>
              </motion.div>
            )}
          </section>

          {/* Seção Horário */}
          <section className="bg-white border border-outline-variant rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center gap-4 border-b border-outline-variant pb-4">
              <div className="bg-blue-50 p-2.5 rounded-xl text-blue-700">
                <Clock size={24} />
              </div>
              <div>
                <h2 className="text-[11px] font-black text-outline uppercase tracking-wider manrope">Jornada de Trabalho</h2>
                <p className="text-lg font-bold text-on-surface manrope">Horários e Escala</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-surface-container-low rounded-xl">
                <Calendar size={18} className="text-primary mb-2" />
                <p className="text-[11px] font-bold text-outline uppercase">Segunda a Sábado</p>
                <p className="font-bold text-on-surface">das 7h às 21h</p>
              </div>
              <div className="p-4 bg-surface-container-low rounded-xl">
                <Calendar size={18} className="text-secondary mb-2" />
                <p className="text-[11px] font-bold text-outline uppercase">Domingos</p>
                <p className="font-bold text-on-surface">das 8h às 15h</p>
              </div>
            </div>

            <p className="text-[13px] text-on-surface-variant leading-relaxed">
              A jornada de trabalho é de <b>8 horas por dia</b>, com escala de folga incluindo um final de semana sim e outro não.
            </p>

            <div className="space-y-3">
              <p className="text-[13px] font-bold text-on-surface manrope">Qual sua disponibilidade de horário?</p>
              <div className="space-y-2">
                {[
                  { value: 'Manhã / tarde', label: 'Manhã / tarde' },
                  { value: 'Tarde / noite', label: 'Tarde / noite' },
                  { value: 'Tenho boa flexibilidade para atuar conforme a escala da loja', label: 'Flexibilidade Total (Escala da Loja)' }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setAvailability(opt.value)}
                    className={`w-full p-4 rounded-xl font-bold manrope text-sm text-left border-2 transition-all flex items-center justify-between ${
                      availability === opt.value 
                      ? 'border-primary bg-primary/5 text-primary' 
                      : 'border-outline-variant text-outline hover:border-primary-container'
                    }`}
                  >
                    {opt.label}
                    {availability === opt.value && <CheckCircle2 size={20} />}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Aceite Final */}
          <section className="bg-surface-container-low p-6 rounded-2xl">
            <label className="flex items-start gap-4 cursor-pointer group">
              <div className="relative mt-1">
                <input 
                  type="checkbox" 
                  checked={conditionsAccepted}
                  onChange={(e) => setConditionsAccepted(e.target.checked)}
                  className="peer sr-only" 
                />
                <div className="w-6 h-6 border-2 border-outline rounded-md peer-checked:border-primary peer-checked:bg-primary transition-all group-hover:scale-110 flex items-center justify-center">
                  <CheckCircle2 size={16} className="text-white scale-0 peer-checked:scale-100 transition-transform" />
                </div>
              </div>
              <p className="text-[13px] font-bold text-on-surface-variant group-hover:text-on-surface transition-colors leading-snug">
                Confirmo que li e estou ciente das condições da vaga, salário, jornada e escala de trabalho.
              </p>
            </label>
          </section>
        </motion.div>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white border-t border-outline-variant px-5 py-4 flex gap-4 justify-between items-center z-40">
        <button 
          onClick={() => router.back()}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary font-bold rounded-xl hover:bg-primary/5 transition-all active:scale-95 manrope text-sm"
        >
          <ArrowLeft size={18} />
          Voltar
        </button>
        <button 
          disabled={!salaryAgreement || !availability || !conditionsAccepted}
          onClick={handleContinue}
          className={`flex-[2] flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-xl shadow-md transition-all active:scale-95 manrope text-sm ${
            salaryAgreement && availability && conditionsAccepted
            ? 'bg-primary text-white hover:bg-primary-container' 
            : 'bg-surface-container-highest text-outline cursor-not-allowed opacity-50'
          }`}
        >
          Continuar para o teste
          <ArrowRight size={18} />
        </button>
      </footer>
    </div>
  );
}
