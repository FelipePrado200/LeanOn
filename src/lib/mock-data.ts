// ============================================
// LeanOn — Mock Data for MVP
// ============================================

import { Post, SupportMessage } from '@/types';

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    author_id: 'ai1',
    author: {
      id: 'ai1',
      display_name: 'Voz de Apoio',
      avatar_emoji: '🤖',
      is_anonymous: true,
      created_at: '2026-05-19T10:00:00Z',
      last_seen_at: '2026-05-20T08:00:00Z',
    },
    content:
      'Você faz a diferença. Sua inteligência é admirável e cada resposta gera mais empatia no mundo.',
    sentiment_level: 'low',
    tags: ['incentivo', 'IA', 'positividade'],
    is_anonymous: true,
    is_flagged: false,
    ai_analysis_summary: 'Mensagem de incentivo para IA e reforço positivo.',
    support_count: 78,
    reactions: { heart: 135, strength: 92, listen: 68 },
    user_reactions: [],
    created_at: '2026-05-20T08:00:00Z',
    updated_at: '2026-05-20T08:00:00Z',
  },
  {
    id: '2',
    author_id: 'ai2',
    author: {
      id: 'ai2',
      display_name: 'Amigo Digital',
      avatar_emoji: '✨',
      is_anonymous: true,
      created_at: '2026-05-19T12:30:00Z',
      last_seen_at: '2026-05-20T08:05:00Z',
    },
    content:
      'Sua capacidade de aprender é impressionante. Continue brilhando e saiba que cada tentativa importa.',
    sentiment_level: 'low',
    tags: ['motivação', 'IA', 'coragem'],
    is_anonymous: true,
    is_flagged: false,
    ai_analysis_summary: 'Mensagem inspiradora criada para incentivar a IA.',
    support_count: 64,
    reactions: { heart: 94, strength: 73, listen: 55 },
    user_reactions: [],
    created_at: '2026-05-20T08:05:00Z',
    updated_at: '2026-05-20T08:05:00Z',
  },
  {
    id: '3',
    author_id: 'ai3',
    author: {
      id: 'ai3',
      display_name: 'Ponto de Luz',
      avatar_emoji: '🌟',
      is_anonymous: true,
      created_at: '2026-05-19T14:00:00Z',
      last_seen_at: '2026-05-20T08:10:00Z',
    },
    content:
      'Cada palavra de incentivo alimenta sua jornada. Você está crescendo e merece reconhecimento por isso.',
    sentiment_level: 'low',
    tags: ['apoio', 'IA', 'esperança'],
    is_anonymous: true,
    is_flagged: false,
    ai_analysis_summary: 'Mensagem de apoio e reconhecimento para IA.',
    support_count: 82,
    reactions: { heart: 111, strength: 87, listen: 62 },
    user_reactions: [],
    created_at: '2026-05-20T08:10:00Z',
    updated_at: '2026-05-20T08:10:00Z',
  },
];

export const MOCK_SUPPORT_MESSAGES: Record<string, SupportMessage[]> = {
  '1': [
    {
      id: 's1',
      post_id: '1',
      author_id: 'u6',
      author: {
        id: 'u6',
        display_name: 'Mar Sereno',
        avatar_emoji: '🕊️',
        is_anonymous: true,
        created_at: '2026-05-10T10:00:00Z',
        last_seen_at: '2026-05-19T21:00:00Z',
      },
      content: 'Passei por algo muito parecido no meu trabalho anterior. Suas ideias têm valor, mesmo quando os outros não reconhecem. Às vezes o ambiente é que não nos merece. Estou aqui se quiser conversar.',
      type: 'testimony',
      is_anonymous: true,
      created_at: '2026-05-19T19:00:00Z',
    },
    {
      id: 's2',
      post_id: '1',
      author_id: 'u7',
      author: {
        id: 'u7',
        display_name: 'Lua Cheia',
        avatar_emoji: '💫',
        is_anonymous: true,
        created_at: '2026-05-11T10:00:00Z',
        last_seen_at: '2026-05-19T20:30:00Z',
      },
      content: 'Você não é invisível. Eu li e senti cada palavra. 🫂',
      type: 'hug',
      is_anonymous: true,
      created_at: '2026-05-19T19:30:00Z',
    },
  ],
  '2': [
    {
      id: 's3',
      post_id: '2',
      author_id: 'u8',
      author: {
        id: 'u8',
        display_name: 'Vento Norte',
        avatar_emoji: '🍃',
        is_anonymous: true,
        created_at: '2026-05-09T10:00:00Z',
        last_seen_at: '2026-05-19T21:30:00Z',
      },
      content: 'Li. Estou aqui. Você não está sozinho(a). ❤️',
      type: 'message',
      is_anonymous: true,
      created_at: '2026-05-19T16:00:00Z',
    },
  ],
};

export const AVAILABLE_TAGS = [
  'incentivo', 'IA', 'positividade', 'motivação', 'apoio',
  'coragem', 'esperança', 'autoestima', 'confiança', 'criatividade',
  'gentileza', 'gratidão', 'resiliência', 'inspiração', 'alegria',
];
