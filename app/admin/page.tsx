'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Users, 
  Search, 
  Star, 
  ChevronRight,
  TrendingUp,
  AlertCircle,
  FileText,
  CheckCircle2,
  MoreVertical,
  Plus,
  ArrowRight,
  ArrowLeft,
  UserCheck,
  Stethoscope,
  RefreshCw,
  Lock,
  X
} from 'lucide-react';
import { Header } from '@/components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { QUESTIONS } from '@/lib/questions';

export default function AdminDashboard() {
  console.log('AdminDashboard Mounting...');
  const router = useRouter();
  const [currentView, setCurrentView] = useState<'dashboard' | 'candidates' | 'vacancies' | 'reports'>('dashboard');
  const [candidates, setCandidates] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [debugTimer, setDebugTimer] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVacancyFilter, setSelectedVacancyFilter] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState<any | null>(null);
  const [vacancies, setVacancies] = useState<any[]>([]);
  const [editingVacancy, setEditingVacancy] = useState<any | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    approved: 0,
    pending: 0,
    urgent: 0
  });

  const handleStatusUpdate = async (id: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('candidates')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;
      
      // Update local state
      setCandidates(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
      if (selectedCandidate?.id === id) {
        setSelectedCandidate({ ...selectedCandidate, status: newStatus });
      }
      
      // Recalculate stats
      fetchCandidates();
    } catch (err: any) {
      alert(`Erro ao atualizar status: ${err.message}`);
    }
  };

  const handleVacancyToggle = async (slug: string, currentStatus: string) => {
    const newStatus = currentStatus === 'open' ? 'closed' : 'open';
    try {
      const { error } = await supabase
        .from('vacancies')
        .update({ status: newStatus })
        .eq('slug', slug);

      if (error) throw error;
      setVacancies(prev => prev.map(v => v.slug === slug ? { ...v, status: newStatus } : v));
    } catch (err: any) {
      alert(`Erro ao atualizar vaga: ${err.message}`);
    }
  };

  const handleVacancyUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingVacancy) return;

    try {
      const { error } = await supabase
        .from('vacancies')
        .update({ 
          title: editingVacancy.title,
          salary: editingVacancy.salary 
        })
        .eq('id', editingVacancy.id);

      if (error) throw error;
      
      setVacancies(prev => prev.map(v => v.id === editingVacancy.id ? editingVacancy : v));
      setEditingVacancy(null);
      alert('Vaga atualizada com sucesso!');
    } catch (err: any) {
      alert(`Erro ao atualizar dados da vaga: ${err.message}`);
    }
  };

  const fetchVacancies = async () => {
    const { data, error } = await supabase
      .from('vacancies')
      .select('*')
      .order('title');
    if (error) console.error('Error fetching vacancies:', error);
    else setVacancies(data || []);
  };

  const fetchCandidates = async () => {
    setLoading(true);
    setErrorMsg(null);
    console.log('Admin: Iniciando fetchCandidates...');
    
    // Safety timeout: 10 seconds
    const timeoutId = setTimeout(() => {
      setLoading(prevLoading => {
        if (prevLoading) {
          console.warn('Admin: Fetch candidates timed out.');
          setErrorMsg('O banco de dados demorou muito para responder. Tente recarregar.');
          return false;
        }
        return prevLoading;
      });
    }, 12000);

    try {
      console.log('Admin: Chamando Supabase...');
      const { data, error } = await supabase
        .from('candidates')
        .select('*')
        .order('created_at', { ascending: false });

      clearTimeout(timeoutId);

      if (error) {
        console.error('Supabase Error in Admin:', error);
        if (error.code === 'PGRST205') {
          setErrorMsg('A tabela "candidates" não foi encontrada no banco de dados.');
        } else if (error.code === '42501') {
          setErrorMsg('Erro de permissão (RLS). Verifique as políticas da tabela no Supabase.');
        } else {
          setErrorMsg(`Erro do Banco de Dados: ${error.message} (${error.code})`);
        }
        setLoading(false);
        return;
      }

      console.log('Admin: Dados recebidos:', data?.length || 0, 'registros');
      setCandidates(data || []);
      
      if (data) {
        const total = data.length;
        const approved = data.filter(c => c.status === 'approved').length;
        const pending = data.filter(c => c.status === 'pending').length;
        const urgent = data.filter(c => c.total_score >= 28).length;
        setStats({ total, approved, pending, urgent });
      }
    } catch (err: any) {
      clearTimeout(timeoutId);
      console.error('Unexpected Error in Admin fetch:', err);
      setErrorMsg(`Erro inesperado ao carregar dados: ${err.message || 'Erro desconhecido'}`);
    } finally {
      setLoading(false);
      console.log('Admin: fetchCandidates concluído. Loading:', false);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setDebugTimer(t => t + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Check for admin authentication
    const isAuth = typeof window !== 'undefined' ? localStorage.getItem('admin_auth') : null;
    console.log('Admin Dashboard: isAuth check:', isAuth);
    if (isAuth !== 'true') {
      console.log('Admin Dashboard: Not authenticated, redirecting to login...');
      router.replace('/admin/login');
      return;
    }
    console.log('Admin Dashboard: Authenticated, starting fetch...');
    setIsAuthorized(true);
    fetchCandidates();
    fetchVacancies();
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    router.replace('/');
  };

  const renderCandidateTable = (data: any[]) => (
    <div className="overflow-x-auto">
      {loading ? (
        <div className="p-12 flex flex-col items-center justify-center text-outline gap-4">
          <RefreshCw size={48} className="animate-spin opacity-20" />
          <p className="font-bold manrope uppercase tracking-widest text-sm">Carregando Candidatos...</p>
        </div>
      ) : data.length === 0 ? (
        <div className="p-12 flex flex-col items-center justify-center text-outline gap-4">
          <Users size={48} className="opacity-20" />
          <p className="font-bold manrope uppercase tracking-widest text-sm">Nenhum candidato encontrado.</p>
        </div>
      ) : (
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant">
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest manrope">Data</th>
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest manrope">Nome</th>
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest text-center manrope">Idade</th>
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest manrope">Vaga</th>
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest text-center manrope">Status</th>
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest text-center manrope">Score</th>
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest manrope">Perfil Sugerido</th>
              <th className="px-6 py-4 text-[11px] font-bold text-outline uppercase tracking-widest text-right manrope">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant">
            {data.map((cand) => (
              <tr key={cand.id} className="hover:bg-surface-container-low/50 transition-colors group">
                <td className="px-6 py-5">
                  <p className="text-[10px] font-bold text-outline manrope uppercase">
                    {new Date(cand.created_at).toLocaleDateString('pt-BR')}
                  </p>
                  <p className="text-[9px] text-outline/60">
                    {new Date(cand.created_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    {cand.photo_url ? (
                      <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-primary/20 relative">
                        <Image 
                          src={cand.photo_url} 
                          alt="Foto" 
                          fill 
                          className="object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-surface-container-high flex items-center justify-center text-primary font-black manrope text-lg uppercase border border-outline-variant">
                        {cand.first_name[0]}{cand.last_name[0]}
                      </div>
                    )}
                    <div>
                      <p className="text-sm font-bold text-on-surface manrope">{cand.first_name} {cand.last_name}</p>
                      <p className="text-[10px] text-outline font-medium tracking-tight bg-surface-container px-2 py-0.5 rounded inline-block mt-1">{cand.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className="text-sm font-bold text-on-surface manrope">{cand.age || '-'}</span>
                </td>
                <td className="px-6 py-5">
                  <span className="text-[11px] font-black text-on-surface-variant flex items-center gap-2 uppercase tracking-widest manrope">
                    <Stethoscope size={14} className="text-primary" />
                    {cand.vacancy}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex justify-center">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest manrope ${
                      cand.status === 'approved' ? 'bg-secondary/10 text-secondary border border-secondary/20' :
                      cand.status === 'pending' ? 'bg-yellow-100 text-yellow-700 border border-yellow-200' :
                      cand.status === 'rejected' ? 'bg-red-50 text-red-600 border border-red-100' :
                      'bg-surface-container-high text-on-surface-variant border border-outline-variant'
                    }`}>
                      {cand.status === 'approved' ? 'APROVADO' :
                       cand.status === 'pending' ? 'ANÁLISE' :
                       cand.status === 'rejected' ? 'REPROVADO' :
                       cand.status || 'NOVO'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-1 font-black text-on-surface manrope text-base">
                      <Star size={16} fill="#facc15" className="text-yellow-400" />
                      {cand.total_score}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest manrope block text-center ${
                    cand.total_score >= 25 ? 'bg-primary text-white shadow-sm ring-1 ring-primary/20' :
                    cand.total_score >= 19 ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                    'bg-surface-container-high text-on-surface-variant border border-outline-variant'
                  }`}>
                    {cand.profile}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <button 
                    onClick={() => setSelectedCandidate(cand)}
                    className="bg-white border border-primary text-primary px-5 py-2 rounded-xl text-[10px] font-bold manrope shadow-sm hover:bg-primary hover:text-white transition-all active:scale-95 uppercase tracking-widest"
                  >
                    DETALHES
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-4">
        <RefreshCw size={48} className="animate-spin text-primary opacity-20" />
        <p className="text-outline text-xs animate-pulse">Verificando permissões...</p>
      </div>
    );
  }

  if (loading && candidates.length === 0 && !errorMsg) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center gap-6 px-6 text-center">
        <div className="relative">
          <RefreshCw size={64} className="animate-spin text-primary opacity-40" />
          <div className="absolute inset-0 flex items-center justify-center">
            <Lock size={20} className="text-primary opacity-40" />
          </div>
        </div>
        <div>
          <p className="font-bold manrope text-outline uppercase tracking-widest text-sm animate-pulse mb-2">Acessando Banco de Dados... ({debugTimer}s)</p>
          <p className="text-outline/60 text-xs max-w-xs mx-auto">Se demorar muito, verifique se você executou o SQL no painel do Supabase.</p>
        </div>
        
        {debugTimer > 5 && (
          <div className="mt-8 space-y-4">
            <p className="text-[10px] text-outline font-mono">Status: Authorized={String(isAuthorized)} | Loading={String(loading)} | Error={String(errorMsg)}</p>
            <div className="flex gap-2">
              <button 
                onClick={() => window.location.reload()}
                className="px-4 py-2 bg-primary/10 text-primary rounded-lg text-xs font-bold"
              >
                Recarregar Página
              </button>
              <button 
                onClick={() => fetchCandidates()}
                className="px-4 py-2 bg-surface border border-outline-variant rounded-lg text-xs font-bold"
              >
                Forçar Retry
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center text-red-600 mb-6">
          <AlertCircle size={40} />
        </div>
        <h1 className="text-2xl font-bold text-on-surface mb-2">Ops! Algo deu errado</h1>
        <p className="text-on-surface-variant max-w-md mb-8">{errorMsg}</p>
        <div className="flex gap-4">
          <button 
            onClick={fetchCandidates}
            className="px-6 py-3 bg-primary text-white rounded-xl font-bold manrope shadow-md hover:bg-primary-container transition-all"
          >
            Tentar Novamente
          </button>
          <button 
            onClick={() => window.location.href = '/'}
            className="px-6 py-3 border border-outline-variant text-outline rounded-xl font-bold manrope hover:bg-white transition-all"
          >
            Voltar ao Início
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">
      <aside className="hidden lg:flex flex-col h-screen w-72 bg-white border-r border-outline-variant sticky top-0 py-8 px-6 shadow-sm">
        <div className="flex items-center gap-3 mb-12">
          <div className="w-10 h-10 bg-primary-container rounded-lg flex items-center justify-center">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvcuSBtkrE-CSbqeO6I_jqI5iUSD5Nmh9_K_naR8RSe6p44N-GZwlNJJYxtSJjA6Q4IBqk6QZYV5ENuYjASgoyK9jIRARj65rwFGHzuFu7TkdeJ-kn5ymq66CfNjlqI_irEPw4G-8keswy0RxwIkIVUGUeEOEFaEt1Bb5_7KpsDnufwpHaX9Yr6rMG16WFDudsw9evTC3G6BlqawR_p58x5PkogzEQiv1bmEvPyR4Rp2X6CRAwcMRQ0rUOz3e6ple5jYEGcUy7xHLc" 
              alt="Logo"
              width={32}
              height={32}
              className="object-cover"
            />
          </div>
          <span className="text-blue-800 font-bold text-lg manrope leading-none">Novo Horizonte</span>
        </div>

        <div className="mb-8 flex items-center gap-4 p-4 bg-surface-container-low rounded-2xl border border-outline-variant">
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXdc-QtroII3QVTbObeDhv8wCDb-XrzfZPX-bn1J_-0nO65Ci8xjBPkm4sMRuPUDe8cu_KFXqlXnVCjQZmD0-SlUHLWIlunQQ1P2ZxMNKfJnrwbgFnRCLrRDYPwtNGhCoDfQqMMmJFmL6F8KWNU-1b6hrofnxxMazfLIiAF26Xjj-WzB2eJ4VPD-P5ZP6RvpNsNs0WPDR93fXTYMzu8iVK7wS_Nm-Sscfkc3lHzwlDOemmqCdqKv3yABZYY6z5BltK9TROQBAwp4-i" 
            alt="HR Recruiter"
            width={48}
            height={48}
            className="rounded-full object-cover border-2 border-primary"
          />
          <div className="overflow-hidden">
            <p className="font-bold text-sm text-blue-900 manrope truncate">Equipe Recrutamento</p>
            <p className="text-[11px] text-outline font-bold manrope uppercase">Recrutador Sênior</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
            { id: 'candidates', label: 'Candidatos', icon: Users },
            { id: 'vacancies', label: 'Vagas Ativas', icon: AlertCircle },
            { id: 'reports', label: 'Relatórios', icon: FileText }
          ].map((item) => (
            <button 
              key={item.id} 
              onClick={() => setCurrentView(item.id as any)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                currentView === item.id 
                ? 'bg-primary text-white shadow-md' 
                : 'text-outline hover:bg-surface-container hover:text-primary'
              }`}
            >
              <item.icon size={20} />
              <span className="font-bold text-sm manrope">{item.label}</span>
            </button>
          ))}
          
          <div className="pt-8 mt-8 border-t border-outline-variant">
            <button 
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-primary hover:bg-primary/5 transition-all"
            >
              <ArrowLeft size={20} />
              <span className="font-bold text-sm manrope">Sair do Admin</span>
            </button>
          </div>
        </nav>
      </aside>

      <div className="flex-1 overflow-y-auto bg-surface/30">
        <Header isAdmin onLogout={handleLogout} />
        
        <main className="p-5 lg:p-12 pb-32 lg:pb-12 max-w-7xl mx-auto space-y-8">
          {currentView === 'dashboard' && (
            <>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <h1 className="text-3xl font-extra-bold manrope text-on-surface">Dashboard Geral</h1>
                  <p className="text-on-surface-variant mt-1 font-medium italic">Gestão e acompanhamento de talentos farmacêuticos.</p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <button 
                    onClick={fetchCandidates}
                    className="bg-white border border-outline-variant p-2.5 rounded-xl text-outline hover:text-primary transition-all shadow-sm"
                  >
                    <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: 'TOTAL CANDIDATOS', value: stats.total, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'APROVADOS', value: stats.approved, icon: UserCheck, color: 'text-secondary', bg: 'bg-secondary/10' },
                  { label: 'EM ANÁLISE', value: stats.pending, icon: FileText, color: 'text-[#5c3800]', bg: 'bg-[#ffddb8]/30' },
                  { label: 'ALT POTENCIAL', value: stats.urgent, icon: AlertCircle, color: 'text-primary', bg: 'bg-primary/10' }
                ].map((stat) => (
                  <motion.div 
                    key={stat.label}
                    whileHover={{ y: -4 }}
                    className="bg-white p-5 rounded-2xl border border-outline-variant shadow-sm flex items-center gap-5"
                  >
                    <div className={`w-14 h-14 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center flex-shrink-0`}>
                      <stat.icon size={28} />
                    </div>
                    <div className="overflow-hidden">
                      <p className="text-[10px] font-bold text-outline uppercase tracking-widest manrope truncate">{stat.label}</p>
                      <p className="text-2xl font-black text-on-surface manrope">{stat.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Table section (Dashboard) */}
              <div className="bg-white rounded-2xl border border-outline-variant shadow-sm overflow-hidden mt-6">
                <div className="p-6 border-b border-outline-variant flex justify-between items-center">
                  <h2 className="text-xl font-bold manrope text-on-surface">Candidatos Recentes</h2>
                  <button onClick={() => setCurrentView('candidates')} className="text-primary font-bold text-xs manrope uppercase tracking-wider hover:underline">Ver Todos</button>
                </div>
                {renderCandidateTable(candidates.slice(0, 5))}
              </div>
            </>
          )}

          {currentView === 'candidates' && (
            <>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-extra-bold manrope text-on-surface">Gestão de Candidatos</h1>
                    <span className="bg-primary/10 text-primary text-[10px] font-black px-2 py-0.5 rounded-md border border-primary/20 manrope uppercase">
                      {candidates.length} INSCRITOS
                    </span>
                  </div>
                  <p className="text-on-surface-variant mt-1 font-medium">Analise e gerencie todos os currículos recebidos.</p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
                    <input 
                      type="text" 
                      placeholder="Buscar por nome ou telefone..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-11 pr-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary w-full md:w-64 manrope"
                    />
                  </div>
                  <select 
                    className="px-4 py-2.5 bg-white border border-outline-variant rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary font-bold manrope text-on-surface-variant"
                    value={selectedVacancyFilter}
                    onChange={(e) => setSelectedVacancyFilter(e.target.value)}
                  >
                    <option value="">Todas as Vagas</option>
                    {vacancies.map(v => (
                      <option key={v.slug} value={v.slug}>{v.title}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-outline-variant shadow-sm overflow-hidden">
                {renderCandidateTable(candidates.filter(c => {
                  const matchesSearch = `${c.first_name} ${c.last_name}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
                    c.phone.includes(searchTerm);
                  const matchesVacancy = !selectedVacancyFilter || c.vacancy === selectedVacancyFilter;
                  return matchesSearch && matchesVacancy;
                }))}
              </div>
            </>
          )}

          {currentView === 'vacancies' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h1 className="text-3xl font-extra-bold manrope text-on-surface">Gestão de Vagas</h1>
                <p className="text-xs font-bold text-outline manrope uppercase bg-white px-3 py-1 rounded-lg border border-outline-variant shadow-sm">
                  {vacancies.length} Ativas
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {vacancies.map((vaga) => (
                  <div key={vaga.id} className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm transition-all hover:shadow-md relative overflow-hidden">
                    {editingVacancy?.id === vaga.id ? (
                      <form onSubmit={handleVacancyUpdate} className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-outline uppercase tracking-widest ml-1">Título da Vaga</label>
                          <input 
                            type="text"
                            value={editingVacancy.title}
                            onChange={(e) => setEditingVacancy({...editingVacancy, title: e.target.value})}
                            className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-2 text-sm font-bold text-on-surface outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-outline uppercase tracking-widest ml-1">Salário / Benefícios</label>
                          <input 
                            type="text"
                            value={editingVacancy.salary || ''}
                            onChange={(e) => setEditingVacancy({...editingVacancy, salary: e.target.value})}
                            className="w-full bg-surface border border-outline-variant rounded-xl px-4 py-2 text-sm font-bold text-on-surface outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <div className="flex gap-2 pt-2">
                          <button type="submit" className="flex-1 bg-primary text-white py-2 rounded-xl text-xs font-bold manrope shadow-sm uppercase tracking-wider">Salvar</button>
                          <button type="button" onClick={() => setEditingVacancy(null)} className="flex-1 bg-surface border border-outline-variant text-outline py-2 rounded-xl text-xs font-bold manrope uppercase tracking-wider">Cancelar</button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="flex justify-between items-start mb-4">
                          <div className={`w-12 h-12 ${vaga.status === 'open' ? 'bg-primary/10 text-primary' : 'bg-outline/10 text-outline'} rounded-xl flex items-center justify-center`}>
                            <Stethoscope size={24} />
                          </div>
                          <div className="flex gap-2">
                            <button 
                              onClick={() => setEditingVacancy(vaga)}
                              className="px-3 py-1 bg-surface border border-outline-variant text-on-surface-variant hover:text-primary rounded-full text-[10px] font-black uppercase tracking-wider"
                            >
                              Editar
                            </button>
                            <span className={`px-3 py-1 ${vaga.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'} rounded-full text-[10px] font-black uppercase tracking-wider`}>
                              {vaga.status === 'open' ? 'Aberta' : 'Fechada'}
                            </span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold manrope text-on-surface mb-1">{vaga.title}</h3>
                        <p className="text-primary text-xs font-bold manrope mb-2">{vaga.salary || 'Salário não informado'}</p>
                        <p className="text-on-surface-variant text-sm mb-6">Novo Horizonte - Alumínio SP</p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
                          <div className="flex items-center gap-2">
                            <Users size={16} className="text-outline" />
                            <span className="text-sm font-bold text-on-surface">
                              {candidates.filter(c => c.vacancy?.toLowerCase() === vaga.slug.toLowerCase()).length} Candidados
                            </span>
                          </div>
                          <button 
                            onClick={() => handleVacancyToggle(vaga.slug, vaga.status)}
                            className={`font-bold text-xs manrope uppercase tracking-widest transition-colors ${vaga.status === 'open' ? 'text-red-500 hover:text-red-700' : 'text-primary hover:text-primary-container'}`}
                          >
                            {vaga.status === 'open' ? 'Encerrar Vaga' : 'Reabrir Vaga'}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
                
                <button 
                  disabled
                  className="border-2 border-dashed border-outline-variant rounded-2xl flex flex-col items-center justify-center p-8 opacity-50 cursor-not-allowed min-h-[220px]"
                >
                  <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-outline mb-3">
                    <Plus size={24} />
                  </div>
                  <p className="font-bold text-on-surface-variant manrope">Anunciar Nova Vaga (Breve)</p>
                </button>
              </div>
            </div>
          )}

          {currentView === 'reports' && (
            <div className="space-y-8">
              <h1 className="text-3xl font-extra-bold manrope text-on-surface">Relatórios e Insights</h1>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm">
                  <h3 className="font-bold manrope mb-6 flex items-center gap-2">
                    <Star className="text-yellow-500" size={20} />
                    Qualificação dos Candidatos
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Excepcional (25+)', count: stats.urgent, percentage: (stats.urgent / (stats.total || 1) * 100).toFixed(0), color: 'bg-primary' },
                      { label: 'Bom Potencial (19-24)', count: candidates.filter(c => c.total_score >= 19 && c.total_score < 25).length, percentage: (candidates.filter(c => c.total_score >= 19 && c.total_score < 25).length / (stats.total || 1) * 100).toFixed(0), color: 'bg-secondary' },
                      { label: 'Outros', count: candidates.filter(c => c.total_score < 19).length, percentage: (candidates.filter(c => c.total_score < 19).length / (stats.total || 1) * 100).toFixed(0), color: 'bg-outline' }
                    ].map((item, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-xs font-bold manrope uppercase mb-1">
                          <span>{item.label}</span>
                          <span>{item.count} ({item.percentage}%)</span>
                        </div>
                        <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-outline-variant shadow-sm">
                  <h3 className="font-bold manrope mb-6 flex items-center gap-2">
                    <Users className="text-blue-500" size={20} />
                    Candidatos por Vaga
                  </h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Caixa / Perfumista', count: candidates.filter(c => c.vacancy === 'caixa').length, percentage: (candidates.filter(c => c.vacancy === 'caixa').length / (stats.total || 1) * 100).toFixed(0), color: 'bg-blue-500' },
                      { label: 'Balconista', count: candidates.filter(c => c.vacancy === 'balconista').length, percentage: (candidates.filter(c => c.vacancy === 'balconista').length / (stats.total || 1) * 100).toFixed(0), color: 'bg-purple-500' }
                    ].map((item, idx) => (
                      <div key={idx}>
                        <div className="flex justify-between text-xs font-bold manrope uppercase mb-1">
                          <span>{item.label}</span>
                          <span>{item.count}</span>
                        </div>
                        <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                          <div className={`h-full ${item.color}`} style={{ width: `${item.percentage}%` }}></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Candidate Details Modal */}
      <AnimatePresence>
        {selectedCandidate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCandidate(null)}
              className="absolute inset-0 bg-on-surface/40 backdrop-blur-md"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-surface rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-full"
            >
              <div className="p-6 border-b border-outline-variant flex justify-between items-center bg-white sticky top-0 z-10">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <UserCheck size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold manrope text-on-surface">Detalhes do Candidato</h2>
                    <p className="text-xs text-outline font-bold uppercase tracking-widest">ID: {selectedCandidate.id.slice(0, 8)}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedCandidate(null)}
                  className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors"
                >
                  <X size={24} className="text-outline" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 lg:p-10 space-y-10">
                {/* Profile Header */}
                <div className="flex flex-col md:flex-row gap-8 items-start">
                  <div className="relative w-32 h-32 lg:w-48 lg:h-48 rounded-3xl overflow-hidden shadow-lg border-4 border-white flex-shrink-0">
                    {selectedCandidate.photo_url ? (
                      <Image 
                        src={selectedCandidate.photo_url} 
                        alt="Foto do Candidato" 
                        fill 
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface-container-high flex items-center justify-center text-primary text-5xl font-black uppercase">
                        {selectedCandidate.first_name[0]}
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-4 flex-1">
                    <div>
                      <h3 className="text-3xl font-extra-bold manrope text-on-surface">{selectedCandidate.first_name} {selectedCandidate.last_name}</h3>
                      <div className="flex flex-wrap gap-4 mt-2">
                        <span className="flex items-center gap-2 text-on-surface-variant font-bold text-sm">
                          <Stethoscope size={16} className="text-primary" />
                          Vaga: {selectedCandidate.vacancy}
                        </span>
                        <span className="flex items-center gap-2 text-on-surface-variant font-bold text-sm">
                          <Users size={16} className="text-primary" />
                          Idade: {selectedCandidate.age} anos
                        </span>
                        <span className="flex items-center gap-2 text-on-surface-variant font-bold text-sm">
                          <Star size={16} className="text-yellow-500" />
                          Score: {selectedCandidate.total_score} pts
                        </span>
                      </div>
                    </div>

                    <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Motivação do Candidato</p>
                      <p className="text-sm text-on-surface italic leading-relaxed">
                        "{selectedCandidate.motivation || "Candidato não preencheu este campo."}"
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-secondary/5 rounded-xl border border-secondary/10">
                        <p className="text-[9px] font-bold text-secondary uppercase tracking-widest mb-1">Pontos Fortes</p>
                        <p className="text-[11px] font-bold text-on-surface">
                          {selectedCandidate.total_score >= 25 ? "Alto desempenho, Disciplinado, Ético" : 
                           selectedCandidate.total_score >= 19 ? "Comunicativo, Trabalho em Equipe" : 
                           "Interesse no Aprendizado"}
                        </p>
                      </div>
                      <div className="p-3 bg-orange-500/5 rounded-xl border border-orange-500/10">
                        <p className="text-[9px] font-bold text-orange-600 uppercase tracking-widest mb-1">A Desenvolver</p>
                        <p className="text-[11px] font-bold text-on-surface">
                          {selectedCandidate.total_score < 25 ? "Capacidade Analítica, Gestão de Tempo" : "Aperfeiçoamento de Liderança"}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <a href={`tel:${selectedCandidate.phone}`} className="flex items-center gap-2 px-4 py-2 bg-surface border border-outline-variant rounded-xl text-sm font-bold text-on-surface-variant hover:bg-white transition-all">
                        Ligar: {selectedCandidate.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Assessment Results */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-bold manrope flex items-center gap-2 border-b border-outline-variant pb-2">
                      <FileText size={20} className="text-primary" />
                      Critérios de Avaliação
                    </h4>
                    <div className="space-y-4">
                      {selectedCandidate.responses && Array.isArray(selectedCandidate.responses) ? (
                        selectedCandidate.responses.map((score: number, idx: number) => {
                          const question = QUESTIONS[idx];
                          return (
                            <div key={idx} className="p-4 bg-white rounded-2xl border border-outline-variant space-y-3">
                              <div className="flex items-start gap-3">
                                {question && (
                                  <div className="mt-1 p-1.5 bg-primary/5 rounded-lg text-primary">
                                    <question.icon size={16} />
                                  </div>
                                )}
                                <div className="flex-1">
                                  <p className="text-[10px] font-black text-primary uppercase tracking-widest manrope">
                                    {question?.category || `Questão ${idx + 1}`}
                                  </p>
                                  <p className="text-sm font-bold text-on-surface manrope leading-tight">
                                    {question?.question || 'Questão não encontrada'}
                                  </p>
                                </div>
                                <div className={`flex-shrink-0 px-3 py-1 rounded-full text-[10px] font-black manrope border ${
                                  score >= 3 ? 'bg-green-50 text-green-700 border-green-100' :
                                  score >= 2 ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                  'bg-yellow-50 text-yellow-700 border-yellow-100'
                                }`}>
                                  {score} PTS
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : selectedCandidate.responses && typeof selectedCandidate.responses === 'object' ? (
                        Object.entries(selectedCandidate.responses).map(([key, value]: [string, any]) => (
                        <div key={key} className="flex justify-between items-center p-3 bg-white rounded-xl border border-outline-variant">
                          <span className="text-xs font-bold text-on-surface-variant manrope uppercase tracking-tight max-w-[200px]">
                            {key.split('_').join(' ')}
                          </span>
                          <span className={`px-2 py-1 rounded-md text-[10px] font-black manrope ${
                            value >= 4 ? 'bg-green-100 text-green-700' :
                            value >= 3 ? 'bg-blue-100 text-blue-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            PONTUÇÃO: {value}
                          </span>
                        </div>
                      ))
                      ) : (
                        <p className="text-xs text-outline italic">Dados de avaliação não disponíveis.</p>
                      )}
                    </div>
                  </div>

                  {/* Availability & Status */}
                  <div className="space-y-6">
                    <h4 className="text-lg font-bold manrope flex items-center gap-2 border-b border-outline-variant pb-2">
                      <AlertCircle size={20} className="text-primary" />
                      Disponibilidade e Status
                    </h4>
                    
                    <div className="p-5 bg-surface-container rounded-2xl border border-outline-variant">
                      <p className="text-xs font-bold text-outline uppercase tracking-widest mb-3">Flexibilidade de Horário</p>
                      <p className="text-sm text-on-surface italic leading-relaxed">
                        "{selectedCandidate.availability_horary || "Não informado pelo candidato."}"
                      </p>
                      {selectedCandidate.availability_horary?.includes('flexibilidade') && (
                        <div className="mt-3 inline-flex items-center gap-2 px-2 py-1 bg-green-100 text-green-700 rounded text-[9px] font-black uppercase">
                          <Star size={10} fill="currentColor" />
                          Perfil Ideal para Alumínio SP
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col gap-3">
                      <p className="text-xs font-bold text-outline uppercase tracking-widest ml-1">Atualizar Status da Candidatura</p>
                      <div className="grid grid-cols-2 gap-2">
                        <button 
                          onClick={() => handleStatusUpdate(selectedCandidate.id, 'approved')}
                          className={`py-3 rounded-xl font-bold text-xs manrope uppercase tracking-wider transition-all ${
                            selectedCandidate.status === 'approved' 
                            ? 'bg-secondary text-white shadow-lg ring-4 ring-secondary/20' 
                            : 'bg-surface border border-secondary/30 text-secondary hover:bg-secondary/5'
                          }`}
                        >
                          {selectedCandidate.status === 'approved' ? 'Aprovado ✓' : 'Aprovar'}
                        </button>
                        <button 
                          onClick={() => handleStatusUpdate(selectedCandidate.id, 'rejected')}
                          className={`py-3 rounded-xl font-bold text-xs manrope uppercase tracking-wider transition-all ${
                            selectedCandidate.status === 'rejected' 
                            ? 'bg-red-500 text-white shadow-lg ring-4 ring-red-500/20' 
                            : 'bg-surface border border-red-500/30 text-red-500 hover:bg-red-500/5'
                          }`}
                        >
                          {selectedCandidate.status === 'rejected' ? 'Reprovado ✗' : 'Reprovar'}
                        </button>
                      </div>
                      <button 
                        onClick={() => handleStatusUpdate(selectedCandidate.id, 'pending')}
                        className={`w-full py-3 rounded-xl font-bold text-xs manrope uppercase tracking-wider transition-all ${
                          selectedCandidate.status === 'pending' 
                          ? 'bg-yellow-500 text-white' 
                          : 'bg-surface border border-yellow-500/30 text-yellow-600'
                        }`}
                      >
                        Manter em Análise
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-surface-container-low border-t border-outline-variant flex justify-end gap-3 sticky bottom-0 z-10">
                <button 
                  onClick={() => setSelectedCandidate(null)}
                  className="px-8 py-3 bg-white border border-outline-variant rounded-xl font-bold text-sm text-outline hover:text-on-surface transition-all"
                >
                  Fechar Visualização
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .manrope { font-family: var(--font-manrope); }
      `}</style>
    </div>
  );
}
