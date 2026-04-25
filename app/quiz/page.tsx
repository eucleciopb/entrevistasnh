'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Timer,
  Pill,
  MessageCircle,
  ShoppingBag,
  Users,
  Zap,
  Target,
  Brain,
  Info
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from '@/components/Layout';

import { QUESTIONS } from '@/lib/questions';

export default function QuizPage() {
  const router = useRouter();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState<any[]>([]);

  const currentQuestion = QUESTIONS[currentIdx];

  useEffect(() => {
    const shuffleArray = (array: any[]) => {
      const newArr = [...array];
      for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
      }
      return newArr;
    };
    setShuffledOptions(shuffleArray(currentQuestion.options));
  }, [currentIdx]);

  const handleNext = async () => {
    if (selectedOption === null) return;

    const newScores = [...scores];
    newScores[currentIdx] = shuffledOptions[selectedOption].points;
    setScores(newScores);

    if (currentIdx < QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
    } else {
      setIsSubmitting(true);
      try {
        const totalScore = newScores.reduce((a, b) => a + b, 0);
        let profile = '';
        if (totalScore >= 25) profile = 'Alto potencial para atendimento e vendas';
        else if (totalScore >= 19) profile = 'Bom potencial, pode ser desenvolvido';
        else if (totalScore >= 13) profile = 'Perfil mais operacional/reservado';
        else profile = 'Baixa aderência inicial para vendas e atendimento';

        const draftStr = localStorage.getItem('candidate_draft');
        if (!draftStr) {
          throw new Error('Dados do seu cadastro não foram encontrados. Por favor, reinicie o processo.');
        }

        const draft = JSON.parse(draftStr);
        
        console.log('Iniciando submissão para Supabase...', { 
          name: draft.firstName, 
          phone: draft.phone,
          score: totalScore 
        });

        // Prepare data for Supabase
        const payload: any = {
          first_name: draft.firstName || 'Candidato',
          last_name: draft.lastName || 'Sem Sobrenome',
          phone: draft.phone || '00000000000',
          birth_date: draft.birthDate || null,
          age: draft.age ? parseInt(draft.age) : null,
          vacancy: draft.vacancy || 'caixa',
          salary_presented: draft.salary_presented || null,
          salary_accepted: draft.salary_accepted || false,
          availability_horary: draft.availability_horary || null,
          conditions_accepted: draft.conditions_accepted || false,
          acceptance_timestamp: draft.acceptance_timestamp || new Date().toISOString(),
          total_score: totalScore,
          profile: profile,
          responses: newScores,
          photo_url: draft.photo_url || null,
          motivation: draft.motivation || null,
          status: 'pending'
        };

        console.log('Enviando payload para Supabase:', payload);

        const { error } = await supabase
          .from('candidates')
          .insert([payload]);

        if (error) {
          console.error('Erro retornado pelo Supabase:', {
            msg: error.message,
            code: error.code,
            details: error.details,
            hint: error.hint
          });
          
          if (error.code === '42703') {
            throw new Error(`Erro de coluna inexistente no banco de dados. Algumas informações novas podem não estar configuradas no Supabase. Detalhes: ${error.message}`);
          }
          
          if (error.code === 'PGRST205') {
            throw new Error(`A tabela 'candidates' não foi encontrada no banco de dados. Certifique-se de executar o script SQL de migração no seu painel do Supabase.`);
          }
          
          if (error.code === '23505') {
            alert('Você já se cadastrou para esta vaga com este número de telefone!');
            router.push('/');
            return;
          }
          throw new Error(`Falha no Supabase [${error.code}]: ${error.message}`);
        }

        console.log('Submissão bem-sucedida!');
        localStorage.removeItem('candidate_draft');
        router.push('/success');
      } catch (error: any) {
        console.error('Exceção capturada na submissão:', error);
        let errorMsg = 'Erro desconhecido';
        if (error instanceof Error) errorMsg = error.message;
        else if (typeof error === 'object' && error !== null) {
          errorMsg = error.message || JSON.stringify(error);
        } else {
          errorMsg = String(error);
        }
        
        alert('Erro ao processar sua candidatura: ' + errorMsg);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleBack = () => {
    if (currentIdx > 0) {
      setCurrentIdx(currentIdx - 1);
      setSelectedOption(null); 
    } else {
      router.back();
    }
  };

  const progress = ((currentIdx + 1) / QUESTIONS.length) * 100;

  return (
    <div className="min-h-screen bg-surface flex flex-col font-sans">
      <Header />
      
      <main className="flex-grow w-full max-w-2xl mx-auto px-5 py-6 pb-32">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[12px] font-bold text-primary uppercase manrope tracking-wider">
              Módulo Comportamental
            </span>
            <span className="text-[12px] font-bold text-outline uppercase manrope">
              Questão {currentIdx + 1} de {QUESTIONS.length}
            </span>
          </div>
          <div className="w-full h-2.5 bg-surface-container-high rounded-full overflow-hidden">
            <motion.div 
              initial={false}
              animate={{ width: `${progress}%` }}
              className="h-full bg-secondary transition-all duration-500"
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.section 
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="bg-white border border-outline-variant p-6 rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-start gap-4 mb-6">
                <div className="mt-1 bg-primary-fixed p-2.5 rounded-xl text-primary">
                  <currentQuestion.icon size={24} />
                </div>
                <div>
                  <h2 className="text-[12px] font-black text-primary uppercase tracking-widest manrope mb-1">
                    {currentQuestion.category}
                  </h2>
                  <h3 className="text-xl font-bold text-on-surface manrope leading-tight">
                    {currentQuestion.question}
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                {shuffledOptions.map((opt, idx) => (
                  <button
                    key={idx}
                    disabled={isSubmitting}
                    onClick={() => setSelectedOption(idx)}
                    className={`w-full flex items-center p-4 border rounded-xl cursor-pointer transition-all duration-200 group relative ${
                      selectedOption === idx 
                      ? 'border-primary bg-primary/5 ring-1 ring-primary' 
                      : 'border-outline-variant hover:bg-surface-container-low hover:border-primary-container'
                    } ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <div className={`w-6 h-6 rounded-full border-2 flex-shrink-0 mr-4 flex items-center justify-center transition-colors ${
                      selectedOption === idx ? 'border-primary' : 'border-outline group-hover:border-primary'
                    }`}>
                      {selectedOption === idx && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-3 h-3 bg-primary rounded-full"
                        />
                      )}
                    </div>
                    <span className={`text-[15px] text-left leading-snug ${
                      selectedOption === idx ? 'text-on-surface font-semibold' : 'text-on-surface-variant'
                    }`}>
                      {opt.text}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface-container-low p-4 rounded-2xl flex items-center gap-4">
                <div className="p-2 bg-white rounded-lg shadow-sm text-secondary">
                  <ShieldCheck size={20} />
                </div>
                <div className="overflow-hidden">
                  <p className="text-[11px] font-bold text-on-surface-variant uppercase manrope tracking-wider truncate">Critério Avaliado</p>
                  <p className="text-[14px] text-on-surface font-bold truncate">{currentQuestion.category}</p>
                </div>
              </div>
              <div className="bg-surface-container-low p-4 rounded-2xl flex items-center gap-4">
                <div className="p-2 bg-white rounded-lg shadow-sm text-[#5c3800]">
                  <Timer size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-on-surface-variant uppercase manrope tracking-wider">Tempo Estimado</p>
                  <p className="text-[14px] text-on-surface font-bold">15 segundos</p>
                </div>
              </div>
            </div>
          </motion.section>
        </AnimatePresence>
      </main>

      <footer className="fixed bottom-0 left-0 w-full bg-white border-t border-outline-variant px-5 py-4 flex gap-4 justify-between items-center z-40">
        <button 
          disabled={isSubmitting}
          onClick={handleBack}
          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border border-primary text-primary font-bold rounded-xl hover:bg-primary/5 transition-all active:scale-95 manrope text-sm disabled:opacity-50"
        >
          <ArrowLeft size={18} />
          {currentIdx === 0 ? 'Voltar' : 'Anterior'}
        </button>
        <button 
          disabled={selectedOption === null || isSubmitting}
          onClick={handleNext}
          className={`flex-[2] flex items-center justify-center gap-2 px-6 py-3 font-bold rounded-xl shadow-md transition-all active:scale-95 manrope text-sm ${
            selectedOption !== null && !isSubmitting
            ? 'bg-primary text-white hover:bg-primary-container' 
            : 'bg-surface-container-highest text-outline cursor-not-allowed'
          }`}
        >
          {isSubmitting ? 'Enviando...' : (currentIdx === QUESTIONS.length - 1 ? 'Finalizar Teste' : 'Próxima Questão')}
          <ArrowRight size={18} />
        </button>
      </footer>

      <div className="fixed inset-0 -z-10 opacity-5 pointer-events-none">
        <Image 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbWz7-aZVlupn4WD5M5VCUzrRHB3RD-nDVUiz5WnA21HSrEx1K5KgFo0su3FpMM-exbEDvtAf3Pjmp18ZT17olHnPwtGLDzBiOzd5cTmfSSrz4ejmbPg_i_r1yttEllIciyP8yuhZOe5_sbGzkDOuXDfP6-Dwv0dBeSUBeZH4WBBMDQNNOm0hISNKqumvNOWvhWJ680fgI8unzk-pzMO66Gv8QCCGsORlq4hfPsMDdlaebyrZ0Hg6AK1w7P6BzUSH6wa3ox9TZQtBi" 
          alt="Background pattern"
          fill
          className="object-cover grayscale"
        />
      </div>
    </div>
  );
}
