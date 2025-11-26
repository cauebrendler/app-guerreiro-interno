"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { User, BookOpen, Dumbbell, Trophy, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';

// Ícone customizado de Torii (portão japonês)
const ToriiIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2.5" 
    strokeLinecap="round" 
    strokeLinejoin="round"
    className={className}
  >
    {/* Pilar esquerdo */}
    <line x1="5" y1="8" x2="5" y2="22" />
    {/* Pilar direito */}
    <line x1="19" y1="8" x2="19" y2="22" />
    {/* Viga superior (kasagi) - curvada */}
    <path d="M 2 6 Q 12 4 22 6" />
    {/* Viga do meio (nuki) */}
    <line x1="3" y1="10" x2="21" y2="10" />
    {/* Detalhes superiores dos pilares */}
    <line x1="4" y1="6" x2="6" y2="6" />
    <line x1="18" y1="6" x2="20" y2="6" />
  </svg>
);

const navItems = [
  { href: '/', label: 'Painel de Controle', icon: ToriiIcon },
  { href: '/perfil', label: 'Perfil', icon: User },
  { href: '/leituras', label: 'Leituras', icon: BookOpen },
  { href: '/exercicios', label: 'Exercícios', icon: Dumbbell },
  { href: '/gamificacao', label: 'Graduação', icon: Trophy },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem('user_authenticated');
    setIsAuthenticated(auth === 'true');
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('user_authenticated');
    localStorage.removeItem('quiz_completed');
    localStorage.removeItem('quiz_data');
    router.push('/quiz');
  };

  // Não mostra navbar nas páginas de quiz e checkout
  if (pathname === '/quiz' || pathname === '/checkout') {
    return null;
  }

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex fixed top-0 left-0 right-0 z-50 bg-[#0D0D0D] border-b border-[#1A1A1A]">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#00FF7F] to-[#00CC66] rounded-lg flex items-center justify-center">
                <ToriiIcon className="w-5 h-5 text-black" />
              </div>
              <h1 className="text-xl font-bold text-white font-inter">Guerreiro Interno</h1>
            </div>
            
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                      isActive
                        ? 'bg-[#00FF7F] text-black font-semibold'
                        : 'text-white hover:bg-[#1A1A1A]'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{item.label}</span>
                  </Link>
                );
              })}
              
              {isAuthenticated && (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-400 hover:bg-[#1A1A1A] transition-all duration-300 ml-2"
                  title="Sair"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="text-sm">Sair</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0D0D0D] border-t border-[#1A1A1A]">
        <div className="flex items-center justify-around px-2 py-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all duration-300 ${
                  isActive
                    ? 'text-[#00FF7F]'
                    : 'text-gray-400'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'scale-110' : ''}`} />
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
          
          {isAuthenticated && (
            <button
              onClick={handleLogout}
              className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg text-red-400"
            >
              <LogOut className="w-5 h-5" />
              <span className="text-xs font-medium">Sair</span>
            </button>
          )}
        </div>
      </nav>
    </>
  );
}
