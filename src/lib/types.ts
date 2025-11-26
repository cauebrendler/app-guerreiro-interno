// Types para o app Guerreiro Interno

export type GraduationType = 
  | 'branca' 
  | 'azul' 
  | 'roxa' 
  | 'marrom' 
  | 'preta' 
  | 'mestre' 
  | 'grao-mestre' 
  | 'mestre-supremo';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  graduacao: GraduationType;
  avatar?: string;
  dataInicio: Date;
  pontosTotal: number;
}

export interface Estatistica {
  diario: number;
  semanal: number;
  mensal: number;
  anual: number;
  total: number;
}

export interface Leitura {
  id: string;
  titulo: string;
  descricao: string;
  concluida: boolean;
  data?: Date;
  reflexao?: string;
}

export interface Exercicio {
  id: string;
  nome: string;
  tipo: 'treino' | 'meditacao' | 'estudo';
  duracao: number; // em minutos
  concluido: boolean;
  data: Date;
  pontos: number;
}

export interface Conquista {
  id: string;
  titulo: string;
  descricao: string;
  icone: string;
  desbloqueada: boolean;
  dataDesbloqueio?: Date;
}

export interface MissaoDiaria {
  id: string;
  titulo: string;
  descricao: string;
  pontos: number;
  concluida: boolean;
  tipo: 'leitura' | 'exercicio' | 'meditacao';
}
