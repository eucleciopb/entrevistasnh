'use client';

import React from 'react';
import Image from 'next/image';
import { 
  Plus, 
  Search, 
  Briefcase, 
  ClipboardCheck, 
  MessageSquare, 
  User, 
  Bell,
  HelpCircle,
  Menu
} from 'lucide-react';
import { motion } from 'motion/react';

export function Header({ isAdmin = false, onLogout }: { isAdmin?: boolean, onLogout?: () => void }) {
  return (
    <header className="bg-white border-b border-outline-variant flex justify-between items-center w-full px-5 py-3 h-16 sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 ${isAdmin ? 'bg-primary-container' : 'bg-primary-container'} rounded-lg flex items-center justify-center overflow-hidden`}>
          <Image 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvcuSBtkrE-CSbqeO6I_jqI5iUSD5Nmh9_K_naR8RSe6p44N-GZwlNJJYxtSJjA6Q4IBqk6QZYV5ENuYjASgoyK9jIRARj65rwFGHzuFu7TkdeJ-kn5ymq66CfNjlqI_irEPw4G-8keswy0RxwIkIVUGUeEOEFaEt1Bb5_7KpsDnufwpHaX9Yr6rMG16WFDudsw9evTC3G6BlqawR_p58x5PkogzEQiv1bmEvPyR4Rp2X6CRAwcMRQ0rUOz3e6ple5jYEGcUy7xHLc" 
            alt="Logo"
            width={40}
            height={40}
            className="object-cover"
          />
        </div>
        <span className="font-bold text-lg text-blue-800 manrope">Novo Horizonte</span>
      </div>
      <div className="flex items-center gap-4">
        {isAdmin && onLogout && (
          <button 
            onClick={onLogout}
            className="hidden md:flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-outline hover:text-primary transition-colors manrope border border-outline-variant rounded-lg"
          >
            Sair
          </button>
        )}
        <button className="p-2 text-outline hover:bg-surface-container rounded-full transition-colors">
          {isAdmin ? <Bell size={24} /> : <HelpCircle size={24} />}
        </button>
        {isAdmin && (
          <button className="md:hidden p-2 text-outline hover:bg-surface-container rounded-full transition-colors">
            <Menu size={24} />
          </button>
        )}
      </div>
    </header>
  );
}

export function BottomNav({ active = 'vagas' }: { active?: string }) {
  const items = [
    { id: 'vagas', label: 'Vagas', icon: Briefcase },
    { id: 'inscricoes', label: 'Inscrições', icon: ClipboardCheck },
    { id: 'mensagens', label: 'Mensagens', icon: MessageSquare },
    { id: 'perfil', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 h-20 bg-white border-t border-outline-variant shadow-lg md:hidden">
      {items.map((item) => (
        <button
          key={item.id}
          className={`flex flex-col items-center justify-center gap-1 transition-all group ${
            active === item.id ? 'text-primary' : 'text-outline hover:text-primary'
          }`}
        >
          <div className={`p-1 rounded-xl transition-colors ${active === item.id ? 'bg-primary/5' : ''}`}>
            <item.icon size={24} strokeWidth={active === item.id ? 2.5 : 2} />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider manrope">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
