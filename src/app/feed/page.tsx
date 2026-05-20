'use client';

import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import Header from '@/components/layout/Header';
import { useI18n } from '@/components/providers/I18nProvider';
import BreathingExercise from '@/components/feed/BreathingExercise';

interface Message {
  sender: 'user' | 'assistant';
  text: string;
}

const LOCALISED_CONTENT = {
  pt: {
    title: 'Conversa com Mary',
    subtitle: 'Seu espaço seguro de desabafo e apoio emocional. A Mary está aqui para ouvir você.',
    clearChat: 'Limpar Conversa',
    clearChatTitle: 'Limpar conversa',
    welcomeTitle: 'Olá! Eu sou a Mary',
    welcomeDesc: 'Estou aqui para te ouvir e te apoiar com total empatia e carinho. Como você está se sentindo hoje? Escreva ou desabafe no campo abaixo.',
    userLabel: 'Você',
    assistantLabel: 'Mary',
    placeholder: 'Desabafe aqui com a Mary... (Shift + Enter para pular linha)',
    sendBtn: 'Enviar',
    secureHint: 'Seu desabafo é 100% privado e seguro. Se estiver passando por um momento de extrema crise, ligue para o CVV 188.',
    copyright: 'LeanOn © 2026',
    cvvLink: 'Apoio Emocional CVV: Ligue 188',
    errNoResponse: 'Desculpe, não consegui responder.',
    errConnection: 'Desculpe, tive um pequeno problema para me conectar agora. Mas continuo aqui para te ouvir. Podemos tentar novamente?',
    safetyTitle: 'Mary: Apoio Emocional Seguro',
    safetySubtitle: 'Entenda como nossa Inteligência Artificial atua para o seu bem-estar diário.',
    safetyCard1Title: 'Acolhimento & Prevenção',
    safetyCard1Desc: 'A Mary foi criada para ouvir e validar suas emoções sem julgamento. Em momentos de angústia extrema, ela oferece empatia e suporte para aliviar a dor e ajudar você a encontrar clareza, empenhando-se ao máximo para ser um porto seguro e evitar que a vulnerabilidade progrida para tentativas de suicídio ou automutilação.',
    safetyCard2Title: 'Importante: Limites da IA',
    safetyCard2Desc: 'A Mary é uma companheira de conversação e suporte emocional, mas não substitui, em hipótese alguma, o diagnóstico ou tratamento médico de um psiquiatra ou psicólogo profissional. A IA não está qualificada para fins clínicos. O acompanhamento profissional humano é indispensável e insubstituível.',
    emergencyTitle: 'Está em extrema crise agora?',
    emergencyDesc: 'Não passe por isso sozinho(a). Ligue gratuitamente e de forma 100% confidencial para o Centro de Valorização da Vida.',
    emergencyAction: 'Ligar para o CVV 188',
    safetyToggleBtnShow: 'Ver Informações de Segurança 🛡️',
    safetyToggleBtnHide: 'Ocultar Informações de Segurança 🛡️'
  },
  en: {
    title: 'Chat with Mary',
    subtitle: 'Your safe space to vent and receive emotional support. Mary is here to listen to you.',
    clearChat: 'Clear Conversation',
    clearChatTitle: 'Clear conversation',
    welcomeTitle: 'Hello! I am Mary',
    welcomeDesc: 'I am here to listen and support you with absolute empathy and care. How are you feeling today? Vent or write in the field below.',
    userLabel: 'You',
    assistantLabel: 'Mary',
    placeholder: 'Vent here with Mary... (Shift + Enter to jump lines)',
    sendBtn: 'Send',
    secureHint: 'Your vent is 100% private and secure. If you are going through an extreme crisis, call CVV 188.',
    copyright: 'LeanOn © 2026',
    cvvLink: 'CVV Emotional Support: Call 188',
    errNoResponse: 'Sorry, I could not respond.',
    errConnection: 'Sorry, I had a slight connection problem just now. But I am still here to listen to you. Can we try again?',
    safetyTitle: 'Mary: Safe Emotional Support',
    safetySubtitle: 'Understand how our AI works for your daily well-being and emotional safety.',
    safetyCard1Title: 'Support & Prevention',
    safetyCard1Desc: 'Mary was created to listen and validate your emotions without judgment. In moments of extreme anguish, she offers empathy and support to relieve immediate pain, doing her best to be a digital safe harbor and prevent extreme situations from escalating.',
    safetyCard2Title: 'Important: AI Limitations',
    safetyCard2Desc: 'Mary is a conversational companion and emotional support system, but she does not replace diagnosis, therapy, or treatment from a psychiatrist or psychologist. Professional human care is indispensable and irreplaceable.',
    emergencyTitle: 'In an extreme crisis right now?',
    emergencyDesc: 'Do not go through this alone. Call the Life Valuation Center for free, 100% confidential support.',
    emergencyAction: 'Call CVV 188',
    safetyToggleBtnShow: 'Show Safety Info 🛡️',
    safetyToggleBtnHide: 'Hide Safety Info 🛡️'
  },
  es: {
    title: 'Conversar con Mary',
    subtitle: 'Tu espacio seguro de desahogo y apoyo emocional. Mary está aquí para escucharte.',
    clearChat: 'Limpiar Conversación',
    clearChatTitle: 'Limpiar conversación',
    welcomeTitle: '¡Hola! Soy Mary',
    welcomeDesc: 'Estoy aquí para escucharte y apoyarte con total empatía y cariño. ¿Cómo te sientes hoy? Escribe o desahógate en el campo de abajo.',
    userLabel: 'Tú',
    assistantLabel: 'Mary',
    placeholder: 'Desahógate aquí con Mary... (Shift + Enter para salto de línea)',
    sendBtn: 'Enviar',
    secureHint: 'Tu desahogo es 100% privado y seguro. Si estás pasando por un momento de crisis extrema, llama a CVV 188.',
    copyright: 'LeanOn © 2026',
    cvvLink: 'Apoyo Emocional CVV: Llama 188',
    errNoResponse: 'Lo siento, no pude responder.',
    errConnection: 'Lo siento, tuve un pequeño problema de conexión ahora mismo. Pero sigo aquí para escucharte. ¿Podemos intentarlo de nuevo?',
    safetyTitle: 'Mary: Apoyo Emocional Seguro',
    safetySubtitle: 'Entiende cómo actúa nuestra IA para tu bienestar diario y seguridad emocional.',
    safetyCard1Title: 'Acogida & Prevención',
    safetyCard1Desc: 'Mary fue creada para escuchar y validar tus emociones sin juicio. En momentos de angustia extrema, ofrece empatía y apoyo para aliviar el dolor inmediato, esforzándose al máximo por ser un puerto seguro y evitar que la vulnerabilidad escale a situaciones graves.',
    safetyCard2Title: 'Importante: Límites de la IA',
    safetyCard2Desc: 'Mary es una compañera de conversación y soporte emocional, pero no reemplaza el diagnóstico, terapia o tratamiento de un psiquiatra o psicólogo profesional. La salud mental es seria: el acompañamiento profesional humano es indispensable.',
    emergencyTitle: '¿En crisis extrema ahora?',
    emergencyDesc: 'No pases por esto solo(a). Llama gratis y de forma 100% confidencial al Centro de Valorización de la Vida.',
    emergencyAction: 'Llamar al CVV 188',
    safetyToggleBtnShow: 'Ver Información de Seguridad 🛡️',
    safetyToggleBtnHide: 'Ocultar Información de Seguridad 🛡️'
  },
  fr: {
    title: 'Discuter avec Mary',
    subtitle: 'Votre espace sécurisé de confidence et de soutien émotionnel. Mary est là pour vous écouter.',
    clearChat: 'Effacer la Conversation',
    clearChatTitle: 'Effacer la conversation',
    welcomeTitle: 'Bonjour ! Je suis Mary',
    welcomeDesc: "Je suis là pour vous écouter et vous soutenir avec une empathie et une bienveillance absolues. Comment vous sentez-vous aujourd'hui ? Confiez-vous ci-dessous.",
    userLabel: 'Vous',
    assistantLabel: 'Mary',
    placeholder: 'Confiez-vous ici à Mary... (Shift + Enter pour passer à la ligne)',
    sendBtn: 'Envoyer',
    secureHint: 'Votre confidence est 100% privée et sécurisée. Si vous traversez une crise extrême, contactez le CVV 188.',
    copyright: 'LeanOn © 2026',
    cvvLink: 'Soutien Émotionnel CVV : Appelez le 188',
    errNoResponse: 'Désolé, je n’ai pas pu répondre.',
    errConnection: 'Désolé, j’ai eu un léger problème de connexion à l’instant. Mais je suis toujours là pour vous écouter. Pouvons-nous réessayer ?',
    safetyTitle: 'Mary : Soutien Émotionnel Sûr',
    safetySubtitle: 'Découvrez comment notre IA agit pour votre bien-être quotidien.',
    safetyCard1Title: 'Accompagnement & Prévention',
    safetyCard1Desc: "Mary a été créée pour écouter et valider vos émotions sans jugement. Dans les moments de détresse extrême, elle offre soutien et empathie pour soulager la douleur immédiate, s'efforçant d'être un refuge numérique pour éviter les situations graves.",
    safetyCard2Title: 'Important : Limites de l’IA',
    safetyCard2Desc: "Mary est une compagne de soutien émotionnel, mais elle ne remplace en aucun cas le diagnostic, la thérapie ou le traitement d'un psychiatre ou d'un psychologue professionnel. Le soin professionnel humain est irremplaçable.",
    emergencyTitle: 'En situation de crise extrême ?',
    emergencyDesc: 'Ne restez pas seul(e). Appelez gratuitement et de manière 100% confidentielle le Centre de Valorisation de la Vie.',
    emergencyAction: 'Appeler le CVV 188',
    safetyToggleBtnShow: 'Afficher les Infos de Sécurité 🛡️',
    safetyToggleBtnHide: 'Masquer les Infos de Sécurité 🛡️'
  }
};

export default function ChatPage() {
  const { locale } = useI18n();
  const content = LOCALISED_CONTENT[locale as 'pt' | 'en' | 'es' | 'fr'] || LOCALISED_CONTENT['pt'];

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSafetyMobile, setShowSafetyMobile] = useState(false);
  
  // Novos estados para o modo de respiração guiada
  const [showBreathing, setShowBreathing] = useState(false);
  const [showBreathingSuggest, setShowBreathingSuggest] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Referências e lógica para o Título Dinâmico (Notificações)
  const originalTitleRef = useRef<string>('');
  const titleBlinkIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Inicializar o título original da aba
  useEffect(() => {
    if (typeof window !== 'undefined') {
      originalTitleRef.current = document.title || 'LeanOn — Apoio Mútuo & Desabafos';
    }
    
    return () => {
      if (titleBlinkIntervalRef.current) {
        clearInterval(titleBlinkIntervalRef.current);
      }
    };
  }, []);

  // Monitorar foco da aba para limpar as notificações do título
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        if (titleBlinkIntervalRef.current) {
          clearInterval(titleBlinkIntervalRef.current);
          titleBlinkIntervalRef.current = null;
        }
        if (originalTitleRef.current) {
          document.title = originalTitleRef.current;
        }
      }
    };

    const handleFocus = () => {
      if (titleBlinkIntervalRef.current) {
        clearInterval(titleBlinkIntervalRef.current);
        titleBlinkIntervalRef.current = null;
      }
      if (originalTitleRef.current) {
        document.title = originalTitleRef.current;
      }
    };

    if (typeof window !== 'undefined') {
      window.addEventListener('visibilitychange', handleVisibilityChange);
      window.addEventListener('focus', handleFocus);
    }

    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('visibilitychange', handleVisibilityChange);
        window.removeEventListener('focus', handleFocus);
      }
    };
  }, []);

  // Função para fazer o título piscar alternadamente
  const triggerTitleNotification = useCallback(() => {
    if (titleBlinkIntervalRef.current) return; // Já está ativada
    
    let isShowingNotification = false;
    const titleAlert = locale === 'en' ? '💬 (1) New message from Mary' : '💬 (1) Nova mensagem da Mary';

    titleBlinkIntervalRef.current = setInterval(() => {
      document.title = isShowingNotification 
        ? originalTitleRef.current 
        : titleAlert;
      isShowingNotification = !isShowingNotification;
    }, 1500);
  }, [locale]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Função auxiliar para processar efeito de streaming com pausas de pontuação realistas
  const runStreamingEffect = useCallback((fullText: string, textTrigger: string) => {
    const assistantMsgPlaceholder: Message = {
      sender: 'assistant',
      text: '',
    };
    
    setMessages((prev) => [...prev, assistantMsgPlaceholder]);

    let currentStreamedText = '';
    let index = 0;

    const typeCharacter = () => {
      if (index < fullText.length) {
        const char = fullText[index];
        currentStreamedText += char;
        
        setMessages((prev) => {
          const updated = [...prev];
          if (updated.length > 0) {
            updated[updated.length - 1] = {
              sender: 'assistant',
              text: currentStreamedText,
            };
          }
          return updated;
        });
        
        index++;

        // Delays de digitação dinâmicos inspirados em padrões reais de conversação
        let delay = 12;
        if (char === '.' || char === '!' || char === '?') {
          delay = 350; // pausa maior no fim da frase
        } else if (char === ',' || char === ';' || char === ':') {
          delay = 150; // pausa sutil nas pontuações
        } else if (char === ' ' && fullText[index - 2] === '.') {
          delay = 80;
        }

        setTimeout(typeCharacter, delay);
      } else {
        // Fluxo concluído: alertar aba se necessário
        if (document.hidden) {
          triggerTitleNotification();
        }

        // Analisar triggers para sugerir exercício de respiração guiada
        const lowerUser = textTrigger.toLowerCase();
        const lowerBot = fullText.toLowerCase();
        
        const detectsAnxiety = 
          lowerUser.includes('ansied') || 
          lowerUser.includes('pânico') || 
          lowerUser.includes('panico') || 
          lowerUser.includes('desesper') || 
          lowerUser.includes('arfando') || 
          lowerUser.includes('falta de ar') || 
          lowerUser.includes('medo') || 
          lowerUser.includes('nervos') || 
          lowerUser.includes('sufoc') ||
          lowerBot.includes('respir') ||
          lowerBot.includes('acalmar') ||
          lowerBot.includes('respire');

        if (detectsAnxiety) {
          setShowBreathingSuggest(true);
        }
      }
    };

    setTimeout(typeCharacter, 300);
  }, [triggerTitleNotification]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const initialMsg = params.get('msg');
      if (initialMsg) {
        window.history.replaceState({}, document.title, window.location.pathname);
        
        const autoSend = async () => {
          const text = initialMsg.trim();
          if (!text) return;

          const userMsg: Message = { sender: 'user', text };
          setMessages([userMsg]);
          setIsLoading(true);

          try {
            const response = await fetch('/api/chat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                message: text,
                history: [userMsg],
              }),
            });

            if (!response.ok) throw new Error(`API error: ${response.status}`);

            const data = await response.json();
            const rawText = data.text || content.errNoResponse;
            
            setIsLoading(false);
            runStreamingEffect(rawText, text);

          } catch (error) {
            console.error('Erro ao enviar mensagem inicial:', error);
            setIsLoading(false);
            setMessages((prev) => [
              ...prev,
              { sender: 'assistant', text: content.errConnection },
            ]);
          }
        };

        autoSend();
      }
    }
  }, [content.errNoResponse, content.errConnection, runStreamingEffect]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || isLoading) return;

    const userMsg: Message = { sender: 'user', text };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: [...messages, userMsg],
        }),
      });

      if (!response.ok) throw new Error(`API error: ${response.status}`);

      const data = await response.json();
      const rawText = data.text || content.errNoResponse;

      setIsLoading(false);
      runStreamingEffect(rawText, text);

    } catch (error) {
      console.error('Erro ao enviar mensagem:', error);
      setIsLoading(false);
      setMessages((prev) => [
        ...prev,
        { sender: 'assistant', text: content.errConnection },
      ]);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-[#0c0b12] relative overflow-hidden animate-fade-in">
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
        <div className="absolute inset-0 bg-[#0c0b12]" />
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-90 transition-opacity duration-1000"
          id="hero-video"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, rgba(15, 14, 23, 0.62) 0%, rgba(15, 14, 23, 0.78) 50%, #0c0b12 100%)' }}
        />
        <div className="absolute inset-0 linear-grid-backdrop opacity-70" />
        <div className="absolute inset-0 radial-glow-hero" />
      </div>

      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <div className="orb orb-warm w-[300px] h-[300px] -top-32 -left-32 animate-float opacity-15" />
        <div className="orb orb-calm w-[250px] h-[250px] top-1/3 -right-32 animate-float opacity-15" style={{ animationDelay: '2.5s' }} />
      </div>

      <div className="relative z-10 flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 flex flex-col md:flex-row gap-6 w-full max-w-5xl mx-auto px-4 sm:px-6 py-4 overflow-hidden min-h-0">
          <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="mb-4 shrink-0 flex items-center justify-between">
              <div>
                <h1
                  className="text-2xl sm:text-3xl font-extrabold text-gradient-linear mb-1"
                  style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
                >
                  {content.title}
                </h1>
                <p className="text-xs text-zinc-400 font-light">{content.subtitle}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowSafetyMobile(!showSafetyMobile)}
                  className="md:hidden btn-linear-secondary !py-1.5 !px-3.5 !text-xs !rounded-full opacity-80 hover:opacity-100 flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <span>🛡️</span> {showSafetyMobile ? (locale === 'en' ? 'Close' : 'Fechar') : (locale === 'en' ? 'Safety' : 'Segurança')}
                </button>

                <button
                  onClick={() => {
                    setShowBreathingSuggest(false);
                    setShowBreathing(true);
                  }}
                  className="btn-linear-secondary !py-1.5 !px-3.5 !text-xs !rounded-full opacity-80 hover:opacity-100 hover:border-violet-500/30 hover:text-violet-300 transition-all cursor-pointer flex items-center gap-1.5"
                  title={locale === 'en' ? 'Guided Breathing Exercise' : 'Exercício de Respiração Guiada'}
                >
                  <span>🧘</span> {locale === 'en' ? 'Breathe' : 'Respirar'}
                </button>

                {messages.length > 0 && (
                  <button
                    onClick={() => setMessages([])}
                    className="btn-linear-secondary !py-1.5 !px-4 !text-xs !rounded-full opacity-80 hover:opacity-100 flex items-center gap-1.5 hover:border-red-500/30 hover:text-red-400 transition-all cursor-pointer"
                    title={content.clearChatTitle}
                  >
                    <span>🗑️</span> {content.clearChat}
                  </button>
                )}
              </div>
            </div>

            <div className="linear-card flex-1 flex flex-col !p-4 sm:!p-6 overflow-hidden min-h-0 shadow-2xl relative bg-black/45 backdrop-blur-2xl border border-white/[0.05]">
              <div className="absolute w-[250px] h-[250px] bg-violet-600/5 blur-[100px] top-[-50px] left-[-50px] pointer-events-none" />

              <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1 scrollbar-thin scrollbar-thumb-zinc-800">
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center p-6 animate-fade-in">
                    <span className="text-6xl mb-4 animate-breathe inline-block" role="img" aria-label="Abraço">🫂</span>
                    <h3
                      className="text-xl font-bold text-white mb-2"
                      style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
                    >
                      {content.welcomeTitle}
                    </h3>
                    <p className="text-sm text-zinc-400 max-w-sm leading-relaxed font-light">{content.welcomeDesc}</p>
                  </div>
                ) : (
                  <div className="chat-shell">
                    {messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className="chat-bubble max-w-[85%] sm:max-w-[75%] animate-fade-in border"
                        style={
                          msg.sender === 'user' 
                            ? { background: 'rgba(255, 255, 255, 0.02)', borderColor: 'rgba(255, 255, 255, 0.05)', color: '#e4e4e7', alignSelf: 'flex-end' }
                            : { background: 'rgba(124, 158, 232, 0.03)', borderColor: 'rgba(124, 158, 232, 0.1)', color: '#e2e8f0', alignSelf: 'flex-start' }
                        }
                      >
                        <span 
                          className="chat-label text-[9px] uppercase tracking-wider block opacity-50 mb-1 font-semibold"
                          style={{ color: msg.sender === 'user' ? '#fff' : 'var(--accent-calm)' }}
                        >
                          {msg.sender === 'user' ? content.userLabel : content.assistantLabel}
                        </span>
                        <p className="text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed">{msg.text}</p>
                      </div>
                    ))}

                    {isLoading && (
                      <div 
                        className="chat-bubble self-start max-w-[80%] animate-pulse border"
                        style={{ background: 'rgba(124, 158, 232, 0.03)', borderColor: 'rgba(124, 158, 232, 0.1)', color: '#e2e8f0' }}
                      >
                        <span className="chat-label text-[9px] uppercase tracking-wider block opacity-50 mb-1 font-semibold" style={{ color: 'var(--accent-calm)' }}>{content.assistantLabel}</span>
                        <div className="flex space-x-1.5 py-2 px-1">
                          <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </div>

              {/* Sugestão Inteligente de Respiração */}
              {showBreathingSuggest && !isLoading && (
                <div className="mt-2 mb-4 p-4 rounded-xl border border-violet-500/20 bg-violet-950/15 flex items-center justify-between gap-4 animate-fade-in shrink-0 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 blur-[30px] pointer-events-none rounded-full" />
                  <div className="flex items-center gap-2.5 relative z-10">
                    <span className="text-xl">🧘</span>
                    <div className="text-left">
                      <h4 className="text-xs font-bold text-white leading-tight">
                        {locale === 'en' ? 'Feeling anxious or overwhelmed?' : 'Sentindo ansiedade ou tensão?'}
                      </h4>
                      <p className="text-[10px] text-zinc-400 mt-1 font-light">
                        {locale === 'en' ? 'Try a guided breathing exercise recommended by Mary.' : 'Faça um exercício guiado de respiração recomendado pela Mary.'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 relative z-10 shrink-0">
                    <button
                      onClick={() => {
                        setShowBreathingSuggest(false);
                        setShowBreathing(true);
                      }}
                      className="btn-linear-primary !py-1.5 !px-3.5 !text-[10px] !rounded-lg flex items-center gap-1 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer font-bold"
                    >
                      {locale === 'en' ? 'Breathe' : 'Respirar'} ➔
                    </button>
                    <button
                      onClick={() => setShowBreathingSuggest(false)}
                      className="w-7 h-7 rounded-lg bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.06] text-zinc-400 hover:text-white flex items-center justify-center text-xs transition-all cursor-pointer"
                      title={locale === 'en' ? 'Dismiss' : 'Dispensar'}
                    >
                      ✕
                    </button>
                  </div>
                </div>
              )}

              <div className="border-t border-white/[0.06] pt-4 shrink-0">
                <div className="flex gap-3 items-end">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={content.placeholder}
                    disabled={isLoading}
                    rows={1}
                    className="flex-1 p-3 rounded-lg border border-white/[0.04] bg-black/40 text-white placeholder-zinc-500 focus:outline-none focus:border-white/[0.1] focus:ring-1 focus:ring-white/[0.1] disabled:opacity-50 min-h-[46px] max-h-[120px] resize-none overflow-y-auto text-sm leading-relaxed"
                    style={{ scrollbarWidth: 'none' }}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={isLoading || !input.trim()}
                    className="btn-linear-primary !rounded-lg !py-3 !px-6 shrink-0 flex items-center justify-center gap-1.5 text-sm font-semibold cursor-pointer shadow-md shadow-white/5 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-zinc-200 transition-all"
                  >
                    <span>{content.sendBtn}</span>
                    <span>✨</span>
                  </button>
                </div>
                <p className="text-[9px] sm:text-[10px] text-zinc-500 font-light mt-2.5">{content.secureHint}</p>
              </div>

              {/* Overlay do Modo Respira Comigo */}
              {showBreathing && (
                <BreathingExercise onClose={() => setShowBreathing(false)} />
              )}
            </div>
          </div>

          <div className="w-80 shrink-0 hidden md:flex flex-col gap-4 overflow-y-auto pr-1 pb-4 select-none" style={{ scrollbarWidth: 'none' }}>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-bold uppercase tracking-wider self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
              🛡️ {locale === 'en' ? 'Safety' : 'Segurança'}
            </div>

            <div className="linear-card !p-5 relative overflow-hidden bg-black/45 border border-white/[0.05] rounded-xl flex flex-col gap-2 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-sm shrink-0">💛</div>
                <h3 className="text-xs font-bold text-white uppercase tracking-wider" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>{content.safetyCard1Title}</h3>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light">{content.safetyCard1Desc}</p>
            </div>

            <div className="linear-card !p-5 relative overflow-hidden bg-black/45 border border-white/[0.05] rounded-xl flex flex-col gap-2 border-amber-500/10 shadow-xl">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-sm shrink-0">⚠️</div>
                <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>{content.safetyCard2Title}</h3>
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed font-light">{content.safetyCard2Desc}</p>
            </div>

            <div className="linear-card !p-5 relative overflow-hidden border border-rose-500/15 bg-rose-950/15 rounded-xl flex flex-col gap-2 shadow-xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 blur-[35px] pointer-events-none rounded-full" />
              <h4 className="text-xs font-bold text-white flex items-center gap-2 relative z-10 shrink-0">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
                {content.emergencyTitle}
              </h4>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-light relative z-10">{content.emergencyDesc}</p>
              <a
                href="tel:188"
                className="w-full mt-2 py-2.5 rounded-lg text-xs font-bold text-center bg-rose-600 hover:bg-rose-500 text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_16px_rgba(225,29,72,0.2)] shrink-0 z-10"
              >
                {content.emergencyAction}
              </a>
            </div>
          </div>
        </main>

        <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 pb-4 mt-4 shrink-0">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-zinc-500">
            <p>{content.copyright}</p>
            <a href="tel:188" className="flex items-center gap-1 text-rose-400 hover:underline font-semibold">{content.cvvLink}</a>
          </div>
        </footer>
      </div>

      {showSafetyMobile && (
        <div className="fixed inset-0 z-50 md:hidden flex items-end justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="absolute inset-0" onClick={() => setShowSafetyMobile(false)} />
          <div className="relative w-full max-w-md bg-[#0c0b12] border-t border-white/[0.08] rounded-t-2xl p-6 shadow-2xl animate-fade-in-up max-h-[85vh] overflow-y-auto flex flex-col gap-4">
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-1 shrink-0" />
            <div className="flex justify-between items-center shrink-0">
              <h2 className="text-lg font-extrabold text-white" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>{content.safetyTitle}</h2>
              <button onClick={() => setShowSafetyMobile(false)} className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-400 hover:text-white">✕</button>
            </div>
            <p className="text-xs text-zinc-400 font-light leading-relaxed shrink-0">{content.safetySubtitle}</p>
            <div className="flex-1 overflow-y-auto space-y-4 pr-1 py-1" style={{ scrollbarWidth: 'none' }}>
              <div className="linear-card !p-5 relative overflow-hidden bg-black/45 border border-white/[0.05] rounded-xl flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-sm shrink-0">💛</div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>{content.safetyCard1Title}</h3>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-light">{content.safetyCard1Desc}</p>
              </div>
              <div className="linear-card !p-5 relative overflow-hidden bg-black/45 border border-white/[0.05] rounded-xl flex flex-col gap-2 border-amber-500/10">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-sm shrink-0">⚠️</div>
                  <h3 className="text-xs font-bold text-amber-300 uppercase tracking-wider" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>{content.safetyCard2Title}</h3>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed font-light">{content.safetyCard2Desc}</p>
              </div>
              <div className="linear-card !p-5 relative overflow-hidden border border-rose-500/15 bg-rose-950/15 rounded-xl flex flex-col gap-2">
                <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 blur-[35px] pointer-events-none rounded-full" />
                <h4 className="text-xs font-bold text-white flex items-center gap-2 relative z-10 shrink-0">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                  </span>
                  {content.emergencyTitle}
                </h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed font-light relative z-10">{content.emergencyDesc}</p>
                <a href="tel:188" className="block w-full mt-2 py-2.5 rounded-lg text-xs font-bold text-center bg-rose-600 hover:bg-rose-500 text-white transition-all duration-300">{content.emergencyAction}</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
