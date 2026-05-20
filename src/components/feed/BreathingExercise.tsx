'use client';

import { useState, useEffect } from 'react';
import { useI18n } from '@/components/providers/I18nProvider';

type Technique = '478' | 'box';
type Phase = 'inhale' | 'hold' | 'exhale' | 'holdEmpty';

interface PhaseConfig {
  name: Phase;
  duration: number; // em segundos
  scaleStart: number;
  scaleEnd: number;
  colorClass: string; // classe de cor / glow
}

const LOCALIZED = {
  pt: {
    title: 'Respira Comigo 🧘',
    subtitle: 'Um momento para recuperar a calma, desacelerar o coração e encontrar clareza',
    close: 'Voltar ao Chat',
    inhale: 'Inspire pelo nariz...',
    hold: 'Segure a respiração...',
    exhale: 'Expire lentamente pela boca...',
    holdEmpty: 'Mantenha os pulmões vazios...',
    technique: 'Técnica de Respiração',
    technique478: 'Método 4-7-8 (Calma profunda & Sono)',
    techniqueBox: 'Box Breathing (Alívio de Pânico & Foco)',
    desc478: '4s Inspirar • 7s Reter • 8s Expirar. Excelente para acalmar o sistema nervoso rapidamente.',
    descBox: '4s Inspirar • 4s Reter • 4s Expirar • 4s Reter Vazio. Conhecido método usado para reequilíbrio emocional sob extrema pressão.',
    start: 'Iniciar Exercício',
    pause: 'Pausar',
    resume: 'Continuar',
    reset: 'Reiniciar',
    completedCycles: 'Ciclos completados',
    completedMsg: 'Muito bem! Você está fazendo um ótimo trabalho cuidando de você. 💛'
  },
  en: {
    title: 'Breathe With Me 🧘',
    subtitle: 'A moment to restore calm, slow down your heart, and find clarity',
    close: 'Back to Chat',
    inhale: 'Inhale through your nose...',
    hold: 'Hold your breath...',
    exhale: 'Exhale slowly through your mouth...',
    holdEmpty: 'Keep lungs empty...',
    technique: 'Breathing Technique',
    technique478: '4-7-8 Method (Deep Calm & Sleep)',
    techniqueBox: 'Box Breathing (Panic Relief & Focus)',
    desc478: '4s Inhale • 7s Hold • 8s Exhale. Highly effective at calming the nervous system rapidly.',
    descBox: '4s Inhale • 4s Hold • 4s Exhale • 4s Empty Hold. Known technique used to restore emotional balance under extreme pressure.',
    start: 'Start Exercise',
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Reset',
    completedCycles: 'Completed cycles',
    completedMsg: 'Well done! You are doing a great job taking care of yourself. 💛'
  },
  es: {
    title: 'Respira Conmigo 🧘',
    subtitle: 'Un momento para recuperar la calma, desacelerar tu mente y encontrar claridad',
    close: 'Volver al Chat',
    inhale: 'Inhala por la nariz...',
    hold: 'Mantén el aire...',
    exhale: 'Exhala lentamente por la boca...',
    holdEmpty: 'Mantén los pulmones vacíos...',
    technique: 'Técnica de Respiración',
    technique478: 'Método 4-7-8 (Calma profunda & Sueño)',
    techniqueBox: 'Box Breathing (Alivio del Pánico & Enfoque)',
    desc478: '4s Inhalar • 7s Retener • 8s Exhalar. Excelente para tranquilizar el sistema nervioso.',
    descBox: '4s Inhalar • 4s Retener • 4s Exhalar • 4s Retener Vacío. Utilizado para el equilibrio emocional.',
    start: 'Iniciar Ejercicio',
    pause: 'Pausar',
    resume: 'Continuar',
    reset: 'Reiniciar',
    completedCycles: 'Ciclos completados',
    completedMsg: '¡Muy bien! Estás haciendo un gran trabajo cuidando de ti. 💛'
  },
  fr: {
    title: 'Respire Avec Moi 🧘',
    subtitle: 'Un moment pour retrouver le calme, ralentir le rythme et y voir plus clair',
    close: 'Retour au Chat',
    inhale: 'Inspirez par le nez...',
    hold: 'Retenez votre souffle...',
    exhale: 'Expirez lentement par la bouche...',
    holdEmpty: 'Gardez les poumons vides...',
    technique: 'Technique de Respiration',
    technique478: 'Méthode 4-7-8 (Calme Profond & Sommeil)',
    techniqueBox: 'Box Breathing (Anti-Panique & Concentration)',
    desc478: '4s Inspirer • 7s Bloquer • 8s Expirer. Idéal pour apaiser le système nerveux.',
    descBox: '4s Inspirer • 4s Bloquer • 4s Expirer • 4s Poumons Vides. Utilisé pour retrouver son équilibre sous pression.',
    start: 'Commencer',
    pause: 'Pause',
    resume: 'Reprendre',
    reset: 'Réinitialiser',
    completedCycles: 'Cycles complétés',
    completedMsg: 'Très bien ! Vous faites un excellent travail pour prendre soin de vous. 💛'
  }
};

interface BreathingExerciseProps {
  onClose: () => void;
}

export default function BreathingExercise({ onClose }: BreathingExerciseProps) {
  const { locale } = useI18n();
  const text = LOCALIZED[locale as 'pt' | 'en' | 'es' | 'fr'] || LOCALIZED['pt'];

  const [technique, setTechnique] = useState<Technique>('478');
  const [isActive, setIsActive] = useState(false);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [timeLeftInPhase, setTimeLeftInPhase] = useState(0);
  const [elapsedInPhase, setElapsedInPhase] = useState(0);
  const [completedCycles, setCompletedCycles] = useState(0);

  // Configurações das fases para cada técnica
  const phases478: PhaseConfig[] = [
    { name: 'inhale', duration: 4, scaleStart: 1.0, scaleEnd: 2.0, colorClass: 'from-emerald-400/30 to-teal-400/30 border-emerald-500/40 shadow-[0_0_50px_rgba(16,185,129,0.35)]' },
    { name: 'hold', duration: 7, scaleStart: 2.0, scaleEnd: 2.0, colorClass: 'from-amber-400/30 to-orange-400/30 border-amber-500/40 shadow-[0_0_50px_rgba(245,158,11,0.35)]' },
    { name: 'exhale', duration: 8, scaleStart: 2.0, scaleEnd: 1.0, colorClass: 'from-violet-400/30 to-indigo-400/30 border-violet-500/40 shadow-[0_0_50px_rgba(139,92,246,0.35)]' }
  ];

  const phasesBox: PhaseConfig[] = [
    { name: 'inhale', duration: 4, scaleStart: 1.0, scaleEnd: 2.0, colorClass: 'from-emerald-400/30 to-teal-400/30 border-emerald-500/40 shadow-[0_0_50px_rgba(16,185,129,0.35)]' },
    { name: 'hold', duration: 4, scaleStart: 2.0, scaleEnd: 2.0, colorClass: 'from-amber-400/30 to-orange-400/30 border-amber-500/40 shadow-[0_0_50px_rgba(245,158,11,0.35)]' },
    { name: 'exhale', duration: 4, scaleStart: 2.0, scaleEnd: 1.0, colorClass: 'from-violet-400/30 to-indigo-400/30 border-violet-500/40 shadow-[0_0_50px_rgba(139,92,246,0.35)]' },
    { name: 'holdEmpty', duration: 4, scaleStart: 1.0, scaleEnd: 1.0, colorClass: 'from-zinc-500/20 to-slate-500/20 border-zinc-500/30 shadow-[0_0_40px_rgba(113,113,122,0.2)]' }
  ];

  const activePhases = technique === '478' ? phases478 : phasesBox;
  const currentPhase = activePhases[currentPhaseIndex];

  const handleSelectTechnique = (tech: Technique) => {
    setTechnique(tech);
    setIsActive(false);
    setCurrentPhaseIndex(0);
    const phases = tech === '478' ? phases478 : phasesBox;
    setTimeLeftInPhase(phases[0].duration * 10);
    setElapsedInPhase(0);
    setCompletedCycles(0);
  };

  // Controle de som ou vibração sutil simulado via micro-atraso visual
  useEffect(() => {
    let timer: NodeJS.Timeout;

    if (isActive) {
      timer = setInterval(() => {
        setTimeLeftInPhase((prev) => {
          if (prev <= 1) {
            // Ir para a próxima fase
            setCurrentPhaseIndex((prevIdx) => {
              const nextIdx = (prevIdx + 1) % activePhases.length;
              
              // Se deu a volta completa na técnica, adiciona um ciclo concluído
              if (nextIdx === 0) {
                setCompletedCycles((c) => c + 1);
              }
              
              setTimeLeftInPhase(activePhases[nextIdx].duration * 10);
              setElapsedInPhase(0);
              return nextIdx;
            });
            return 0;
          }
          setElapsedInPhase((e) => e + 1);
          return prev - 1;
        });
      }, 100); // 100ms ticks para suavidade nos tempos ou controle fino
    }

    return () => clearInterval(timer);
  }, [isActive, activePhases, currentPhaseIndex]);

  // Cálculo da escala do círculo em tempo real para suavidade 60fps
  const getScale = () => {
    // Como rodamos em ticks de 100ms, a duração real em ticks é duration * 10
    const totalTicks = currentPhase.duration * 10;
    const currentTick = elapsedInPhase;
    
    // Progresso linear puro (de 0.0 a 1.0)
    const rawProgress = Math.min(currentTick / totalTicks, 1.0);

    // Easing 'Sine In Out' - Imita perfeitamente o pulmão/diafragma humano
    // Começa suave, acelera no meio e desacelera suavemente no fim.
    const progress = -(Math.cos(Math.PI * rawProgress) - 1) / 2;

    const start = currentPhase.scaleStart;
    const end = currentPhase.scaleEnd;
    
    // Interpolação orgânica
    return start + (end - start) * progress;
  };

  const currentScale = getScale();

  const handleStartStop = () => {
    if (!isActive && timeLeftInPhase === 0) {
      setTimeLeftInPhase(activePhases[0].duration * 10);
      setCurrentPhaseIndex(0);
      setElapsedInPhase(0);
    }
    setIsActive(!isActive);
  };

  const handleReset = () => {
    setIsActive(false);
    setCurrentPhaseIndex(0);
    setTimeLeftInPhase(activePhases[0].duration * 10);
    setElapsedInPhase(0);
    setCompletedCycles(0);
  };

  const getInstructionText = () => {
    switch (currentPhase.name) {
      case 'inhale': return text.inhale;
      case 'hold': return text.hold;
      case 'exhale': return text.exhale;
      case 'holdEmpty': return text.holdEmpty;
      default: return '';
    }
  };



  return (
    <div className="absolute inset-0 z-40 flex flex-col bg-black/75 backdrop-blur-2xl p-4 sm:p-6 overflow-y-auto animate-fade-in text-white rounded-xl border border-white/[0.08]">
      {/* Top Header */}
      <div className="flex items-center justify-between shrink-0 mb-6 border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧘</span>
          <div>
            <h2 className="text-lg font-bold text-gradient-linear tracking-tight" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>
              {text.title}
            </h2>
            <p className="text-[10px] sm:text-xs text-zinc-400 font-light">{text.subtitle}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="btn-linear-secondary !py-1.5 !px-3.5 !text-xs !rounded-full opacity-80 hover:opacity-100 transition-all cursor-pointer flex items-center gap-1.5"
        >
          <span>✕</span> {text.close}
        </button>
      </div>

      {/* Main Container Layout */}
      <div className="flex-1 flex flex-col lg:flex-row gap-6 items-center justify-center min-h-0">
        
        {/* Left Side: Breathing Circle Visualizer */}
        <div className="flex-1 flex flex-col items-center justify-center p-4 relative min-h-[300px] w-full">
          {/* Outer rotating rings for luxury feeling */}
          <div className="absolute w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] rounded-full border border-white/[0.02] animate-spin" style={{ animationDuration: '40s' }} />
          <div className="absolute w-[200px] h-[200px] sm:w-[240px] sm:h-[240px] rounded-full border border-white/[0.04] border-dashed animate-spin" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />

          {/* Central Breathing Ring */}
          <div 
            className={`w-[110px] h-[110px] sm:w-[130px] sm:h-[130px] rounded-full bg-gradient-to-tr border-2 flex items-center justify-center transition-all duration-100 ease-linear relative z-10 ${currentPhase.colorClass}`}
            style={{ transform: `scale(${currentScale})` }}
          >
            {/* Soft inner core */}
            <div className="w-[85%] h-[85%] bg-black/40 backdrop-blur-md rounded-full flex flex-col items-center justify-center text-center">
              {/* Central Seconds Indicator */}
              <span className="text-xl sm:text-2xl font-bold tracking-tight text-white font-mono">
                {Math.ceil(timeLeftInPhase / 10)}s
              </span>
              <span className="text-[7px] tracking-[0.2em] text-zinc-500 uppercase font-semibold">
                {currentPhase.name === 'holdEmpty' ? 'hold' : currentPhase.name}
              </span>
            </div>
          </div>

          {/* Dynamic Instructions Text */}
          <div className="text-center mt-12 h-16 flex flex-col justify-center relative z-20 px-4">
            <p className="text-sm sm:text-base font-bold text-white transition-all animate-pulse-soft">
              {isActive ? getInstructionText() : text.start}
            </p>
            {completedCycles > 0 && (
              <p className="text-[10px] text-violet-400 font-medium tracking-wide mt-2">
                {text.completedCycles}: <span className="font-mono text-xs font-bold">{completedCycles}</span>
              </p>
            )}
          </div>
        </div>

        {/* Right Side: Techniques & Control Panel */}
        <div className="w-full lg:w-80 shrink-0 flex flex-col gap-4 relative z-20">
          
          {/* Technique Selector */}
          <div className="linear-card !p-4 border border-white/[0.05] bg-black/35 rounded-xl flex flex-col gap-3">
            <span className="text-[10px] font-bold text-zinc-400 tracking-[0.2em] uppercase">{text.technique}</span>
            
            <div className="flex flex-col gap-2">
              <button
                onClick={() => handleSelectTechnique('478')}
                disabled={isActive}
                className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex flex-col gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  technique === '478'
                    ? 'bg-violet-500/10 border-violet-500/30 text-white'
                    : 'bg-white/[0.01] border-white/[0.04] text-zinc-400 hover:bg-white/[0.03] hover:border-white/[0.08]'
                }`}
              >
                <span className="font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  {text.technique478}
                </span>
                <span className="text-[10px] text-zinc-500 leading-relaxed font-light">{text.desc478}</span>
              </button>

              <button
                onClick={() => handleSelectTechnique('box')}
                disabled={isActive}
                className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex flex-col gap-1 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                  technique === 'box'
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-white'
                    : 'bg-white/[0.01] border-white/[0.04] text-zinc-400 hover:bg-white/[0.03] hover:border-white/[0.08]'
                }`}
              >
                <span className="font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {text.techniqueBox}
                </span>
                <span className="text-[10px] text-zinc-500 leading-relaxed font-light">{text.descBox}</span>
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col gap-2">
            <button
              onClick={handleStartStop}
              className={`w-full py-3 rounded-lg text-xs font-bold tracking-wider transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] cursor-pointer shadow-lg flex items-center justify-center gap-2 ${
                isActive
                  ? 'bg-amber-600 hover:bg-amber-500 text-white shadow-amber-900/20'
                  : 'bg-white hover:bg-zinc-200 text-black shadow-white/5'
              }`}
            >
              <span>{isActive ? '⏸️' : '▶️'}</span>
              <span>{isActive ? text.pause : (timeLeftInPhase === activePhases[0].duration * 10 && completedCycles === 0 ? text.start : text.resume)}</span>
            </button>

            {(isActive || completedCycles > 0 || currentPhaseIndex > 0 || timeLeftInPhase < activePhases[currentPhaseIndex].duration * 10) && (
              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-lg text-xs font-semibold bg-white/[0.03] hover:bg-white/[0.06] text-zinc-300 border border-white/[0.05] transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>🔄</span> {text.reset}
              </button>
            )}
          </div>

          {/* Encouraging words panel if completed 1+ cycles */}
          {completedCycles >= 1 && (
            <div className="p-4.5 rounded-xl border border-amber-500/10 bg-amber-950/5 text-amber-300 text-[11px] leading-relaxed font-light animate-fade-in flex gap-2">
              <span className="text-base shrink-0">✨</span>
              <span>{text.completedMsg}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
