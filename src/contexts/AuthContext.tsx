"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface QuizData {
  nome: string;
  idade: string;
  profissao: string;
  email: string;
  praticaArteMarcial: string;
  arteMarcial: string;
  frequenciaTreino: string;
  objetivos: string[];
  outroObjetivo: string;
  nivelMotivacao: string;
  participouCompeticoes: string;
  desafios: string;
  aceitaNewsletter: boolean;
}

interface AuthContextType {
  isAuthenticated: boolean;
  user: QuizData | null;
  login: (quizData: QuizData) => void;
  logout: () => void;
  updateUser: (userData: Partial<QuizData>) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<QuizData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Verifica se há dados salvos no localStorage
    const savedAuth = localStorage.getItem('user_authenticated');
    const savedQuizData = localStorage.getItem('quiz_data');
    
    if (savedAuth === 'true' && savedQuizData) {
      try {
        setIsAuthenticated(true);
        setUser(JSON.parse(savedQuizData));
      } catch (error) {
        console.error('Erro ao carregar dados do usuário:', error);
        localStorage.removeItem('user_authenticated');
        localStorage.removeItem('quiz_data');
      }
    }
    
    setIsLoading(false);
  }, []);

  const login = (quizData: QuizData) => {
    localStorage.setItem('user_authenticated', 'true');
    localStorage.setItem('quiz_completed', 'true');
    localStorage.setItem('quiz_data', JSON.stringify(quizData));
    setIsAuthenticated(true);
    setUser(quizData);
  };

  const logout = () => {
    localStorage.removeItem('user_authenticated');
    localStorage.removeItem('quiz_completed');
    localStorage.removeItem('quiz_data');
    setIsAuthenticated(false);
    setUser(null);
  };

  const updateUser = (userData: Partial<QuizData>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      localStorage.setItem('quiz_data', JSON.stringify(updatedUser));
      setUser(updatedUser);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0D0D0D]">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00FF7F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout, updateUser, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
