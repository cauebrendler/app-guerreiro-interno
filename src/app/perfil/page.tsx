"use client";

import { useState, useEffect } from 'react';
import { User, Mail, Briefcase, Calendar, Target, TrendingUp, Award, Edit2, Save } from 'lucide-react';

interface UserProfile {
  nome: string;
  idade: string;
  profissao: string;
  email: string;
  praticaArteMarcial: string;
  arteMarcial: string;
  frequenciaTreino: string;
  objetivos: string[];
  nivelMotivacao: string;
  participouCompeticoes: string;
  desafios: string;
}

export default function PerfilPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [editedProfile, setEditedProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    // Carrega dados do quiz do localStorage
    const quizData = localStorage.getItem('quiz_data');
    if (quizData) {
      const parsedData = JSON.parse(quizData);
      setProfile(parsedData);
      setEditedProfile(parsedData);
    } else {
      // Dados mockados para demonstração
      const mockData: UserProfile = {
        nome: 'João Silva',
        idade: '28',
        profissao: 'Desenvolvedor',
        email: 'joao@email.com',
        praticaArteMarcial: 'Sim',
        arteMarcial: 'Taekwondo',
        frequenciaTreino: '3-4 vezes',
        objetivos: ['Aprimoramento técnico', 'Saúde e bem-estar'],
        nivelMotivacao: 'Muito motivado',
        participouCompeticoes: 'Sim',
        desafios: 'Manter a consistência nos treinos'
      };
      setProfile(mockData);
      setEditedProfile(mockData);
    }
  }, []);

  const handleSave = () => {
    if (editedProfile) {
      localStorage.setItem('quiz_data', JSON.stringify(editedProfile));
      setProfile(editedProfile);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
  };

  const updateField = (field: keyof UserProfile, value: any) => {
    if (editedProfile) {
      setEditedProfile({ ...editedProfile, [field]: value });
    }
  };

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#00FF7F] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-400">Carregando perfil...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 md:px-6 py-6 max-w-5xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white font-inter">
            Meu Perfil
          </h1>
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 bg-[#1A1A1A] border border-[#2A2A2A] text-white px-4 py-2 rounded-xl hover:border-[#00FF7F] transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Editar
            </button>
          ) : (
            <div className="flex gap-2">
              <button
                onClick={handleCancel}
                className="px-4 py-2 bg-[#1A1A1A] border border-[#2A2A2A] text-white rounded-xl hover:border-red-500 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black px-4 py-2 rounded-xl font-semibold hover:scale-105 transition-transform"
              >
                <Save className="w-4 h-4" />
                Salvar
              </button>
            </div>
          )}
        </div>
        <p className="text-gray-400">
          Gerencie suas informações pessoais e preferências
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Coluna Esquerda - Avatar e Info Básica */}
        <div className="lg:col-span-1">
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6">
            {/* Avatar */}
            <div className="flex flex-col items-center mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-[#00FF7F] to-[#00CC66] rounded-full flex items-center justify-center mb-4">
                <User className="w-16 h-16 text-black" />
              </div>
              <h2 className="text-2xl font-bold text-white text-center mb-1">
                {profile.nome}
              </h2>
              <p className="text-gray-400 text-sm">{profile.profissao}</p>
            </div>

            {/* Stats Rápidas */}
            <div className="space-y-3 pt-6 border-t border-[#2A2A2A]">
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Graduação</span>
                <span className="text-white font-semibold">Faixa Branca</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Pontos Totais</span>
                <span className="text-[#00FF7F] font-bold">3.5k</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Sequência</span>
                <span className="text-white font-semibold">7 dias</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400 text-sm">Membro desde</span>
                <span className="text-white font-semibold">Jan 2024</span>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita - Informações Detalhadas */}
        <div className="lg:col-span-2 space-y-6">
          {/* Informações Pessoais */}
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <User className="w-5 h-5 text-[#00FF7F]" />
              Informações Pessoais
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Nome Completo</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile?.nome || ''}
                    onChange={(e) => updateField('nome', e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors"
                  />
                ) : (
                  <p className="text-white font-semibold">{profile.nome}</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Idade</label>
                {isEditing ? (
                  <input
                    type="number"
                    value={editedProfile?.idade || ''}
                    onChange={(e) => updateField('idade', e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors"
                  />
                ) : (
                  <p className="text-white font-semibold">{profile.idade} anos</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">E-mail</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedProfile?.email || ''}
                    onChange={(e) => updateField('email', e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors"
                  />
                ) : (
                  <p className="text-white font-semibold">{profile.email}</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Profissão</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile?.profissao || ''}
                    onChange={(e) => updateField('profissao', e.target.value)}
                    className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors"
                  />
                ) : (
                  <p className="text-white font-semibold">{profile.profissao}</p>
                )}
              </div>
            </div>
          </div>

          {/* Prática de Artes Marciais */}
          {profile.praticaArteMarcial === 'Sim' && (
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Award className="w-5 h-5 text-[#00FF7F]" />
                Prática de Artes Marciais
              </h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Arte Marcial</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={editedProfile?.arteMarcial || ''}
                      onChange={(e) => updateField('arteMarcial', e.target.value)}
                      className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors"
                    />
                  ) : (
                    <p className="text-white font-semibold">{profile.arteMarcial}</p>
                  )}
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Frequência de Treino</label>
                  {isEditing ? (
                    <select
                      value={editedProfile?.frequenciaTreino || ''}
                      onChange={(e) => updateField('frequenciaTreino', e.target.value)}
                      className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors"
                    >
                      <option value="1-2 vezes">1-2 vezes</option>
                      <option value="3-4 vezes">3-4 vezes</option>
                      <option value="5 ou mais vezes">5 ou mais vezes</option>
                    </select>
                  ) : (
                    <p className="text-white font-semibold">{profile.frequenciaTreino}</p>
                  )}
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Nível de Motivação</label>
                  {isEditing ? (
                    <select
                      value={editedProfile?.nivelMotivacao || ''}
                      onChange={(e) => updateField('nivelMotivacao', e.target.value)}
                      className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors"
                    >
                      <option value="Muito motivado">Muito motivado</option>
                      <option value="Moderadamente motivado">Moderadamente motivado</option>
                      <option value="Pouco motivado">Pouco motivado</option>
                      <option value="Sem motivação">Sem motivação</option>
                    </select>
                  ) : (
                    <p className="text-white font-semibold">{profile.nivelMotivacao}</p>
                  )}
                </div>
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Participou de Competições</label>
                  <p className="text-white font-semibold">{profile.participouCompeticoes}</p>
                </div>
              </div>
            </div>
          )}

          {/* Objetivos */}
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Target className="w-5 h-5 text-[#00FF7F]" />
              Meus Objetivos
            </h3>
            <div className="flex flex-wrap gap-2">
              {profile.objetivos.map((objetivo, index) => (
                <span
                  key={index}
                  className="bg-[#00FF7F]/10 border border-[#00FF7F]/30 text-[#00FF7F] px-4 py-2 rounded-full text-sm font-medium"
                >
                  {objetivo}
                </span>
              ))}
            </div>
          </div>

          {/* Desafios */}
          {profile.desafios && (
            <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-2xl p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#00FF7F]" />
                Desafios Atuais
              </h3>
              {isEditing ? (
                <textarea
                  value={editedProfile?.desafios || ''}
                  onChange={(e) => updateField('desafios', e.target.value)}
                  rows={4}
                  className="w-full bg-[#0D0D0D] border border-[#2A2A2A] rounded-xl px-4 py-3 text-white focus:border-[#00FF7F] focus:outline-none transition-colors resize-none"
                />
              ) : (
                <p className="text-gray-300">{profile.desafios}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
