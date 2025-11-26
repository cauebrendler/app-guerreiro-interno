// Constantes do app Guerreiro Interno

import { GraduationType } from './types';

export const GRADUACOES: Record<GraduationType, { nome: string; cor: string; pontosNecessarios: number }> = {
  'branca': { nome: 'Faixa Branca', cor: '#FFFFFF', pontosNecessarios: 0 },
  'azul': { nome: 'Faixa Azul', cor: '#3B82F6', pontosNecessarios: 100 },
  'roxa': { nome: 'Faixa Roxa', cor: '#A855F7', pontosNecessarios: 300 },
  'marrom': { nome: 'Faixa Marrom', cor: '#92400E', pontosNecessarios: 600 },
  'preta': { nome: 'Faixa Preta', cor: '#000000', pontosNecessarios: 1000 },
  'mestre': { nome: 'Mestre', cor: '#FFD700', pontosNecessarios: 2000 },
  'grao-mestre': { nome: 'Grão-Mestre', cor: '#FF6B00', pontosNecessarios: 5000 },
  'mestre-supremo': { nome: 'Mestre Supremo', cor: '#00FF7F', pontosNecessarios: 10000 },
};

export const CORES = {
  fundo: '#0D0D0D',
  texto: '#FFFFFF',
  destaque: '#00FF7F',
  cinza: '#1A1A1A',
  cinzaClaro: '#2A2A2A',
};

export const FRASES_MOTIVACIONAIS = [
  "O guerreiro não nasce pronto, ele se forja a cada dia.",
  "A disciplina é a ponte entre objetivos e conquistas.",
  "Cada treino é uma vitória sobre si mesmo.",
  "O verdadeiro oponente está dentro de você.",
  "A jornada de mil quilômetros começa com um único passo.",
  "Não conte os dias, faça os dias contarem.",
  "A mente desiste antes do corpo. Treine ambos.",
];
