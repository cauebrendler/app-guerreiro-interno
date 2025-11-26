"use client";

import { useState, useEffect } from 'react';
import { BookOpen, CheckCircle2, Circle, ChevronRight } from 'lucide-react';
import { createClient } from '@/lib/supabase';

interface Capitulo {
  id: string;
  numero: number;
  titulo: string;
  conteudo: string;
  ordem: number;
}

interface ProgressoLeitura {
  capitulo_id: string;
  concluido: boolean;
  reflexao?: string;
}

export default function LeiturasPage() {
  const [capitulos, setCapitulos] = useState<Capitulo[]>([]);
  const [progresso, setProgresso] = useState<ProgressoLeitura[]>([]);
  const [capituloSelecionado, setCapituloSelecionado] = useState<Capitulo | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    carregarCapitulos();
  }, []);

  const carregarCapitulos = async () => {
    try {
      const supabase = createClient();
      
      const { data: capitulosData, error } = await supabase
        .from('capitulos')
        .select('*')
        .order('ordem', { ascending: true });

      if (error) throw error;
      
      setCapitulos(capitulosData || []);
      
      // TODO: Carregar progresso do usuário quando autenticação estiver implementada
      setProgresso([]);
    } catch (error) {
      console.error('Erro ao carregar capítulos:', error);
    } finally {
      setLoading(false);
    }
  };

  const isCapituloConcluido = (capituloId: string) => {
    return progresso.some(p => p.capitulo_id === capituloId && p.concluido);
  };

  const marcarComoConcluido = async (capituloId: string) => {
    // TODO: Implementar quando autenticação estiver pronta
    console.log('Marcar como concluído:', capituloId);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 md:px-6 py-6 max-w-7xl">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00FF7F]"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 font-inter flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-[#00FF7F]" />
          Leituras
        </h1>
        <p className="text-gray-400 text-sm md:text-base">
          Explore os capítulos do Caminho do Guerreiro
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Lista de Capítulos */}
        <div className="lg:col-span-1 space-y-3">
          {capitulos.map((capitulo) => {
            const concluido = isCapituloConcluido(capitulo.id);
            const selecionado = capituloSelecionado?.id === capitulo.id;

            return (
              <button
                key={capitulo.id}
                onClick={() => setCapituloSelecionado(capitulo)}
                className={`w-full text-left bg-[#1A1A1A] border rounded-xl p-4 transition-all duration-300 ${
                  selecionado
                    ? 'border-[#00FF7F] bg-[#00FF7F]/5'
                    : 'border-[#2A2A2A] hover:border-[#00FF7F]/50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1">
                    {concluido ? (
                      <CheckCircle2 className="w-5 h-5 text-[#00FF7F] flex-shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                    )}
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">Capítulo {capitulo.numero}</p>
                      <h3 className={`font-semibold text-sm ${
                        concluido ? 'text-[#00FF7F]' : 'text-white'
                      }`}>
                        {capitulo.titulo}
                      </h3>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 flex-shrink-0 transition-colors ${
                    selecionado ? 'text-[#00FF7F]' : 'text-gray-600'
                  }`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* Conteúdo do Capítulo */}
        <div className="lg:col-span-2">
          {capituloSelecionado ? (
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 md:p-8">
              <div className="mb-6">
                <p className="text-[#00FF7F] text-sm font-semibold mb-2">
                  Capítulo {capituloSelecionado.numero}
                </p>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 font-inter">
                  {capituloSelecionado.titulo}
                </h2>
              </div>

              <div className="prose prose-invert max-w-none">
                <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                  {capituloSelecionado.conteudo}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-[#2A2A2A]">
                <button
                  onClick={() => marcarComoConcluido(capituloSelecionado.id)}
                  className={`w-full md:w-auto px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                    isCapituloConcluido(capituloSelecionado.id)
                      ? 'bg-[#00FF7F]/20 text-[#00FF7F] border border-[#00FF7F]'
                      : 'bg-[#00FF7F] text-black hover:bg-[#00CC66]'
                  }`}
                >
                  {isCapituloConcluido(capituloSelecionado.id) ? (
                    <span className="flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" />
                      Concluído
                    </span>
                  ) : (
                    'Marcar como Concluído'
                  )}
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-12 flex flex-col items-center justify-center text-center h-full min-h-[400px]">
              <BookOpen className="w-16 h-16 text-gray-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">
                Selecione um capítulo
              </h3>
              <p className="text-gray-500 text-sm">
                Escolha um capítulo da lista para começar sua leitura
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
