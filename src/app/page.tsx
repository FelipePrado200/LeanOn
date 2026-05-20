'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useI18n } from '@/components/providers/I18nProvider';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

// ============================================================================
// LeanOn — Landing Page Premium (Inspirada no Design de Linear.app)
// Fundo Vibrante Restaurado + DOM Bento Grid de Alta Fidelidade
// ============================================================================

const LOCALISED_CONTENT = {
  pt: {
    badge: 'Mary: Acolhimento Inovador ➔',
    heroTitle: 'O espaço seguro para acolher sua mente',
    heroSubtitle: 'Um espaço anônimo e acolhedor para desabafar, ser ouvido e encontrar apoio emocional inteligente de quem realmente se importa com você, 24 horas por dia.',
    tagline: 'Anônimo • Acolhedor • Totalmente Seguro',
    ctaFeed: 'Iniciar Conversa de Apoio 💬',
    ctaCvv: 'Falar com CVV 188 📞',
    chatTitle: 'Converse com Mary',
    chatOnline: 'Online e Ativa',
    chatSub: 'Desabafe no ambiente de apoio emocional e receba acolhimento em tempo real.',
    chatReset: 'Resetar conversa 🔄',
    chatDefaultMsg: 'Olá! Eu sou a Mary, sua companheira de apoio emocional. Como você está se sentindo hoje? Se quiser desabafar ou apenas conversar, estou aqui para te ouvir sem julgamentos. 💛',
    chatCta: 'Iniciar Conversa de Apoio Emocional com a Mary 💬',
    pillarsTitle: 'Como a Mary apoia você na prática?',
    pillarsSubtitle: 'Desenvolvida com base em de suporte emocional e escuta ativa, a Mary atua em três frentes essenciais para garantir um acolhimento imediato, estruturado e seguro.',
    pillar1Title: '1. Validação Sentimental',
    pillar1Desc: 'Mary não oferece respostas prontas ou clichês otimistas. Ela pratica a escuta ativa, validando sua dor e sentimentos reais, criando uma atmosfera de aceitação total e livre de julgamentos para que você se sinta genuinamente compreendido(a).',
    pillar2Title: '2. Estabilização de Crise',
    pillar2Desc: 'Em picos de ansiedade, pânico ou solidão severa, Mary utiliza técnicas de ancoragem no presente, sugerindo exercícios respiratórios e de atenção plena de forma calma e pausada, agindo para reduzir os níveis de estresse e restabelecer o equilíbrio.',
    pillar3Title: '3. Segurança Proativa',
    pillar3Desc: 'Projetada para reconhecer padrões críticos de risco (como ideação suicida ou automutilação), Mary intervém proativamente, acolhendo o sofrimento com empatia máxima ao mesmo tempo em que orienta a busca imediata por canais humanos como o CVV 188.',
    featuresTitle: 'Mais sobre a plataforma',
    featuresSubtitle: 'LeanOn une inteligência e comunidade para criar um ecossistema seguro.',
    feature1Title: '100% Anônimo',
    feature1Desc: 'Sua identidade é totalmente protegida. Desabafe sem medo de julgamentos ou exposição.',
    feature2Title: 'Curadoria de Empatia',
    feature2Desc: 'Uma IA altamente treinada que valida seus sentimentos e garante um ambiente de conversa seguro.',
    feature3Title: 'Apoio Real',
    feature3Desc: 'Além da Mary, conecte-se com pessoas reais que entendem perfeitamente o que você está passando.',
    safetyTitle: 'Mary: Apoio Emocional Seguro e Responsável',
    safetySubtitle: 'Entenda como nossa Inteligência Artificial atua para o seu bem-estar diário e quais são as nossas diretrizes de acolhimento e suporte em momentos de vulnerabilidade.',
    safetyCard1Title: 'Acolhimento Ativo & Prevenção',
    safetyCard1Desc: 'A Mary foi criada para ouvir, compreender e validar suas emoções sem qualquer tipo de julgamento. Em momentos de angústia extrema ou tristeza profunda, ela atua ativamente oferecendo empatia e suporte com o objetivo de aliviar a dor emocional imediata e ajudar você a encontrar clareza, empenhando-se ao máximo para ser um porto seguro digital e evitar que situações de extrema vulnerabilidade progridam para cenários graves, como automutilação ou tentativas de suicídio.',
    safetyCard2Title: 'Importante: Limites da IA',
    safetyCard2Desc: 'A Mary é uma companheira de conversação e suporte emocional, mas ela não substitui, em hipótese alguma, o diagnóstico, terapia ou tratamento médico de um psiquiatra ou psicólogo profissional. A IA não está qualificada para fins clínicos de diagnóstico ou prescrição médica. A saúde mental é um assunto sério: o acompanhamento profissional humano e especializado é indispensável e insubstituível.',
    emergencyTitle: 'Você ou alguém próximo está em extrema crise agora?',
    emergencyDesc: 'Não passe por isso sozinho(a). Ligue gratuitamente e de forma 100% confidencial para o Centro de Valorização da Vida.',
    emergencyAction: 'Ligar para o CVV 188',
    footerHelp: 'Se você ou alguém que conhece precisa de ajuda imediata:',
    footerCall: '📞 CVV — Ligue 188',
    footerChat: '💬 Chat cvv.org.br',
    footerAvailable: 'Disponível 24 horas, todos os dias. Gratuito e confidencial.',
    footerCopy: 'LeanOn © 2026 — Feito com 💛 para quem precisa ser ouvido.'
  },
  en: {
    badge: 'Mary: Innovative Support ➔',
    heroTitle: 'A safe space to support your mind',
    heroSubtitle: 'An anonymous and welcoming space to vent, be heard, and find intelligent emotional support from someone who truly cares about you, 24/7.',
    tagline: 'Anonymous • Welcoming • Fully Secure',
    ctaFeed: 'Start Support Conversation 💬',
    ctaCvv: 'Talk to CVV 188 📞',
    chatTitle: 'Chat with Mary',
    chatOnline: 'Online & Active',
    chatSub: 'Vent in a safe environment and receive real-time empathetic support.',
    chatReset: 'Reset conversation 🔄',
    chatDefaultMsg: 'Hello! I am Mary, your emotional support companion. How are you feeling today? If you want to vent or just talk, I am here to listen without judgment. 💛',
    chatCta: 'Start Emotional Support Chat with Mary 💬',
    pillarsTitle: 'How does Mary support you in practice?',
    pillarsSubtitle: 'Developed based on emotional support and active listening protocols, Mary acts in three essential areas to ensure immediate, structured, and safe care.',
    pillar1Title: '1. Emotional Validation',
    pillar1Desc: 'Mary does not offer pre-cooked answers or empty optimism. She practices active listening, validating your pain and true feelings, creating an atmosphere of total acceptance and free of judgment.',
    pillar2Title: '2. Crisis Stabilization',
    pillar2Desc: 'During peaks of anxiety, panic, or severe loneliness, Mary uses grounding techniques, suggesting breathing and mindfulness exercises calmly to help reduce stress and restore balance.',
    pillar3Title: '3. Proactive Safety',
    pillar3Desc: 'Designed to recognize critical risk patterns (such as suicidal ideation or self-harm), Mary proactively intervenes, embracing suffering with maximum empathy while directing you to human support channels like CVV 188.',
    featuresTitle: 'More about the platform',
    featuresSubtitle: 'LeanOn joins intelligence and community to build a safe ecosystem.',
    feature1Title: '100% Anonymous',
    feature1Desc: 'Your identity is fully protected. Vent without fear of judgment or exposure.',
    feature2Title: 'Empathy Curation',
    feature2Desc: 'A highly trained AI that validates your feelings and ensures a safe conversation environment.',
    feature3Title: 'Real Support',
    feature3Desc: 'Beyond Mary, connect with real people who understand exactly what you are going through.',
    safetyTitle: 'Mary: Safe and Responsible Emotional Support',
    safetySubtitle: 'Understand how our AI works for your daily well-being and our guidelines for support and care in moments of vulnerability.',
    safetyCard1Title: 'Active Support & Prevention',
    safetyCard1Desc: 'Mary was created to listen, understand, and validate your emotions without judgment. In moments of extreme anguish or deep sadness, she actively offers empathy and support to relieve immediate pain and help you find clarity, striving to be a digital safe harbor and prevent situations of vulnerability from escalating into severe situations like suicide attempts.',
    safetyCard2Title: 'Important: AI Limitations',
    safetyCard2Desc: 'Mary is a conversational companion and emotional support system, but she does not replace, in any way, professional diagnosis, therapy, or treatment from a psychiatrist or psychologist. Mental health is a serious issue: professional human care is indispensable and irreplaceable.',
    emergencyTitle: 'Are you or someone close in an extreme crisis right now?',
    emergencyDesc: 'Do not go through this alone. Call the Life Valuation Center for free, 100% confidential support.',
    emergencyAction: 'Call CVV 188',
    footerHelp: 'If you or someone you know needs immediate help:',
    footerCall: '📞 CVV — Call 188',
    footerChat: '💬 Chat at cvv.org.br',
    footerAvailable: 'Available 24/7. Free and confidential.',
    footerCopy: 'LeanOn © 2026 — Made with 💛 for those who need to be heard.'
  },
  es: {
    badge: 'Mary: Apoyo Innovador ➔',
    heroTitle: 'El espacio seguro para acoger tu mente',
    heroSubtitle: 'Un espacio anónimo y acogedor para desahogarte, ser escuchado y encontrar apoyo emocional inteligente de quien realmente se preocupa por ti, las 24 horas del día.',
    tagline: 'Anónimo • Acogedor • Totalmente Seguro',
    ctaFeed: 'Iniciar Conversación de Apoyo 💬',
    ctaCvv: 'Hablar con CVV 188 📞',
    chatTitle: 'Conversar con Mary',
    chatOnline: 'En línea y Activa',
    chatSub: 'Desahógate en un ambiente de apoyo emocional y recibe acogida en tiempo real.',
    chatReset: 'Restablecer conversación 🔄',
    chatDefaultMsg: '¡Hola! Soy Mary, tu compañera de apoyo emocional. ¿Cómo te sientes hoy? Si deseas desahogarte o simplemente conversar, estoy aquí para escucharte sin prejuicios. 💛',
    chatCta: 'Iniciar Conversación de Apoyo Emocional con Mary 💬',
    pillarsTitle: '¿Cómo te apoya Mary en la práctica?',
    pillarsSubtitle: 'Desarrollada bajo protocolos de apoyo emocional y escucha activa, Mary actúa en tres frentes esenciales para garantizar una acogida inmediata, estructurada y segura.',
    pillar1Title: '1. Validación Sentimental',
    pillar1Desc: 'Mary no ofrece respuestas prefabricadas o clichés optimistas. Practica la escucha activa, validando tu dolor y sentimientos reales, creando una atmósfera de aceptación total y libre de juicios.',
    pillar2Title: '2. Estabilización de Crisis',
    pillar2Desc: 'En picos de ansiedad, pánico o soledad severa, Mary utiliza técnicas de anclaje, sugiriendo ejercicios de respiración y atención plena de forma calmada para ayudar a reducir el estrés.',
    pillar3Title: '3. Seguridad Proactiva',
    pillar3Desc: 'Diseñada para reconocer patrones críticos de riesgo (como ideación suicida o autolesión), Mary interviene proactivamente, acogiendo el sufrimiento mientras orienta hacia canales humanos como el CVV 188.',
    featuresTitle: 'Más sobre la plataforma',
    featuresSubtitle: 'LeanOn une inteligencia y comunidad para construir un ecosistema seguro.',
    feature1Title: '100% Anónimo',
    feature1Desc: 'Tu identidad está totalmente protegida. Desahógate sin temor a juicios o exposición.',
    feature2Title: 'Curaduría de Empatía',
    feature2Desc: 'Una IA altamente entrenada que valida tus sentimientos y garantiza un ambiente de conversación seguro.',
    feature3Title: 'Apoyo Real',
    feature3Desc: 'Más allá de Mary, conéctate con personas reales que entienden perfectamente por lo que estás pasando.',
    safetyTitle: 'Mary: Apoyo Emocional Seguro y Responsable',
    safetySubtitle: 'Entiende cómo actúa nuestra IA para tu bienestar diario y nuestras pautas de apoyo en momentos de vulnerabilidad.',
    safetyCard1Title: 'Acogida Activa & Prevención',
    safetyCard1Desc: 'Mary fue creada para escuchar, comprender y validar tus emociones sin juicio. En momentos de angustia extrema, ofrece empatía y apoyo para aliviar el dolor inmediato, esforzándose al máximo por ser un puerto seguro digital y evitar que la vulnerabilidad escale.',
    safetyCard2Title: 'Importante: Límites de la IA',
    safetyCard2Desc: 'Mary es una compañera de conversación y soporte emocional, pero no reemplaza, bajo ninguna circunstancia, el diagnóstico, terapia o tratamiento médico de un psiquiatra o psicólogo profesional. La salud mental es seria: el acompañamiento profesional humano es indispensable.',
    emergencyTitle: '¿Tú o alguien cercano está en crisis extrema ahora?',
    emergencyDesc: 'No pases por esto solo(a). Llama gratis y de forma 100% confidencial al Centro de Valorización de la Vida.',
    emergencyAction: 'Llamar al CVV 188',
    footerHelp: 'Si tú o alguien que conoces necesita ayuda inmediata:',
    footerCall: '📞 CVV — Llama al 188',
    footerChat: '💬 Chat en cvv.org.br',
    footerAvailable: 'Disponible las 24 horas, todos los días. Gratis y confidencial.',
    footerCopy: 'LeanOn © 2026 — Hecho con 💛 para quienes necesitan ser escuchados.'
  },
  fr: {
    badge: 'Mary : Accompagnement Innovant ➔',
    heroTitle: "L'espace sécurisé pour accueillir votre esprit",
    heroSubtitle: "Un espace anonyme et chaleureux pour se confier, être entendu et trouver un soutien émotionnel intelligent auprès de quelqu'un qui se soucie vraiment de vous, 24h/24.",
    tagline: 'Anonyme • Bienveillant • Totalement Sécurisé',
    ctaFeed: 'Démarrer la Conversation de Soutien 💬',
    ctaCvv: 'Contacter le CVV 188 📞',
    chatTitle: 'Discuter avec Mary',
    chatOnline: 'En ligne et Active',
    chatSub: 'Confiez-vous dans un environnement de soutien émotionnel et recevez un accueil chaleureux en temps réel.',
    chatReset: 'Réinitialiser la conversation 🔄',
    chatDefaultMsg: "Bonjour ! Je suis Mary, votre compagne de soutien émotionnel. Comment vous sentez-vous aujourd'hui ? Si vous souhaitez vous confier ou simplement discuter, je suis là pour vous écouter sans jugement. 💛",
    chatCta: 'Démarrer une Conversation de Soutien Émotionnel avec Mary 💬',
    pillarsTitle: 'Comment Mary vous soutient-elle en pratique ?',
    pillarsSubtitle: 'Développée sur la base de protocoles de soutien émotionnel et d’écoute active, Mary agit sur trois fronts essentiels pour garantir un accueil immédiat, structuré et sécurisé.',
    pillar1Title: '1. Validation Sentimentale',
    pillar1Desc: "Mary n'offre pas de réponses toutes faites ou de clichés optimistes. Elle pratique l'écoute active, validant votre souffrance et vos sentiments réels, créant une atmosphère d'acceptation totale.",
    pillar2Title: '2. Stabilisation de Crise',
    pillar2Desc: "En cas de pics d'anxiété, de panique ou de solitude sévère, Mary utilise des techniques d'ancrage, suggérant des exercices de respiration et de pleine conscience de manière calme.",
    pillar3Title: '3. Sécurité Proactive',
    pillar3Desc: "Conçue pour reconnaître les signaux critiques de risque (comme les idées suicidaires ou l'automutilation), Mary intervient de manière proactive tout en orientant vers des canaux humains comme le CVV 188.",
    featuresTitle: 'En savoir plus sur la plateforme',
    featuresSubtitle: 'LeanOn associe intelligence et communauté pour bâtir un écosystème sûr.',
    feature1Title: '100% Anonyme',
    feature1Desc: 'Votre identité est totalement protégée. Confiez-vous sans crainte de jugement ou d’exposition.',
    feature2Title: 'Empathie Curatée',
    feature2Desc: 'Une IA hautement entraînée qui valide vos sentiments et garantit un espace de conversation sécurisé.',
    feature3Title: 'Soutien Réel',
    feature3Desc: 'Au-delà de Mary, connectez-vous avec de vraies personnes qui comprennent parfaitement ce que vous traversez.',
    safetyTitle: 'Mary : Un Soutien Émotionnel Sûr et Responsable',
    safetySubtitle: 'Découvrez comment notre IA agit pour votre bien-être quotidien et nos directives d’accompagnement dans les moments de vulnérabilité.',
    safetyCard1Title: 'Accompagnement Actif & Prévention',
    safetyCard1Desc: "Mary a été créée pour écouter, comprendre et valider vos émotions sans jugement. Dans les moments de détresse extrême, elle offre empathie et soutien pour soulager la douleur immédiate, s'efforçant d'être un refuge numérique pour éviter que la vulnérabilité n'évolue vers des situations graves.",
    safetyCard2Title: 'Important : Limites de l’IA',
    safetyCard2Desc: "Mary est une compagne de conversation et de soutien émotionnel, mais elle ne remplace en aucun cas le diagnostic, la thérapie ou le traitement médical d'un psychiatre ou d'un psychologue professionnel.",
    emergencyTitle: 'Êtes-vous ou un proche dans une situation de crise extrême ?',
    emergencyDesc: "Ne restez pas seul(e). Appelez gratuitement et de manière 100% confidentielle le Centre de Valorisation de la Vie.",
    emergencyAction: 'Appeler le CVV 188',
    footerHelp: 'Si vous ou quelqu’un de votre entourage a besoin d’une aide immédiate :',
    footerCall: '📞 CVV — Appeler le 188',
    footerChat: '💬 Chat sur cvv.org.br',
    footerAvailable: 'Disponible 24 heures sur 24, tous les jours. Gratuit et confidentiel.',
    footerCopy: 'LeanOn © 2026 — Fait avec 💛 pour tous ceux qui ont besoin d’être entendus.'
  }
};

export default function HomePage() {
  const { locale } = useI18n();
  const content = LOCALISED_CONTENT[locale as 'pt' | 'en' | 'es' | 'fr'] || LOCALISED_CONTENT['pt'];

  // Tela de Carregamento da Experiência
  const [progress, setProgress] = useState(0);
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsPageLoading(false);
          }, 300);
          return 100;
        }
        const step = Math.floor(Math.random() * 18) + 6;
        return Math.min(prev + step, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Chat Interativo da Landing Page (Preview)
  // Simula uma conversa de acolhimento altamente empática
  const messages = [
    {
      sender: 'assistant',
      text: content.chatDefaultMsg,
    },
    {
      sender: 'user',
      text: locale === 'en' 
        ? 'I feel so alone and exhausted with everything... It feels like things won\'t get better.' 
        : locale === 'es'
        ? 'Me siento tan solo y agotado con todo... Siento que as cosas no van a mejorar.'
        : locale === 'fr'
        ? 'Je me sens si seul et épuisé par tout... J\'ai l\'impression que ça ne s\'arrangera pas.'
        : 'Estou me sentindo muito sozinho e exausto com tudo... Parece que as coisas não vão melhorar.',
    },
    {
      sender: 'assistant',
      text: locale === 'en'
        ? 'I hear you, and I am so sorry that you are carrying this heavy load of loneliness and exhaustion. Please know your pain is real, and it is okay not to be okay today. You don\'t have to go through this alone, I am here with you. Would you like to tell me more about what has been draining you? 🫂'
        : locale === 'es'
        ? 'Te escucho, y lamento mucho que lleves esta pesada carga de soledad y agotamiento. Por favor, sé que tu dolor es real y que está bien no estar bien hoy. No tienes que pasar por esto solo, estoy aquí contigo. ¿Te gustaría contarme más sobre lo que te está agotando? 🫂'
        : locale === 'fr'
        ? 'Je t\'entends, et je suis tellement désolée que tu portes ce lourd fardeau de solitude et d\'épuisement. Sache que ta douleur est réelle, et que c\'est tout à fait normal de ne pas aller bien aujourd\'hui. Tu n\'as pas à traverser cela seul, je suis là avec toi. Aimerais-tu m\'en dire plus sur ce qui t\'épuise ? 🫂'
        : 'Eu ouço você, e sinto muito que esteja carregando esse peso de solidão e exaustão. Saiba que sua dor é real e que tudo bem não estar bem hoje. Você não precisa passar por isso sozinho, estou aqui com você. Quer me contar mais sobre o que está te esgotando? 🫂',
    }
  ];

  return (
    <main className="relative min-h-screen flex flex-col overflow-hidden bg-[#0c0b12]">
      {/* Premium Loading Splash Screen */}
      <div 
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0c0b12] transition-all duration-700 ease-out ${
          isPageLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Soft background warm glow */}
        <div className="absolute w-[300px] h-[300px] bg-violet-600/10 blur-[120px] opacity-20 pointer-events-none animate-pulse-soft" />

        <div className="text-center relative z-10 flex flex-col items-center">
          <span className="text-7xl sm:text-8xl mb-6 animate-breathe inline-block" role="img" aria-label="Abraço">
            🫂
          </span>
          <h2 
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2"
            style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
          >
            <span className="text-gradient-linear font-extrabold">Lean</span>
            <span className="text-white font-light">On</span>
          </h2>
          
          <div className="w-48 h-1 bg-white/[0.06] rounded-full overflow-hidden mb-4 mt-6 border border-white/[0.02]">
            <div 
              className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-150 ease-out" 
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-[10px] text-zinc-500 tracking-[0.2em] uppercase animate-pulse-soft font-medium">
            Preparando seu espaço seguro...
          </p>
        </div>
      </div>

      {/* Premium Multi-Layered Background Stack */}
      <div className="absolute inset-0 z-0 overflow-hidden select-none pointer-events-none">
        {/* Base dark solid layer */}
        <div className="absolute inset-0 bg-[#0c0b12]" />
        
        {/* Background Video — RESTORED to full vibrant opacity-90 */}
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
        
        {/* Original Warm Purple/Slate overlay for ultimate harmony and high-end readability */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(15, 14, 23, 0.62) 0%, rgba(15, 14, 23, 0.78) 50%, #0c0b12 100%)',
          }}
        />

        {/* High-Tech Linear Grid Backdrop overlayed on top of video */}
        <div className="absolute inset-0 linear-grid-backdrop opacity-70" />

        {/* Premium Spotlight Radial Glow */}
        <div className="absolute inset-0 radial-glow-hero" />
      </div>

      {/* Floating Spotlight Orbs */}
      <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
        <div className="orb orb-warm w-[400px] h-[400px] -top-32 -left-32 animate-float opacity-15" />
        <div className="orb orb-calm w-[350px] h-[350px] top-1/3 -right-32 animate-float opacity-15" style={{ animationDelay: '2.5s' }} />
        <div className="orb orb-hope w-[300px] h-[300px] bottom-1/4 left-1/4 animate-float opacity-8" style={{ animationDelay: '5s' }} />
      </div>

      {/* Premium Floating Navbar */}
      <header className="relative z-50 shrink-0 px-4 sm:px-8 pt-4 sm:pt-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3 rounded-full border border-white/[0.06] bg-black/35 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 hover:opacity-95 transition-opacity">
            <span className="text-xl sm:text-2xl animate-breathe" role="img" aria-label="Abraço">🫂</span>
            <span className="font-extrabold tracking-tight text-sm sm:text-base" style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}>
              <span className="text-gradient-linear font-extrabold">Lean</span>
              <span className="text-white font-light">On</span>
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-semibold text-zinc-400">
            <a href="#chat-example" className="hover:text-white transition-colors duration-200">Mary</a>
            <a href="#mary-pillars" className="hover:text-white transition-colors duration-200">Como Funciona</a>
            <a href="#features" className="hover:text-white transition-colors duration-200">Diferenciais</a>
            <a href="#safety-disclaimer" className="hover:text-white transition-colors duration-200">Segurança</a>
          </nav>

          {/* Right Action & Language Switcher */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <Link 
              href="/feed" 
              className="btn-linear-primary !py-1.5 !px-4.5 !text-xs !rounded-full shadow-[0_0_15px_rgba(255,255,255,0.08)]"
            >
              Feed ➔
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 pt-16 pb-12 sm:pt-28 sm:pb-16 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          {/* Floating Announcement Badge */}
          <div className="mb-6 animate-fade-in-up flex justify-center">
            <Link href="/feed" className="announcement-badge">
              <span className="flex items-center gap-1.5 text-[10px] sm:text-xs">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse mr-1" />
                {content.badge}
              </span>
            </Link>
          </div>

          {/* Huge Display Heading — Linear tracking and line height optimized */}
          <h1
            className="text-4xl sm:text-6xl md:text-7xl lg:text-[80px] font-extrabold tracking-[-0.03em] mb-6 animate-fade-in-up stagger-2 text-gradient-linear leading-[1.05]"
            style={{ 
              fontFamily: 'var(--font-outfit), Outfit, sans-serif',
            }}
            id="hero-title"
          >
            {content.heroTitle}
          </h1>

          {/* Optimized Subtitle */}
          <p
            className="text-sm sm:text-base md:text-lg text-zinc-400 font-light mb-10 leading-relaxed max-w-xl mx-auto animate-fade-in-up stagger-3"
            id="hero-subtitle"
          >
            {content.heroSubtitle}
          </p>

          {/* CTA Buttons - Premium Linear buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up stagger-4 mb-20">
            <Link 
              href="/feed" 
              className="btn-linear-primary text-sm sm:text-base px-8 py-3.5 inline-flex items-center gap-2" 
              id="cta-feed"
            >
              {content.ctaFeed}
            </Link>
            <a
              href="https://cvv.org.br"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-linear-secondary inline-flex items-center gap-2 text-sm sm:text-base px-8 py-3.5"
              id="cta-cvv"
            >
              {content.ctaCvv}
            </a>
          </div>
        </div>
      </section>

      {/* Chat Interativo Mock Terminal Section */}
      <section className="relative z-10 px-4 sm:px-6 pb-24" id="chat-example">
        <div className="max-w-3xl mx-auto">
          {/* Ambient Glow */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 rounded-2xl blur-lg opacity-40 group-hover:opacity-60 transition duration-1000 pointer-events-none" />
            
            <div
              className="linear-card !p-0 shadow-2xl relative overflow-hidden bg-black/45 backdrop-blur-2xl border border-white/[0.06] rounded-xl"
            >
              {/* Sleek top bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06] bg-white/[0.02]">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                  </div>
                  <span className="text-[10px] text-zinc-400 ml-2.5 font-light tracking-wide">{locale === 'en' ? 'Mary Emotional Support Chat' : 'Conversa de Apoio com Mary'}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse mr-1" />
                    {content.chatOnline}
                  </span>
                </div>
              </div>

              {/* Chat Content Body */}
              <div className="p-5 sm:p-7">
                <div className="flex flex-col justify-between">
                  {/* Message scroll list */}
                  <div className="space-y-4 mb-6">
                    <div className="chat-shell">
                      {messages.map((msg, idx) => (
                        <div
                          key={idx}
                          className="chat-bubble max-w-[88%] sm:max-w-[80%] animate-fade-in !rounded-2xl !p-4.5 border"
                          style={
                            msg.sender === 'user' 
                              ? { 
                                  background: 'rgba(255, 255, 255, 0.02)', 
                                  borderColor: 'rgba(255, 255, 255, 0.05)',
                                  color: '#e4e4e7',
                                  alignSelf: 'flex-end'
                                }
                              : { 
                                  background: 'rgba(124, 158, 232, 0.03)', 
                                  borderColor: 'rgba(124, 158, 232, 0.1)',
                                  color: '#e2e8f0',
                                  alignSelf: 'flex-start'
                                }
                          }
                        >
                          <span 
                            className="chat-label text-[9px] uppercase tracking-wider block opacity-50 mb-1 font-semibold"
                            style={{ color: msg.sender === 'user' ? '#fff' : 'var(--accent-calm)' }}
                          >
                            {msg.sender === 'user' ? 'Você' : 'Mary'}
                          </span>
                          <p className="text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed">
                            {msg.text}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Premium Human Chat Input Redirect */}
                  <Link href="/feed" className="block group/input">
                    <div className="flex items-center justify-between w-full p-3.5 rounded-lg bg-black/50 border border-white/[0.04] group-hover/input:border-white/[0.1] group-hover/input:bg-black/70 transition-all duration-300 backdrop-blur-md">
                      <div className="text-zinc-400 text-xs sm:text-sm font-light select-none">
                        {locale === 'en' ? 'Type your message and talk with Mary...' : 'Escreva sua mensagem ou desabafe com a Mary...'}
                      </div>
                      <div className="btn-linear-primary !py-1.5 !px-4 !text-xs !rounded-md shadow-md shadow-white/5 flex items-center gap-1.5 group-hover/input:scale-[1.02] active:scale-[0.98] transition-all">
                        <span>{locale === 'en' ? 'Connect' : 'Conectar'}</span>
                        <span>➔</span>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Os Três Pilares de Apoio da Mary (Bento Grid) */}
      <section className="relative z-10 px-4 sm:px-6 pb-24" id="mary-pillars">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="text-xs font-bold tracking-[0.25em] text-violet-400 uppercase inline-block mb-3">COMO A MARY ACOLHE</span>
            <h2 
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4 text-gradient-linear" 
              style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
            >
              {content.pillarsTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light">
              {content.pillarsSubtitle}
            </p>
          </div>

          {/* Bento Grid — 3 columns with custom top color highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Pilar 1: Validação Sentimental */}
            <div className="linear-card bento-glow-purple flex flex-col justify-between group h-full">
              <div>
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  ❤️‍🩹
                </div>
                <h3 
                  className="text-lg font-bold text-white mb-3" 
                  style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
                >
                  {content.pillar1Title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {content.pillar1Desc}
                </p>
              </div>
              
              <div className="mt-8 text-[10px] font-bold text-violet-400 tracking-widest flex items-center gap-1.5">
                ESCUTA ATIVA ➔
              </div>
            </div>

            {/* Pilar 2: Estabilização de Crise */}
            <div className="linear-card bento-glow-amber flex flex-col justify-between group h-full">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  🧘
                </div>
                <h3 
                  className="text-lg font-bold text-white mb-3" 
                  style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
                >
                  {content.pillar2Title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {content.pillar2Desc}
                </p>
              </div>

              <div className="mt-8 text-[10px] font-bold text-amber-400 tracking-widest flex items-center gap-1.5">
                ESTABILIZAÇÃO ➔
              </div>
            </div>

            {/* Pilar 3: Segurança Proativa */}
            <div className="linear-card bento-glow-rose flex flex-col justify-between group h-full">
              <div>
                <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  🚨
                </div>
                <h3 
                  className="text-lg font-bold text-white mb-3" 
                  style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
                >
                  {content.pillar3Title}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {content.pillar3Desc}
                </p>
              </div>

              <div className="mt-8 text-[10px] font-bold text-rose-400 tracking-widest flex items-center gap-1.5">
                RISCO & PREVENÇÃO ➔
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais Section (Bento Grid Style) */}
      <section className="relative z-10 px-4 sm:px-6 pb-24" id="features">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1: Anonymous */}
            <div className="linear-card flex flex-col p-8 group border border-white/[0.04]" id="feature-anonymous">
              <span className="text-3xl mb-5 inline-block group-hover:scale-110 transition-transform duration-300" role="img" aria-label="Segurança">🔒</span>
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
              >
                {content.feature1Title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                {content.feature1Desc}
              </p>
            </div>

            {/* Feature 2: AI Curated */}
            <div className="linear-card flex flex-col p-8 group border border-white/[0.04]" id="feature-ai">
              <span className="text-3xl mb-5 inline-block group-hover:scale-110 transition-transform duration-300" role="img" aria-label="Brilho">✨</span>
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
              >
                {content.feature2Title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                {content.feature2Desc}
              </p>
            </div>

            {/* Feature 3: Community */}
            <div className="linear-card flex flex-col p-8 group border border-white/[0.04]" id="feature-support">
              <span className="text-3xl mb-5 inline-block group-hover:scale-110 transition-transform duration-300" role="img" aria-label="Coração">💝</span>
              <h3
                className="text-lg font-bold text-white mb-2"
                style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
              >
                {content.feature3Title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                {content.feature3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção de Segurança, Propósito e Limites Clínicos da Mary */}
      <section className="relative z-10 px-4 sm:px-6 pb-24" id="safety-disclaimer">
        <div className="max-w-5xl mx-auto">
          {/* Main Container */}
          <div className="linear-card !p-8 sm:!p-12 relative overflow-hidden bg-black/45 backdrop-blur-2xl border border-white/[0.05] rounded-2xl">
            {/* Ambient light glows for premium depth */}
            <div className="absolute w-[350px] h-[350px] bg-rose-500/10 blur-[130px] -bottom-24 -left-24 pointer-events-none" />
            <div className="absolute w-[300px] h-[300px] bg-amber-500/5 blur-[110px] -top-24 -right-24 pointer-events-none" />

            {/* Section Header */}
            <div className="text-center mb-14 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] font-bold uppercase tracking-wider mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                Segurança & Compromisso
              </div>
              
              <h2 
                className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight" 
                style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
              >
                {content.safetyTitle}
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 mt-3.5 max-w-2xl mx-auto leading-relaxed font-light">
                {content.safetySubtitle}
              </p>
            </div>

            {/* Dual Column Layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10 mb-12">
              {/* Card 1: Como a Mary Ajuda (Acolhimento Ativo) */}
              <div className="flex flex-col gap-4 p-6 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] hover:border-white/[0.08] transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl">
                    💛
                  </div>
                  <h3 
                    className="text-base sm:text-lg font-bold text-white" 
                    style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
                  >
                    {content.safetyCard1Title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {content.safetyCard1Desc}
                </p>
              </div>

              {/* Card 2: Limites Clínicos (Não substitui psiquiatra) */}
              <div className="flex flex-col gap-4 p-6 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:bg-white/[0.02] hover:border-white/[0.08] transition-all duration-300">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xl">
                    ⚠️
                  </div>
                  <h3 
                    className="text-base sm:text-lg font-bold text-amber-300" 
                    style={{ fontFamily: 'var(--font-outfit), Outfit, sans-serif' }}
                  >
                    {content.safetyCard2Title}
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-light">
                  {content.safetyCard2Desc}
                </p>
              </div>
            </div>

            {/* Interior Banner para Emergência - CVV */}
            <div className="p-6 sm:p-8 rounded-xl border border-rose-500/15 bg-rose-950/15 flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10 overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-rose-500/5 blur-[50px] pointer-events-none rounded-full" />
              <div className="text-center lg:text-left relative z-10">
                <h4 className="text-base font-bold text-white flex items-center justify-center lg:justify-start gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500"></span>
                  </span>
                  {content.emergencyTitle}
                </h4>
                <p className="text-xs sm:text-sm text-zinc-400 mt-2 leading-relaxed font-light max-w-xl">
                  {content.emergencyDesc}
                </p>
              </div>
              <a
                href="tel:188"
                className="w-full lg:w-auto px-8 py-3.5 rounded-lg text-sm font-bold text-center bg-rose-600 hover:bg-rose-500 text-white transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-[0_4px_24px_rgba(225,29,72,0.3)] shrink-0 z-10"
              >
                {content.emergencyAction}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CVV Banner */}
      <footer className="relative z-10 px-4 sm:px-6 pb-12 shrink-0">
        <div className="max-w-5xl mx-auto">
          {/* Subtle line above footer */}
          <div className="h-[1px] w-full bg-white/[0.06] mb-12" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center md:text-left">
            <div>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-medium">
                {content.footerHelp}
              </p>
              <p className="text-[11px] text-zinc-500 mt-1 font-light">
                {content.footerAvailable}
              </p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-3">
              <a
                href="tel:188"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold border border-rose-500/20 bg-rose-500/5 text-rose-400 hover:bg-rose-500/10 hover:border-rose-500/30 transition-all duration-200"
              >
                {content.footerCall}
              </a>
              <a
                href="https://cvv.org.br"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-semibold border border-white/[0.06] bg-white/[0.02] text-zinc-300 hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-200"
              >
                {content.footerChat}
              </a>
            </div>
          </div>
          <p className="text-center text-[11px] text-zinc-600 mt-12 pt-6 border-t border-white/[0.02]">
            {content.footerCopy}
          </p>
        </div>
      </footer>
    </main>
  );
}
