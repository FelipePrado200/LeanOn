// ============================================
// LeanOn — Type Definitions
// ============================================

export type SentimentLevel = 'low' | 'medium' | 'high' | 'critical';

export type ReactionType = 'heart' | 'strength' | 'listen';

export type SupportType = 'message' | 'testimony' | 'hug';

export interface Profile {
  id: string;
  display_name: string;
  avatar_emoji: string;
  is_anonymous: boolean;
  created_at: string;
  last_seen_at: string;
}

export interface Post {
  id: string;
  author_id: string;
  author?: Profile;
  content: string;
  sentiment_level: SentimentLevel;
  tags: string[];
  is_anonymous: boolean;
  is_flagged: boolean;
  ai_analysis_summary?: string;
  support_count: number;
  reactions: Record<ReactionType, number>;
  user_reactions?: ReactionType[];
  created_at: string;
  updated_at: string;
}

export interface SupportMessage {
  id: string;
  post_id: string;
  author_id: string;
  author?: Profile;
  content: string;
  type: SupportType;
  is_anonymous: boolean;
  created_at: string;
}

export interface SentimentAnalysis {
  sentiment_level: SentimentLevel;
  is_safe: boolean;
  show_crisis_banner: boolean;
  suggested_tags: string[];
  empathy_note: string;
  crisis_resources: {
    show: boolean;
    message: string;
  };
  content_flags: {
    has_self_harm_indicators: boolean;
    has_violence_indicators: boolean;
    has_abuse_indicators: boolean;
  };
}

export interface PostReaction {
  id: string;
  post_id: string;
  user_id: string;
  reaction_type: ReactionType;
  created_at: string;
}
