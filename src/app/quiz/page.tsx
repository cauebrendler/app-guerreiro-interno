"use client";

import { useState } from 'react';
import { ChevronRight, ChevronLeft, Loader2, CheckCircle2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Tipos para os dados do quiz
interface QuizData {
  nome: string;
  idade: string;
  profissao: string;
  praticaArteMarcial: string;
  arteMarcial: string;
  frequenciaTreino: string;
  objetivos: string[];
  outroObjetivo: string;
  nivelMotivacao: string;
  participouCompeticoes: string;
  desafios: string;
  email: string;
  aceitaNewsletter: boolean;
}

const artesMarciais = [
  'Taekwondo',
  'Karate',
  'Jiu-Jitsu',
  'Judô',
  'Muay Thai',
  'Boxe',
  'Kung Fu',
  'Capoeira',
  'Krav Maga',
  'MMA',
  'Aikido',
  'Outro'
];

const objetivosOptions = [
  'Aprimoramento técnico',
  'Saúde e bem-estar',
  'Competição',
  'Autoconfiança',
  'Autodefesa',
  'Outro'
];

const depoimentos = [
  {
    nome: "Carlos Silva",
    texto: "Transformei minha prática com este app! A gamificação me mantém motivado todos os dias.",
    graduacao: "Faixa Preta - Taekwondo"
  },
  {
    nome: "Ana Rodrigues",
    texto: "Finalmente encontrei uma forma de acompanhar minha evolução de maneira clara e objetiva.",
    graduacao: "Faixa Roxa - Jiu-Jitsu"
  },
  {
    nome: "Pedro Santos",
    texto: "O sistema de pontos e graduações me ajudou a manter a disciplina que faltava nos treinos.",
    graduacao: "Faixa Azul - Judô"
  }
];

export default function QuizPage() {
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [quizData, setQuizData] = useState<QuizData>({
    nome: '',
    idade: '',
    profissao: '',
    praticaArteMarcial: '',
    arteMarcial: '',
    frequenciaTreino: '',
    objetivos: [],
    outroObjetivo: '',
    nivelMotivacao: '',
    participouCompeticoes: '',
    desafios: '',
    email: '',
    aceitaNewsletter: false
  });

  const updateData = (field: keyof QuizData, value: any) => {
    setQuizData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    // Validações básicas por etapa
    if (step === 1 && !quizData.nome.trim()) return;
    if (step === 2 && !quizData.idade) return;
    if (step === 3 && !quizData.profissao.trim()) return;
    if (step === 4 && !quizData.praticaArteMarcial) return;
    if (step === 5 && quizData.praticaArteMarcial === 'Sim' && !quizData.arteMarcial) return;
    if (step === 6 && !quizData.frequenciaTreino) return;
    if (step === 7 && quizData.objetivos.length === 0) return;
    if (step === 8 && !quizData.nivelMotivacao) return;
    if (step === 9 && !quizData.participouCompeticoes) return;
    if (step === 12 && !quizData.email.trim()) return;

    // Etapa 13 - Loading
    if (step === 12) {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep(step + 1);
      }, 3000);
      return;
    }

    setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  const toggleObjetivo = (objetivo: string) => {
    if (quizData.objetivos.includes(objetivo)) {
      updateData('objetivos', quizData.objetivos.filter(o => o !== objetivo));
    } else {
      updateData('objetivos', [...quizData.objetivos, objetivo]);
    }
  };

  const handleCheckout = () => {
    // Salva os dados do quiz no localStorage
    localStorage.setItem('quiz_data', JSON.stringify(quizData));
    localStorage.setItem('quiz_completed', 'true');
    
    // Redireciona para checkout usando Next.js router
    if (typeof window !== 'undefined') {
      window.location.href = '/checkout';
    }
  };

  // Etapa 0 - Tela de Abertura
  const renderStep0 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="text-center max-w-2xl mx-auto"
    >
      <div className="mb-8">
        <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#00FF7F] to-[#00CC66] rounded-full flex items-center justify-center">
          <Sparkles className="w-12 h-12 text-black" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-inter">
          Bem-vindo ao seu caminho de evolução nas Artes Marciais!
        </h1>
        <p className="text-xl text-gray-400 mb-8">
          Responda ao quiz e descubra como podemos te ajudar a alcançar seus objetivos!
        </p>
      </div>
      <button
        onClick={handleNext}
        className="bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black px-8 py-4 rounded-xl font-semibold text-lg hover:scale-105 transition-transform duration-300 flex items-center gap-2 mx-auto"
      >
        Começar Agora
        <ChevronRight className="w-5 h-5" />
      </button>
    </motion.div>
  );

  // Etapas 1-3 - Dados Básicos
  const renderStep1 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Qual é o seu nome?</h2>
      <p className="text-gray-400 mb-6">Vamos começar nos conhecendo melhor</p>
      <input
        type="text"
        value={quizData.nome}
        onChange={(e) => updateData('nome', e.target.value)}
        placeholder="Digite seu nome completo"
        className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:border-[#00FF7F] focus:outline-none transition-colors"
        autoFocus
      />
    </motion.div>
  );

  const renderStep2 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Qual é a sua idade?</h2>
      <p className="text-gray-400 mb-6">Isso nos ajuda a personalizar sua experiência</p>
      <input
        type="number"
        value={quizData.idade}
        onChange={(e) => updateData('idade', e.target.value)}
        placeholder="Digite sua idade"
        min="1"
        max="120"
        className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:border-[#00FF7F] focus:outline-none transition-colors"
        autoFocus
      />
    </motion.div>
  );

  const renderStep3 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Qual é a sua profissão?</h2>
      <p className="text-gray-400 mb-6">Entender sua rotina nos ajuda a criar um plano adequado</p>
      <input
        type="text"
        value={quizData.profissao}
        onChange={(e) => updateData('profissao', e.target.value)}
        placeholder="Digite sua profissão"
        className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:border-[#00FF7F] focus:outline-none transition-colors"
        autoFocus
      />
    </motion.div>
  );

  // Etapa 4 - Checagem da Prática
  const renderStep4 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Você pratica artes marciais?</h2>
      <p className="text-gray-400 mb-6">Queremos saber sobre sua experiência atual</p>
      <div className="space-y-3">
        {['Sim', 'Não'].map((option) => (
          <button
            key={option}
            onClick={() => {
              updateData('praticaArteMarcial', option);
              setTimeout(handleNext, 300);
            }}
            className={`w-full p-6 rounded-xl border-2 transition-all duration-300 text-left ${
              quizData.praticaArteMarcial === option
                ? 'border-[#00FF7F] bg-[#00FF7F]/10'
                : 'border-[#2A2A2A] hover:border-[#00FF7F]/50 bg-[#1A1A1A]'
            }`}
          >
            <span className="text-white font-semibold text-lg">{option}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );

  // Etapa 5 - Arte Marcial
  const renderStep5 = () => {
    if (quizData.praticaArteMarcial === 'Não') {
      // Pula para próxima etapa relevante
      setTimeout(() => setStep(11), 100);
      return null;
    }

    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="max-w-2xl mx-auto"
      >
        <h2 className="text-3xl font-bold text-white mb-2">Qual arte marcial você pratica?</h2>
        <p className="text-gray-400 mb-6">Selecione a principal ou digite outra</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
          {artesMarciais.map((arte) => (
            <button
              key={arte}
              onClick={() => {
                updateData('arteMarcial', arte);
              }}
              className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                quizData.arteMarcial === arte
                  ? 'border-[#00FF7F] bg-[#00FF7F]/10'
                  : 'border-[#2A2A2A] hover:border-[#00FF7F]/50 bg-[#1A1A1A]'
              }`}
            >
              <span className="text-white font-medium">{arte}</span>
            </button>
          ))}
        </div>
        {quizData.arteMarcial === 'Outro' && (
          <input
            type="text"
            placeholder="Digite qual arte marcial"
            className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:border-[#00FF7F] focus:outline-none transition-colors"
          />
        )}
      </motion.div>
    );
  };

  // Etapa 6 - Frequência de Treino
  const renderStep6 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Quantas vezes por semana você treina?</h2>
      <p className="text-gray-400 mb-6">Isso nos ajuda a entender sua dedicação</p>
      <div className="space-y-3">
        {['1-2 vezes', '3-4 vezes', '5 ou mais vezes'].map((option) => (
          <button
            key={option}
            onClick={() => {
              updateData('frequenciaTreino', option);
              setTimeout(handleNext, 300);
            }}
            className={`w-full p-6 rounded-xl border-2 transition-all duration-300 text-left ${
              quizData.frequenciaTreino === option
                ? 'border-[#00FF7F] bg-[#00FF7F]/10'
                : 'border-[#2A2A2A] hover:border-[#00FF7F]/50 bg-[#1A1A1A]'
            }`}
          >
            <span className="text-white font-semibold text-lg">{option}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );

  // Etapa 7 - Objetivos
  const renderStep7 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Quais são seus principais objetivos?</h2>
      <p className="text-gray-400 mb-6">Selecione todos que se aplicam</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
        {objetivosOptions.map((objetivo) => (
          <button
            key={objetivo}
            onClick={() => toggleObjetivo(objetivo)}
            className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
              quizData.objetivos.includes(objetivo)
                ? 'border-[#00FF7F] bg-[#00FF7F]/10'
                : 'border-[#2A2A2A] hover:border-[#00FF7F]/50 bg-[#1A1A1A]'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                quizData.objetivos.includes(objetivo)
                  ? 'border-[#00FF7F] bg-[#00FF7F]'
                  : 'border-gray-600'
              }`}>
                {quizData.objetivos.includes(objetivo) && (
                  <CheckCircle2 className="w-4 h-4 text-black" />
                )}
              </div>
              <span className="text-white font-medium">{objetivo}</span>
            </div>
          </button>
        ))}
      </div>
      {quizData.objetivos.includes('Outro') && (
        <input
          type="text"
          value={quizData.outroObjetivo}
          onChange={(e) => updateData('outroObjetivo', e.target.value)}
          placeholder="Descreva seu objetivo"
          className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:border-[#00FF7F] focus:outline-none transition-colors"
        />
      )}
    </motion.div>
  );

  // Etapa 8 - Nível de Motivação
  const renderStep8 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Como você se sente em relação à sua motivação?</h2>
      <p className="text-gray-400 mb-6">Seja honesto, isso nos ajuda a te apoiar melhor</p>
      <div className="space-y-3">
        {['Muito motivado', 'Moderadamente motivado', 'Pouco motivado', 'Sem motivação'].map((option) => (
          <button
            key={option}
            onClick={() => {
              updateData('nivelMotivacao', option);
              setTimeout(handleNext, 300);
            }}
            className={`w-full p-6 rounded-xl border-2 transition-all duration-300 text-left ${
              quizData.nivelMotivacao === option
                ? 'border-[#00FF7F] bg-[#00FF7F]/10'
                : 'border-[#2A2A2A] hover:border-[#00FF7F]/50 bg-[#1A1A1A]'
            }`}
          >
            <span className="text-white font-semibold text-lg">{option}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );

  // Etapa 9 - Competições
  const renderStep9 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Você já participou de competições?</h2>
      <p className="text-gray-400 mb-6">Queremos entender sua experiência competitiva</p>
      <div className="space-y-3">
        {['Sim', 'Não'].map((option) => (
          <button
            key={option}
            onClick={() => {
              updateData('participouCompeticoes', option);
              setTimeout(handleNext, 300);
            }}
            className={`w-full p-6 rounded-xl border-2 transition-all duration-300 text-left ${
              quizData.participouCompeticoes === option
                ? 'border-[#00FF7F] bg-[#00FF7F]/10'
                : 'border-[#2A2A2A] hover:border-[#00FF7F]/50 bg-[#1A1A1A]'
            }`}
          >
            <span className="text-white font-semibold text-lg">{option}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );

  // Etapa 10 - Desafios
  const renderStep10 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Quais desafios você enfrenta atualmente?</h2>
      <p className="text-gray-400 mb-6">Compartilhe suas dificuldades para que possamos ajudar</p>
      <textarea
        value={quizData.desafios}
        onChange={(e) => updateData('desafios', e.target.value)}
        placeholder="Descreva seus principais desafios na prática de artes marciais..."
        rows={6}
        className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:border-[#00FF7F] focus:outline-none transition-colors resize-none"
        autoFocus
      />
    </motion.div>
  );

  // Etapa 11 - Resumo
  const renderStep11 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-2xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Revise suas informações</h2>
      <p className="text-gray-400 mb-6">Confira se está tudo correto antes de continuar</p>
      
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 space-y-4">
        <div>
          <p className="text-gray-400 text-sm">Nome</p>
          <p className="text-white font-semibold">{quizData.nome}</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm">Idade</p>
            <p className="text-white font-semibold">{quizData.idade} anos</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">Profissão</p>
            <p className="text-white font-semibold">{quizData.profissao}</p>
          </div>
        </div>
        {quizData.praticaArteMarcial === 'Sim' && (
          <>
            <div>
              <p className="text-gray-400 text-sm">Arte Marcial</p>
              <p className="text-white font-semibold">{quizData.arteMarcial}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Frequência de Treino</p>
              <p className="text-white font-semibold">{quizData.frequenciaTreino}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Objetivos</p>
              <p className="text-white font-semibold">{quizData.objetivos.join(', ')}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Nível de Motivação</p>
              <p className="text-white font-semibold">{quizData.nivelMotivacao}</p>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );

  // Etapa 12 - Captura de Email
  const renderStep12 = () => (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2">Quase lá!</h2>
      <p className="text-gray-400 mb-6">Digite seu e-mail para receber seu plano personalizado</p>
      <input
        type="email"
        value={quizData.email}
        onChange={(e) => updateData('email', e.target.value)}
        placeholder="seu@email.com"
        className="w-full bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl px-6 py-4 text-white placeholder-gray-500 focus:border-[#00FF7F] focus:outline-none transition-colors mb-4"
        autoFocus
      />
      <label className="flex items-center gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={quizData.aceitaNewsletter}
          onChange={(e) => updateData('aceitaNewsletter', e.target.checked)}
          className="w-5 h-5 rounded border-2 border-gray-600 bg-[#1A1A1A] checked:bg-[#00FF7F] checked:border-[#00FF7F] cursor-pointer"
        />
        <span className="text-gray-400 text-sm">
          Aceito receber dicas e novidades sobre artes marciais
        </span>
      </label>
    </motion.div>
  );

  // Etapa 13 - Loading
  const renderStep13 = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center max-w-xl mx-auto"
    >
      <Loader2 className="w-16 h-16 text-[#00FF7F] animate-spin mx-auto mb-6" />
      <h2 className="text-3xl font-bold text-white mb-4">Analisando suas respostas...</h2>
      <p className="text-gray-400 text-lg">
        Estamos preparando um plano especial para você!
      </p>
    </motion.div>
  );

  // Etapa 14 - Resultados
  const renderStep14 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center max-w-2xl mx-auto"
    >
      <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-[#00FF7F] to-[#00CC66] rounded-full flex items-center justify-center">
        <CheckCircle2 className="w-12 h-12 text-black" />
      </div>
      <h2 className="text-4xl font-bold text-white mb-4">Parabéns, {quizData.nome.split(' ')[0]}!</h2>
      <p className="text-xl text-gray-400 mb-8">
        Obrigado por suas respostas! Em breve, você receberá um plano personalizado que se adapta ao seu estilo de vida e objetivos.
      </p>
      <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6 text-left">
        <h3 className="text-xl font-bold text-white mb-4">Seu Plano Personalizado Inclui:</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#00FF7F] mt-0.5 flex-shrink-0" />
            <span className="text-gray-300">Treinos adaptados ao seu nível e objetivos</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#00FF7F] mt-0.5 flex-shrink-0" />
            <span className="text-gray-300">Sistema de gamificação para manter sua motivação</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#00FF7F] mt-0.5 flex-shrink-0" />
            <span className="text-gray-300">Acompanhamento diário do seu progresso</span>
          </li>
          <li className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#00FF7F] mt-0.5 flex-shrink-0" />
            <span className="text-gray-300">Conteúdo exclusivo sobre filosofia marcial</span>
          </li>
        </ul>
      </div>
    </motion.div>
  );

  // Etapa 15 - Benefícios
  const renderStep15 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-6 text-center">Por que escolher o Guerreiro Interno?</h2>
      
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
          <div className="w-12 h-12 bg-[#00FF7F]/10 rounded-lg flex items-center justify-center mb-4">
            <Sparkles className="w-6 h-6 text-[#00FF7F]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Gamificação Inteligente</h3>
          <p className="text-gray-400">
            Sistema de pontos, graduações e conquistas que tornam sua evolução visível e motivadora.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
          <div className="w-12 h-12 bg-[#00FF7F]/10 rounded-lg flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6 text-[#00FF7F]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Acompanhamento Diário</h3>
          <p className="text-gray-400">
            Registre seus treinos, leituras e conquistas. Veja seu progresso em tempo real.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
          <div className="w-12 h-12 bg-[#00FF7F]/10 rounded-lg flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6 text-[#00FF7F]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Conteúdo Exclusivo</h3>
          <p className="text-gray-400">
            Acesso a capítulos sobre filosofia marcial, técnicas e desenvolvimento pessoal.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
          <div className="w-12 h-12 bg-[#00FF7F]/10 rounded-lg flex items-center justify-center mb-4">
            <CheckCircle2 className="w-6 h-6 text-[#00FF7F]" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Exercícios Práticos</h3>
          <p className="text-gray-400">
            Biblioteca completa de exercícios físicos e mentais para complementar seus treinos.
          </p>
        </div>
      </div>
    </motion.div>
  );

  // Etapa 16 - Prova Social
  const renderStep16 = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-2 text-center">O que nossos guerreiros dizem</h2>
      <p className="text-gray-400 mb-8 text-center">Junte-se a centenas de praticantes que transformaram suas vidas</p>
      
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {depoimentos.map((depoimento, index) => (
          <div key={index} className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl p-6">
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-[#00FF7F]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <p className="text-gray-300 mb-4 italic">"{depoimento.texto}"</p>
            <div>
              <p className="text-white font-semibold">{depoimento.nome}</p>
              <p className="text-gray-500 text-sm">{depoimento.graduacao}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={handleCheckout}
          className="bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black px-12 py-5 rounded-xl font-bold text-xl hover:scale-105 transition-transform duration-300 inline-flex items-center gap-3"
        >
          Começar Minha Jornada Agora
          <ChevronRight className="w-6 h-6" />
        </button>
        <p className="text-gray-400 text-sm mt-4">
          Acesso imediato após a confirmação do pagamento
        </p>
      </div>
    </motion.div>
  );

  const renderStep = () => {
    switch (step) {
      case 0: return renderStep0();
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      case 5: return renderStep5();
      case 6: return renderStep6();
      case 7: return renderStep7();
      case 8: return renderStep8();
      case 9: return renderStep9();
      case 10: return renderStep10();
      case 11: return renderStep11();
      case 12: return renderStep12();
      case 13: return renderStep13();
      case 14: return renderStep14();
      case 15: return renderStep15();
      case 16: return renderStep16();
      default: return renderStep0();
    }
  };

  const totalSteps = 16;
  const progress = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-[#0D0D0D] py-8 px-4">
      {/* Barra de Progresso */}
      {step > 0 && step < 13 && (
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-400 text-sm">Progresso</span>
            <span className="text-[#00FF7F] text-sm font-semibold">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-[#1A1A1A] rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-[#00FF7F] to-[#00CC66] rounded-full"
            />
          </div>
        </div>
      )}

      {/* Conteúdo do Quiz */}
      <div className="max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>

        {/* Botões de Navegação */}
        {step > 0 && step < 13 && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center justify-between mt-8 max-w-xl mx-auto"
          >
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
                Voltar
              </button>
            )}
            <button
              onClick={handleNext}
              className="ml-auto bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300 flex items-center gap-2"
            >
              {step === 12 ? 'Finalizar' : 'Continuar'}
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {/* Botão Continuar para etapas finais */}
        {(step === 14 || step === 15) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mt-8"
          >
            <button
              onClick={handleNext}
              className="bg-gradient-to-r from-[#00FF7F] to-[#00CC66] text-black px-8 py-3 rounded-xl font-semibold hover:scale-105 transition-transform duration-300 flex items-center gap-2"
            >
              Continuar
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
