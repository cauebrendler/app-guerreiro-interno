"use client";

import { useState } from 'react';
import { CheckCircle2, Shield, Zap, Crown, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const [planoSelecionado, setPlanoSelecionado] = useState<'mensal' | 'anual'>('anual');

  const planos = {
    mensal: {
      preco: 47,
      economia: 0,
      descricao: 'Pagamento mensal'
    },
    anual: {
      preco: 397,
      precoMensal: 33,
      economia: 167,
      descricao: 'Pagamento anual (economize 30%)'
    }
  };

  const beneficios = [
    'Acesso completo a todos os capítulos',
    'Sistema de gamificação e graduações',
    'Biblioteca de exercícios práticos',
    'Acompanhamento diário de progresso',
    'Missões e desafios personalizados',
    'Conteúdo exclusivo sobre filosofia marcial',
    'Atualizações constantes de conteúdo',
    'Suporte prioritário'
  ];

  const handleCheckout = () => {
    // Simula processamento de pagamento
    setIsLoading(true);
    
    setTimeout(() => {
      // Marca usuário como autenticado
      localStorage.setItem('user_authenticated', 'true');
      
      // Redireciona para o dashboard
      window.location.href = '/';
    }, 2000);
  };

  const [isLoading, setIsLoading] = useState(false);

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Botão Voltar */}
        <Link 
          href="/quiz"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar ao Quiz
        </Link>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-inter">
            Comece Sua Jornada de Transformação
          </h1>
          <p className="text-xl text-gray-400">
            Escolha o plano ideal para você e tenha acesso completo à plataforma
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Coluna Esquerda - Planos */}
          <div className="lg:col-span-2 space-y-4">
            {/* Plano Anual */}
            <div
              onClick={() => setPlanoSelecionado('anual')}
              className={`relative bg-[#1A1A1A] border-2 rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                planoSelecionado === 'anual'
                  ? 'border-[#00FF7F] shadow-lg shadow-[#00FF7F]/20'
                  : 'border-[#2A2A2A] hover:border-[#00FF7F]/50'
              }`}
            >
              {/* Badge de Recomendado */}
              <div className="absolute -top-3 left-6 bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                <Crown className="w-4 h-4" />
                MAIS POPULAR
              </div>

              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Plano Anual</h3>
                  <p className="text-gray-400">{planos.anual.descricao}</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  planoSelecionado === 'anual'
                    ? 'border-[#00FF7F] bg-[#00FF7F]'
                    : 'border-gray-600'
                }`}>
                  {planoSelecionado === 'anual' && (
                    <div className="w-3 h-3 bg-black rounded-full" />
                  )}
                </div>
              </div>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold text-white">R$ {planos.anual.preco}</span>
                <span className="text-gray-400">/ano</span>
              </div>

              <div className="bg-[#00FF7F]/10 border border-[#00FF7F]/30 rounded-xl p-4 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-white font-semibold">Equivalente a R$ {planos.anual.precoMensal}/mês</span>
                  <span className="bg-[#00FF7F] text-black px-3 py-1 rounded-full text-sm font-bold">
                    Economize R$ {planos.anual.economia}
                  </span>
                </div>
              </div>

              <ul className="space-y-3">
                {beneficios.slice(0, 4).map((beneficio, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00FF7F] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{beneficio}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Plano Mensal */}
            <div
              onClick={() => setPlanoSelecionado('mensal')}
              className={`bg-[#1A1A1A] border-2 rounded-2xl p-6 cursor-pointer transition-all duration-300 ${
                planoSelecionado === 'mensal'
                  ? 'border-[#00FF7F] shadow-lg shadow-[#00FF7F]/20'
                  : 'border-[#2A2A2A] hover:border-[#00FF7F]/50'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Plano Mensal</h3>
                  <p className="text-gray-400">{planos.mensal.descricao}</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                  planoSelecionado === 'mensal'
                    ? 'border-[#00FF7F] bg-[#00FF7F]'
                    : 'border-gray-600'
                }`}>
                  {planoSelecionado === 'mensal' && (
                    <div className="w-3 h-3 bg-black rounded-full" />
                  )}
                </div>
              </div>

              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold text-white">R$ {planos.mensal.preco}</span>
                <span className="text-gray-400">/mês</span>
              </div>

              <ul className="space-y-3">
                {beneficios.slice(0, 4).map((beneficio, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#00FF7F] mt-0.5 flex-shrink-0" />
                    <span className="text-gray-300">{beneficio}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Coluna Direita - Resumo e Checkout */}
          <div className="lg:col-span-1">
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6 sticky top-24">
              <h3 className="text-xl font-bold text-white mb-6">Resumo do Pedido</h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Plano Selecionado</span>
                  <span className="text-white font-semibold">
                    {planoSelecionado === 'anual' ? 'Anual' : 'Mensal'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Valor</span>
                  <span className="text-white font-semibold">
                    R$ {planoSelecionado === 'anual' ? planos.anual.preco : planos.mensal.preco}
                  </span>
                </div>
                {planoSelecionado === 'anual' && (
                  <div className="flex items-center justify-between text-[#00FF7F]">
                    <span className="font-semibold">Economia</span>
                    <span className="font-bold">R$ {planos.anual.economia}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-[#2A2A2A] pt-4 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-white">Total</span>
                  <span className="text-2xl font-bold text-[#00FF7F]">
                    R$ {planoSelecionado === 'anual' ? planos.anual.preco : planos.mensal.preco}
                  </span>
                </div>
                {planoSelecionado === 'anual' && (
                  <p className="text-sm text-gray-400">
                    ou 12x de R$ {planos.anual.precoMensal}
                  </p>
                )}
              </div>

              <button
                onClick={handleCheckout}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform duration-300 mb-4 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    Processando...
                  </>
                ) : (
                  'Finalizar Compra'
                )}
              </button>

              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-gray-400">
                  <Shield className="w-4 h-4 text-[#00FF7F]" />
                  <span>Pagamento 100% seguro</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <Zap className="w-4 h-4 text-[#00FF7F]" />
                  <span>Acesso imediato após confirmação</span>
                </div>
                <div className="flex items-center gap-2 text-gray-400">
                  <CheckCircle2 className="w-4 h-4 text-[#00FF7F]" />
                  <span>Garantia de 7 dias</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Todos os Benefícios */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Tudo que você terá acesso
          </h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {beneficios.map((beneficio, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#00FF7F] mt-0.5 flex-shrink-0" />
                <span className="text-gray-300">{beneficio}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Garantia */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-8 max-w-2xl">
            <div className="w-16 h-16 bg-[#00FF7F]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-[#00FF7F]" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">Garantia de 7 Dias</h3>
            <p className="text-gray-400">
              Experimente a plataforma sem riscos. Se não ficar satisfeito, devolvemos 100% do seu investimento.
              Sem perguntas, sem complicações.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
