'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Badge, 
  Phone, 
  ArrowRight,
  ChevronRight,
  HandCoins,
  Stethoscope,
  ClipboardCheck,
  Camera,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Header, BottomNav } from '@/components/Layout';
import { supabase } from '@/lib/supabase';

export default function RegisterPage() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    birthDate: '',
    age: '',
    motivation: '',
    vacancy: '' as 'caixa' | 'balconista' | ''
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [availableVacancies, setAvailableVacancies] = useState<any[]>([]);

  useEffect(() => {
    const fetchOpenVacancies = async () => {
      const { data, error } = await supabase
        .from('vacancies')
        .select('*')
        .eq('status', 'open')
        .order('title');
      if (error) console.error('Error fetching vacancies:', error);
      else setAvailableVacancies(data || []);
    };
    fetchOpenVacancies();
  }, []);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('A foto deve ter no máximo 5MB');
        return;
      }
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.vacancy) {
      alert('Por favor, selecione uma vaga.');
      return;
    }
    if (!photo) {
      alert('Por favor, anexe uma foto de identificação.');
      return;
    }

    try {
      setIsUploading(true);
      
      // 1. Upload photo to Supabase Storage
      const fileExt = photo.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `candidate-photos/${fileName}`;

      const { error: uploadError, data: uploadData } = await supabase.storage
        .from('documents') // Reusing documents bucket or assuming bucket 'photos' exists
        .upload(filePath, photo);

      if (uploadError) {
        // If 'documents' bucket doesn't exist, this might fail. 
        // I'll try to use a bucket that is likely to exist or tell user to create it.
        throw uploadError;
      }

      // 2. Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('documents')
        .getPublicUrl(filePath);

      // 3. Save draft with photo URL
      localStorage.setItem('candidate_draft', JSON.stringify({
        ...formData,
        photo_url: publicUrl
      }));

      router.push('/confirmation');
    } catch (err: any) {
      console.error('Upload error:', err);
      alert(`Erro ao fazer upload da foto: ${err.message || 'Verifique se o bucket "documents" existe no Supabase Storage.'}`);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <Header />
      
      <main className="max-w-md mx-auto px-5 py-8 pb-32">
        {/* Branding Section */}
        <section className="mb-8 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block p-4 bg-white border border-outline-variant rounded-full mb-4 shadow-sm"
          >
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCIcss-Fedjfh0paPmr9tXb0hJqXnpxAk5tBs--K24ZxmqAbGOmAZ76gnvP4nBVaQ1srNICtyK9_LE6lBB5fWOv2xmvUyhIv4BL_E6QB5LqrkPtxGJD2w8haXGTuucuAknqla1MsjyFyR-OcL98P9igs8slLcK00pm_Toig4xYMvQOvjWtGcCUekNq47q4kJxkNkkBbFXBwhv3Luo5LDx0MNIggWAhvufVivZLsx4-gvLagWMBCijfh2IQpkt_iBRdkPPlCA67eq_U" 
              alt="Logo"
              width={64}
              height={64}
              className="object-contain"
            />
          </motion.div>
          <h1 className="text-3xl font-bold manrope text-primary mb-1">Cadastro Inicial</h1>
          <p className="text-on-surface-variant">Junte-se à nossa equipe farmacêutica</p>
        </section>

        {/* Progress Dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="h-1.5 w-12 bg-primary rounded-full transition-all"></div>
          <div className="h-1.5 w-12 bg-surface-container-highest rounded-full"></div>
          <div className="h-1.5 w-12 bg-surface-container-highest rounded-full"></div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 border border-outline-variant rounded-2xl shadow-sm">
          <div className="space-y-4">
            {/* First Name */}
            <div className="space-y-1">
              <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Primeiro Nome</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={20} />
                <input 
                  required
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  placeholder="Ex: Maria"
                  className="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                  type="text"
                />
              </div>
            </div>

            {/* Last Name */}
            <div className="space-y-1">
              <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Sobrenome</label>
              <div className="relative">
                <Badge className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={20} />
                <input 
                  required
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  placeholder="Ex: Silva"
                  className="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                  type="text"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-1">
              <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Telefone</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" size={20} />
                <input 
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="(00) 00000-0000"
                  className="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                  type="tel"
                />
              </div>
            </div>

            {/* Date & Age */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Nascimento</label>
                <input 
                  required
                  value={formData.birthDate}
                  onChange={(e) => setFormData({...formData, birthDate: e.target.value})}
                  className="w-full px-3 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none text-sm"
                  type="date"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Idade</label>
                <input 
                  value={formData.age}
                  onChange={(e) => setFormData({...formData, age: e.target.value})}
                  placeholder="--"
                  className="w-full px-3 py-3 bg-surface border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all outline-none"
                  type="number"
                />
              </div>
            </div>

            {/* Photo Upload */}
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Foto de Identificação (Obrigatório)</label>
              <div 
                onClick={() => document.getElementById('photo-upload')?.click()}
                className={`relative h-40 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden ${
                  photoPreview ? 'border-primary ring-2 ring-primary/10' : 'border-outline-variant hover:border-primary/50 bg-surface'
                }`}
              >
                {photoPreview ? (
                  <>
                    <Image 
                      src={photoPreview} 
                      alt="Preview" 
                      fill 
                      className="object-cover" 
                    />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <p className="text-white font-bold text-xs manrope uppercase tracking-wider">Alterar Foto</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary mb-2">
                      <Camera size={24} />
                    </div>
                    <p className="text-xs font-bold text-on-surface manrope">Toque para anexar foto</p>
                    <p className="text-[10px] text-outline manrope uppercase tracking-tighter mt-1">PNG, JPG ou JPEG (MÁX. 5MB)</p>
                  </>
                )}
                <input 
                  id="photo-upload"
                  type="file" 
                  accept="image/*" 
                  capture="user"
                  onChange={handlePhotoChange}
                  className="hidden" 
                />
              </div>
            </div>

            {/* Motivation Field */}
            <div className="space-y-2">
              <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Por que você quer essa vaga?</label>
              <textarea 
                required
                placeholder="Conte-nos um pouco sobre sua motivação e o que você busca na Novo Horizonte..."
                value={formData.motivation}
                onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                className="w-full bg-surface border border-outline-variant rounded-2xl px-6 py-4 text-on-surface outline-none focus:ring-2 focus:ring-primary min-h-[120px] resize-none manrope text-sm transition-all shadow-sm"
              />
            </div>

            {/* Job Selection */}
            <div className="space-y-4">
              <label className="text-[12px] font-bold text-on-surface-variant ml-1 uppercase manrope">Vaga de Interesse</label>
              <div className="flex flex-col gap-3">
                {availableVacancies.length === 0 ? (
                  <div className="p-8 border-2 border-dashed border-outline-variant rounded-2xl text-center">
                    <p className="text-sm font-medium text-outline manrope italic">Buscando vagas...</p>
                  </div>
                ) : (
                  availableVacancies.map((vaga) => (
                    <button
                      key={vaga.slug}
                      type="button"
                      onClick={() => setFormData({...formData, vacancy: vaga.slug as any})}
                      className={`flex items-center p-4 border-2 rounded-2xl transition-all text-left ${
                        formData.vacancy === vaga.slug ? 'border-primary bg-primary/5 shadow-md ring-4 ring-primary/10' : 'border-outline-variant hover:border-primary/30'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center mr-4 transition-colors ${
                        formData.vacancy === vaga.slug ? 'bg-white text-primary' : 'bg-surface-container-high text-primary'
                      }`}>
                        <Stethoscope size={24} />
                      </div>
                      <div className="flex-1">
                        <p className={`font-bold manrope ${formData.vacancy === vaga.slug ? 'text-primary' : 'text-on-surface'}`}>{vaga.title}</p>
                        <p className="text-[12px] font-bold text-primary/80 manrope">{vaga.salary}</p>
                        <p className="text-[11px] text-on-surface-variant">Farmácia Novo Horizonte - Matriz</p>
                      </div>
                      {formData.vacancy === vaga.slug && <motion.div layoutId="check" className="text-primary"><ClipboardCheck size={20} /></motion.div>}
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="pt-4">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={isUploading}
              className="w-full bg-primary text-white py-4 rounded-full font-bold manrope shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-70"
              type="submit"
            >
              {isUploading ? (
                <>
                  <Loader2 size={20} className="animate-spin" />
                  Enviando Foto...
                </>
              ) : (
                <>
                  Continuar Cadastro
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>
            <div className="text-center mt-4 flex flex-col gap-2">
              <Link href="/status" className="text-primary font-bold text-[12px] py-2 px-4 hover:bg-primary/5 rounded-lg transition-colors manrope tracking-wider">
                ACOMPANHAR CANDIDATURA
              </Link>
              
              <div className="w-full h-px bg-outline-variant my-2"></div>
              
              <Link 
                href="/admin/login"
                className="text-outline font-bold text-[11px] py-2 px-4 hover:text-primary transition-colors manrope tracking-widest uppercase"
              >
                Área do Recrutador
              </Link>
            </div>
          </div>
        </form>

        <p className="text-center mt-8 text-sm text-on-surface-variant leading-relaxed">
          Ao continuar, você concorda com nossos <br/> 
          <Link href="#" className="text-primary font-bold underline">Termos de Privacidade</Link>
        </p>
      </main>

      <BottomNav active="vagas" />
    </div>
  );
}
