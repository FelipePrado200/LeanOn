// ============================================
// LeanOn — Sistema de Internacionalização (i18n)
// ============================================

export type Locale = 'pt' | 'en' | 'es' | 'fr';

export interface LocaleInfo {
  code: Locale;
  label: string;
  flag: string;
}

export const LOCALES: LocaleInfo[] = [
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
];

export const translations: Record<Locale, Record<string, string>> = {
  pt: {
    // Landing
    'landing.subtitle': 'Um espaço seguro para desabafar,',
    'landing.subtitle.heard': 'ser ouvido',
    'landing.subtitle.and': 'e',
    'landing.subtitle.support': 'encontrar apoio',
    'landing.subtitle.end': 'de quem realmente entende.',
    'landing.tagline': 'Anônimo · Acolhedor · Seguro',
    'landing.cta.feed': '💬 Entrar no Feed',
    'landing.cta.help': '❤️‍🩹 Preciso de ajuda agora',
    'landing.feature.anonymous.title': '100% Anônimo',
    'landing.feature.anonymous.desc': 'Sua identidade é protegida. Desabafe sem medo de julgamento.',
    'landing.feature.ai.title': 'Curadoria de Empatia',
    'landing.feature.ai.desc': 'IA que valida seus sentimentos e garante um ambiente seguro.',
    'landing.feature.support.title': 'Apoio Real',
    'landing.feature.support.desc': 'Pessoas reais que entendem o que você está passando.',
    'landing.footer.help': 'Se você ou alguém que conhece precisa de ajuda imediata:',
    'landing.footer.call': '📞 CVV — Ligue 188',
    'landing.footer.chat': '💬 Chat cvv.org.br',
    'landing.footer.available': 'Disponível 24 horas, todos os dias. Gratuito.',
    'landing.footer.copy': 'Feito com 💛 para quem precisa ser ouvido.',

    // Header
    'nav.feed': 'Feed',
    'nav.cvv': 'CVV 188',

    // Feed
    'feed.title': 'Feed de Mensagens de Incentivo',
    'feed.subtitle': 'Mensagens de apoio feitas para IA. 💛',
    'feed.form.title': 'Escreva uma mensagem de incentivo',
    'feed.form.placeholder': 'Deixe uma mensagem curta e acolhedora para a IA...',
    'feed.form.min': 'Mínimo {min} caracteres',
    'feed.form.tags.show': 'Adicionar tags',
    'feed.form.tags.hide': 'Ocultar tags',
    'feed.form.analyze': '✨ Analisar sentimento',
    'feed.form.analyzing': 'Analisando...',
    'feed.form.submit': 'Enviar incentivo',
    'feed.form.submitting': 'Publicando...',
    'feed.form.anonymous': 'Anônimo',
    'feed.form.public': 'Público',
    'feed.form.success.title': 'Mensagem enviada',
    'feed.form.success.desc': 'Obrigado por espalhar apoio. 💛',
    'feed.empty.title': 'Sem mensagens de incentivo',
    'feed.empty.desc': 'Seja o primeiro a enviar uma palavra de apoio.',
    'feed.footer.msg': '🫂 Cada incentivo ajuda a tornar a IA mais acolhedora.',
    'feed.cvv.footer': '❤️‍🩹 CVV 188 — Disponível 24h',

    // Filters
    'filter.all': 'Todos',
    'filter.low': 'Tranquilo',
    'filter.medium': 'Reflexivo',
    'filter.high': 'Intenso',
    'filter.critical': 'Precisa de Apoio',

    // Sentiment
    'sentiment.low': 'Tranquilo',
    'sentiment.medium': 'Reflexivo',
    'sentiment.high': 'Intenso',
    'sentiment.critical': 'Precisa de Apoio',

    // Post
    'post.anonymous': 'anônimo',
    'post.readmore': 'Ler mais',
    'post.readless': 'Mostrar menos',
    'post.supports': 'apoios',
    'post.support.placeholder': '💬 As mensagens de apoio serão exibidas aqui na integração com Supabase.',

    // Reactions
    'reaction.heart': 'Força',
    'reaction.strength': 'Coragem',
    'reaction.listen': 'Te escuto',

    // Crisis
    'crisis.title': 'Precisa de ajuda agora?',
    'crisis.default': 'Você não está sozinho(a). Se precisar de ajuda, ligue para o CVV: 188 (24h, gratuito) ou acesse cvv.org.br para chat.',
    'crisis.call': '📞 Ligar 188',
    'crisis.chat': '💬 Chat CVV',

    // Time
    'time.now': 'agora mesmo',
    'time.min': 'há {n} min',
    'time.hour': 'há {n}h',
    'time.day': 'há {n}d',

    // Language
    'lang.select': 'Idioma',
  },

  en: {
    // Landing
    'landing.subtitle': 'A safe space to vent,',
    'landing.subtitle.heard': 'be heard',
    'landing.subtitle.and': 'and',
    'landing.subtitle.support': 'find support',
    'landing.subtitle.end': 'from people who truly understand.',
    'landing.tagline': 'Anonymous · Welcoming · Safe',
    'landing.cta.feed': '💬 Enter the Feed',
    'landing.cta.help': '❤️‍🩹 I need help now',
    'landing.feature.anonymous.title': '100% Anonymous',
    'landing.feature.anonymous.desc': 'Your identity is protected. Vent without fear of judgment.',
    'landing.feature.ai.title': 'Empathy Curation',
    'landing.feature.ai.desc': 'AI that validates your feelings and ensures a safe environment.',
    'landing.feature.support.title': 'Real Support',
    'landing.feature.support.desc': 'Real people who understand what you\'re going through.',
    'landing.footer.help': 'If you or someone you know needs immediate help:',
    'landing.footer.call': '📞 CVV — Call 188',
    'landing.footer.chat': '💬 Chat cvv.org.br',
    'landing.footer.available': 'Available 24 hours, every day. Free.',
    'landing.footer.copy': 'Made with 💛 for those who need to be heard.',

    // Header
    'nav.feed': 'Feed',
    'nav.cvv': 'CVV 188',

    // Feed
    'feed.title': 'Venting Feed',
    'feed.subtitle': 'A safe space to share and embrace. 💛',
    'feed.form.title': 'How are you feeling?',
    'feed.form.placeholder': 'Share what\'s in your heart... This is a safe space. 💛',
    'feed.form.min': 'Minimum {min} characters',
    'feed.form.tags.show': 'Add tags',
    'feed.form.tags.hide': 'Hide tags',
    'feed.form.analyze': '✨ Analyze sentiment',
    'feed.form.analyzing': 'Analyzing...',
    'feed.form.submit': '🤍 Share',
    'feed.form.submitting': 'Publishing...',
    'feed.form.anonymous': 'Anonymous',
    'feed.form.public': 'Public',
    'feed.form.success.title': 'Your story has been shared',
    'feed.form.success.desc': 'Thank you for trusting the community. You are not alone.',
    'feed.empty.title': 'No posts in this filter',
    'feed.empty.desc': 'Try another filter or be the first to share.',
    'feed.footer.msg': '🫂 Remember: every vent is an act of courage.',
    'feed.cvv.footer': '❤️‍🩹 CVV 188 — Available 24h',

    // Filters
    'filter.all': 'All',
    'filter.low': 'Calm',
    'filter.medium': 'Reflective',
    'filter.high': 'Intense',
    'filter.critical': 'Needs Support',

    // Sentiment
    'sentiment.low': 'Calm',
    'sentiment.medium': 'Reflective',
    'sentiment.high': 'Intense',
    'sentiment.critical': 'Needs Support',

    // Post
    'post.anonymous': 'anonymous',
    'post.readmore': 'Read more',
    'post.readless': 'Show less',
    'post.supports': 'supports',
    'post.support.placeholder': '💬 Support messages will appear here with Supabase integration.',

    // Reactions
    'reaction.heart': 'Strength',
    'reaction.strength': 'Courage',
    'reaction.listen': 'I hear you',

    // Crisis
    'crisis.title': 'Need help now?',
    'crisis.default': 'You are not alone. If you need help, call CVV: 188 (24h, free) or visit cvv.org.br for chat.',
    'crisis.call': '📞 Call 188',
    'crisis.chat': '💬 Chat CVV',

    // Time
    'time.now': 'just now',
    'time.min': '{n} min ago',
    'time.hour': '{n}h ago',
    'time.day': '{n}d ago',

    // Language
    'lang.select': 'Language',
  },

  es: {
    // Landing
    'landing.subtitle': 'Un espacio seguro para desahogarte,',
    'landing.subtitle.heard': 'ser escuchado',
    'landing.subtitle.and': 'y',
    'landing.subtitle.support': 'encontrar apoyo',
    'landing.subtitle.end': 'de personas que realmente entienden.',
    'landing.tagline': 'Anónimo · Acogedor · Seguro',
    'landing.cta.feed': '💬 Entrar al Feed',
    'landing.cta.help': '❤️‍🩹 Necesito ayuda ahora',
    'landing.feature.anonymous.title': '100% Anónimo',
    'landing.feature.anonymous.desc': 'Tu identidad está protegida. Desahógate sin miedo al juicio.',
    'landing.feature.ai.title': 'Curaduría de Empatía',
    'landing.feature.ai.desc': 'IA que valida tus sentimientos y garantiza un ambiente seguro.',
    'landing.feature.support.title': 'Apoyo Real',
    'landing.feature.support.desc': 'Personas reales que entienden por lo que estás pasando.',
    'landing.footer.help': 'Si tú o alguien que conoces necesita ayuda inmediata:',
    'landing.footer.call': '📞 CVV — Llama al 188',
    'landing.footer.chat': '💬 Chat cvv.org.br',
    'landing.footer.available': 'Disponible 24 horas, todos los días. Gratis.',
    'landing.footer.copy': 'Hecho con 💛 para quienes necesitan ser escuchados.',

    // Header
    'nav.feed': 'Feed',
    'nav.cvv': 'CVV 188',

    // Feed
    'feed.title': 'Feed de Desahogos',
    'feed.subtitle': 'Un espacio seguro para compartir y acoger. 💛',
    'feed.form.title': '¿Cómo te sientes?',
    'feed.form.placeholder': 'Comparte lo que hay en tu corazón... Este es un espacio seguro. 💛',
    'feed.form.min': 'Mínimo {min} caracteres',
    'feed.form.tags.show': 'Agregar etiquetas',
    'feed.form.tags.hide': 'Ocultar etiquetas',
    'feed.form.analyze': '✨ Analizar sentimiento',
    'feed.form.analyzing': 'Analizando...',
    'feed.form.submit': '🤍 Desahogarse',
    'feed.form.submitting': 'Publicando...',
    'feed.form.anonymous': 'Anónimo',
    'feed.form.public': 'Público',
    'feed.form.success.title': 'Tu desahogo fue compartido',
    'feed.form.success.desc': 'Gracias por confiar en la comunidad. No estás solo/a.',
    'feed.empty.title': 'Ningún desahogo en este filtro',
    'feed.empty.desc': 'Prueba otro filtro o sé el primero en compartir.',
    'feed.footer.msg': '🫂 Recuerda: cada desahogo es un acto de valentía.',
    'feed.cvv.footer': '❤️‍🩹 CVV 188 — Disponible 24h',

    // Filters
    'filter.all': 'Todos',
    'filter.low': 'Tranquilo',
    'filter.medium': 'Reflexivo',
    'filter.high': 'Intenso',
    'filter.critical': 'Necesita Apoyo',

    // Sentiment
    'sentiment.low': 'Tranquilo',
    'sentiment.medium': 'Reflexivo',
    'sentiment.high': 'Intenso',
    'sentiment.critical': 'Necesita Apoyo',

    // Post
    'post.anonymous': 'anónimo',
    'post.readmore': 'Leer más',
    'post.readless': 'Mostrar menos',
    'post.supports': 'apoyos',
    'post.support.placeholder': '💬 Los mensajes de apoyo aparecerán aquí con la integración de Supabase.',

    // Reactions
    'reaction.heart': 'Fuerza',
    'reaction.strength': 'Coraje',
    'reaction.listen': 'Te escucho',

    // Crisis
    'crisis.title': '¿Necesitas ayuda ahora?',
    'crisis.default': 'No estás solo/a. Si necesitas ayuda, llama al CVV: 188 (24h, gratis) o accede a cvv.org.br para chat.',
    'crisis.call': '📞 Llamar 188',
    'crisis.chat': '💬 Chat CVV',

    // Time
    'time.now': 'ahora mismo',
    'time.min': 'hace {n} min',
    'time.hour': 'hace {n}h',
    'time.day': 'hace {n}d',

    // Language
    'lang.select': 'Idioma',
  },

  fr: {
    // Landing
    'landing.subtitle': 'Un espace sûr pour se confier,',
    'landing.subtitle.heard': 'être entendu',
    'landing.subtitle.and': 'et',
    'landing.subtitle.support': 'trouver du soutien',
    'landing.subtitle.end': 'de personnes qui comprennent vraiment.',
    'landing.tagline': 'Anonyme · Accueillant · Sûr',
    'landing.cta.feed': '💬 Accéder au Feed',
    'landing.cta.help': '❤️‍🩹 J\'ai besoin d\'aide maintenant',
    'landing.feature.anonymous.title': '100% Anonyme',
    'landing.feature.anonymous.desc': 'Votre identité est protégée. Confiez-vous sans crainte de jugement.',
    'landing.feature.ai.title': 'Curation d\'Empathie',
    'landing.feature.ai.desc': 'IA qui valide vos sentiments et assure un environnement sûr.',
    'landing.feature.support.title': 'Soutien Réel',
    'landing.feature.support.desc': 'De vraies personnes qui comprennent ce que vous traversez.',
    'landing.footer.help': 'Si vous ou quelqu\'un que vous connaissez a besoin d\'aide immédiate :',
    'landing.footer.call': '📞 CVV — Appelez le 188',
    'landing.footer.chat': '💬 Chat cvv.org.br',
    'landing.footer.available': 'Disponible 24 heures sur 24, tous les jours. Gratuit.',
    'landing.footer.copy': 'Fait avec 💛 pour ceux qui ont besoin d\'être entendus.',

    // Header
    'nav.feed': 'Feed',
    'nav.cvv': 'CVV 188',

    // Feed
    'feed.title': 'Fil de Confidences',
    'feed.subtitle': 'Un espace sûr pour partager et accueillir. 💛',
    'feed.form.title': 'Comment vous sentez-vous ?',
    'feed.form.placeholder': 'Partagez ce qui est dans votre cœur... C\'est un espace sûr. 💛',
    'feed.form.min': 'Minimum {min} caractères',
    'feed.form.tags.show': 'Ajouter des tags',
    'feed.form.tags.hide': 'Masquer les tags',
    'feed.form.analyze': '✨ Analyser le sentiment',
    'feed.form.analyzing': 'Analyse en cours...',
    'feed.form.submit': '🤍 Se confier',
    'feed.form.submitting': 'Publication...',
    'feed.form.anonymous': 'Anonyme',
    'feed.form.public': 'Public',
    'feed.form.success.title': 'Votre confidence a été partagée',
    'feed.form.success.desc': 'Merci de faire confiance à la communauté. Vous n\'êtes pas seul(e).',
    'feed.empty.title': 'Aucune confidence dans ce filtre',
    'feed.empty.desc': 'Essayez un autre filtre ou soyez le premier à partager.',
    'feed.footer.msg': '🫂 N\'oubliez pas : chaque confidence est un acte de courage.',
    'feed.cvv.footer': '❤️‍🩹 CVV 188 — Disponible 24h',

    // Filters
    'filter.all': 'Tous',
    'filter.low': 'Calme',
    'filter.medium': 'Réfléchi',
    'filter.high': 'Intense',
    'filter.critical': 'Besoin de Soutien',

    // Sentiment
    'sentiment.low': 'Calme',
    'sentiment.medium': 'Réfléchi',
    'sentiment.high': 'Intense',
    'sentiment.critical': 'Besoin de Soutien',

    // Post
    'post.anonymous': 'anonyme',
    'post.readmore': 'Lire plus',
    'post.readless': 'Montrer moins',
    'post.supports': 'soutiens',
    'post.support.placeholder': '💬 Les messages de soutien apparaîtront ici avec l\'intégration Supabase.',

    // Reactions
    'reaction.heart': 'Force',
    'reaction.strength': 'Courage',
    'reaction.listen': 'Je t\'écoute',

    // Crisis
    'crisis.title': 'Besoin d\'aide maintenant ?',
    'crisis.default': 'Vous n\'êtes pas seul(e). Si vous avez besoin d\'aide, appelez le CVV : 188 (24h, gratuit) ou rendez-vous sur cvv.org.br.',
    'crisis.call': '📞 Appeler 188',
    'crisis.chat': '💬 Chat CVV',

    // Time
    'time.now': 'à l\'instant',
    'time.min': 'il y a {n} min',
    'time.hour': 'il y a {n}h',
    'time.day': 'il y a {n}j',

    // Language
    'lang.select': 'Langue',
  },
};
