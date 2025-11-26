"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import StatCard from '@/components/custom/stat-card';
import { Target, Flame, BookOpen, Dumbbell, Trophy, TrendingUp, Calendar, Award } from 'lucide-react';
import { FRASES_MOTIVACIONAIS, GRADUACOES } from '@/lib/constants';

export default function Dashboard() {
  const [fraseMotivacional, setFraseMotivacional] = useState('');
  const [graduacaoAtual] = useState<'branca' | 'azul'>('branca');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // Previne execução no servidor
    if (typeof window === 'undefined') return;

    // Pequeno delay para garantir que localStorage está disponível
    const checkAuth = () => {
      try {
        const quizCompleted = localStorage.getItem('quiz_completed');
        const userAuthenticated = localStorage.getItem('user_authenticated');
        
        if (quizCompleted || userAuthenticated) {
          setIsAuthenticated(true);
          const fraseAleatoria = FRASES_MOTIVACIONAIS[Math.floor(Math.random() * FRASES_MOTIVACIONAIS.length)];
          setFraseMotivacional(fraseAleatoria);
        } else {
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Erro ao verificar autenticação:', error);
        setIsAuthenticated(false);
      } finally {
        setIsChecking(false);
      }
    };

    // Executa verificação após um pequeno delay
    const timer = setTimeout(checkAuth, 100);
    return () => clearTimeout(timer);
  }, []);

  // Dados mockados para demonstração
  const stats = {
    sequenciaDias: 7,
    pontosHoje: 45,
    leiturasHoje: 2,
    exerciciosHoje: 1,
    pontosTotal: 85,
    proximaGraduacao: 'azul' as const,
  };

  const progressoGraduacao = (stats.pontosTotal / GRADUACOES[stats.proximaGraduacao].pontosNecessarios) * 100;

  // Tela de loading enquanto verifica autenticação
  if (isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00FF7F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Carregando...</p>
        </div>
      </div>
    );
  }

  // Se não autenticado, mostra tela de redirecionamento
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D] px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-[#00FF7F]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-10 h-10 text-[#00FF7F]" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-4 font-inter">
            Bem-vindo ao Guerreiro Interno
          </h1>
          <p className="text-gray-400 mb-8">
            Complete o quiz para começar sua jornada de evolução nas artes marciais.
          </p>
          <Link 
            href="/quiz"
            className="inline-block bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black font-semibold px-8 py-4 rounded-xl hover:shadow-lg hover:shadow-[#00FF7F]/20 transition-all duration-300 hover:scale-105"
          >
            Começar Quiz
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 max-w-7xl">
      {/* Header com frase motivacional */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 font-inter">
          Bem-vindo, Guerreiro
        </h1>
        <p className="text-gray-400 text-sm md:text-base italic">
          "{fraseMotivacional}"
        </p>
      </div>

      {/* Card de Graduação Atual */}
      <div className="mb-8 bg-gradient-to-br from-[#1A1A1A] to-[#0D0D0D] border border-[#00FF7F]/30 rounded-2xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00FF7F]/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-gray-400 text-sm mb-1">Graduação Atual</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-inter">
                {GRADUACOES[graduacaoAtual].nome}
              </h2>
            </div>
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center" 
                 style={{ backgroundColor: GRADUACOES[graduacaoAtual].cor }}>
              <Trophy className="w-8 h-8 md:w-10 md:h-10 text-black" />
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-400">Progresso para {GRADUACOES[stats.proximaGraduacao].nome}</span>
              <span className="text-[#00FF7F] font-semibold">
                {stats.pontosTotal} / {GRADUACOES[stats.proximaGraduacao].pontosNecessarios} pontos
              </span>
            </div>
            <div className="w-full bg-[#2A2A2A] rounded-full h-3 overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-[#00FF7F] to-[#00CC66] rounded-full transition-all duration-500"
                style={{ width: `${progressoGraduacao}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid - Visão Geral */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-[#00FF7F]" />
          Visão Geral de Hoje
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Sequência"
            value={stats.sequenciaDias}
            icon={Flame}
            subtitle="dias consecutivos"
            trend="up"
            trendValue="+2 esta semana"
          />
          <StatCard
            title="Pontos Hoje"
            value={stats.pontosHoje}
            icon={TrendingUp}
            subtitle="de 100 possíveis"
            trend="up"
            trendValue="+15 vs ontem"
          />
          <StatCard
            title="Leituras"
            value={stats.leiturasHoje}
            icon={BookOpen}
            subtitle="concluídas hoje"
            trend="neutral"
          />
          <StatCard
            title="Exercícios"
            value={stats.exerciciosHoje}
            icon={Dumbbell}
            subtitle="realizados hoje"
            trend="up"
            trendValue="+1"
          />
        </div>
      </div>

      {/* Estatísticas por Período */}
      <div className="mb-8">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#00FF7F]" />
          Estatísticas por Período
        </h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4 hover:border-[#00FF7F] transition-all duration-300">
            <p className="text-gray-400 text-xs mb-1">Diário</p>
            <p className="text-white text-2xl font-bold font-inter">45</p>
            <p className="text-gray-500 text-xs mt-1">pontos</p>
          </div>
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4 hover:border-[#00FF7F] transition-all duration-300">
            <p className="text-gray-400 text-xs mb-1">Semanal</p>
            <p className="text-white text-2xl font-bold font-inter">287</p>
            <p className="text-gray-500 text-xs mt-1">pontos</p>
          </div>
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4 hover:border-[#00FF7F] transition-all duration-300">
            <p className="text-gray-400 text-xs mb-1">Mensal</p>
            <p className="text-white text-2xl font-bold font-inter">1.2k</p>
            <p className="text-gray-500 text-xs mt-1">pontos</p>
          </div>
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4 hover:border-[#00FF7F] transition-all duration-300">
            <p className="text-gray-400 text-xs mb-1">Total</p>
            <p className="text-white text-2xl font-bold font-inter">3.5k</p>
            <p className="text-gray-500 text-xs mt-1">pontos</p>
          </div>
        </div>
      </div>

      {/* Missões Diárias */}
      <div>
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-[#00FF7F]" />
          Missões Diárias
        </h3>
        <div className="space-y-3">
          {[
            { titulo: 'Complete 3 leituras', progresso: 2, total: 3, pontos: 30, concluida: false },
            { titulo: 'Realize 1 treino físico', progresso: 1, total: 1, pontos: 50, concluida: true },
            { titulo: '10 minutos de meditação', progresso: 0, total: 1, pontos: 20, concluida: false },
          ].map((missao, index) => (
            <div 
              key={index}
              className={`bg-[#1A1A1A] border rounded-xl p-4 transition-all duration-300 ${
                missao.concluida 
                  ? 'border-[#00FF7F] bg-[#00FF7F]/5' 
                  : 'border-[#2A2A2A] hover:border-[#00FF7F]/50'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    missao.concluida 
                      ? 'border-[#00FF7F] bg-[#00FF7F]' 
                      : 'border-gray-600'
                  }`}>
                    {missao.concluida && (
                      <svg className="w-3 h-3 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`font-medium ${missao.concluida ? 'text-[#00FF7F]' : 'text-white'}`}>
                    {missao.titulo}
                  </span>
                </div>
                <span className="text-[#00FF7F] text-sm font-semibold">+{missao.pontos} pts</span>
              </div>
              {!missao.concluida && (
                <div className="ml-8">
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
                    <span>{missao.progresso} / {missao.total}</span>
                    <span>{Math.round((missao.progresso / missao.total) * 100)}%</span>
                  </div>
                  <div className="w-full bg-[#2A2A2A] rounded-full h-1.5">
                    <div 
                      className="h-full bg-[#00FF7F] rounded-full transition-all duration-300"
                      style={{ width: `${(missao.progresso / missao.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
