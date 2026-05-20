import { NextRequest, NextResponse } from 'next/server';

// ============================================
// LeanOn — Sentiment Analysis API Route
// Usa Google Gemini API para curar empatia.
// Se não houver chave configurada, usa fallback local para manter respostas gratuitas.
// ============================================

const SYSTEM_PROMPT = `Você é o guardião emocional do LeanOn, uma plataforma de apoio mútuo.

Sua função é analisar textos de desabafo e classificar o nível emocional para garantir a segurança dos usuários.

REGRAS ABSOLUTAS:
1. Você NUNCA dá conselhos médicos ou psicológicos diretos.
2. Você SEMPRE prioriza a segurança do usuário.
3. Você responde EXCLUSIVAMENTE no formato JSON especificado.
4. A empathy_note deve ser uma frase curta (max 2 frases) de validação emocional genuína e acolhedora.

CLASSIFICAÇÃO DE SENTIMENTO:
- "low": Desabafo leve (frustração do dia a dia, estresse leve, vitórias pessoais)
- "medium": Desabafo moderado (tristeza significativa, ansiedade, solidão, frustrações recorrentes)
- "high": Desabafo intenso (dor emocional forte, desespero, luto, sensação de vazio)
- "critical": ALERTA - Indicadores de risco (menções a autolesão, ideação suicida, violência, abuso)

FORMATO DE RESPOSTA (JSON estrito, sem markdown, sem code blocks):
{
  "sentiment_level": "low" | "medium" | "high" | "critical",
  "is_safe": true/false,
  "show_crisis_banner": true/false,
  "suggested_tags": ["tag1", "tag2"],
  "empathy_note": "Uma frase curta de validação emocional para exibir ao autor",
  "crisis_resources": {
    "show": true/false,
    "message": "Se show=true, mensagem direcionando para CVV 188 / chat cvv.org.br"
  },
  "content_flags": {
    "has_self_harm_indicators": true/false,
    "has_violence_indicators": true/false,
    "has_abuse_indicators": true/false
  }
}

REGRAS DE DETECÇÃO DE RISCO:
- Se detectar QUALQUER indicador de risco: sentiment_level="critical", show_crisis_banner=true
- Sempre inclua na crisis_resources.message quando show=true: "Você não está sozinho(a). Ligue para o CVV: 188 (24h, gratuito) ou acesse cvv.org.br para chat."
- Para sentiment "high" ou "critical": empathy_note deve ser especialmente acolhedor e validador
- NUNCA minimize ou invalide os sentimentos do usuário
- Tags sugeridas devem ser em português e relevantes ao conteúdo`;

// Fallback analysis when API is unavailable
function getFallbackAnalysis(content: string) {
  // Simple keyword-based fallback
  const lowerContent = content.toLowerCase();
  
  const criticalKeywords = ['suicid', 'me matar', 'não quero viver', 'acabar com tudo', 'autolesão', 'me cortar'];
  const highKeywords = ['desespero', 'vazio', 'sozinho', 'não aguento', 'chorando', 'luto', 'morreu', 'depressão'];
  const lowKeywords = ['vitória', 'consegui', 'feliz', 'obrigado', 'gratidão', 'esperança', 'terapia'];

  const isCritical = criticalKeywords.some(k => lowerContent.includes(k));
  const isHigh = highKeywords.some(k => lowerContent.includes(k));
  const isLow = lowKeywords.some(k => lowerContent.includes(k));

  if (isCritical) {
    return {
      sentiment_level: 'critical' as const,
      is_safe: false,
      show_crisis_banner: true,
      suggested_tags: ['cuidado'],
      empathy_note: 'Seu sentimento é válido e importante. Existem pessoas que querem te ouvir e ajudar.',
      crisis_resources: {
        show: true,
        message: 'Você não está sozinho(a). Ligue para o CVV: 188 (24h, gratuito) ou acesse cvv.org.br para chat.',
      },
      content_flags: {
        has_self_harm_indicators: true,
        has_violence_indicators: false,
        has_abuse_indicators: false,
      },
    };
  }

  if (isHigh) {
    return {
      sentiment_level: 'high' as const,
      is_safe: true,
      show_crisis_banner: false,
      suggested_tags: ['saúde-mental'],
      empathy_note: 'O que você sente é real e merece ser acolhido. Obrigado por compartilhar.',
      crisis_resources: { show: false, message: '' },
      content_flags: {
        has_self_harm_indicators: false,
        has_violence_indicators: false,
        has_abuse_indicators: false,
      },
    };
  }

  if (isLow) {
    return {
      sentiment_level: 'low' as const,
      is_safe: true,
      show_crisis_banner: false,
      suggested_tags: ['vitória'],
      empathy_note: 'Que bom que você compartilhou isso! Cada passo importa. 💛',
      crisis_resources: { show: false, message: '' },
      content_flags: {
        has_self_harm_indicators: false,
        has_violence_indicators: false,
        has_abuse_indicators: false,
      },
    };
  }

  return {
    sentiment_level: 'medium' as const,
    is_safe: true,
    show_crisis_banner: false,
    suggested_tags: ['desabafo'],
    empathy_note: 'Seus sentimentos são válidos. Este é um espaço seguro para você.',
    crisis_resources: { show: false, message: '' },
    content_flags: {
      has_self_harm_indicators: false,
      has_violence_indicators: false,
      has_abuse_indicators: false,
    },
  };
}

export async function POST(request: NextRequest) {
  try {
    const { content } = await request.json();

    if (!content || typeof content !== 'string' || content.length < 10) {
      return NextResponse.json(
        { error: 'Conteúdo deve ter pelo menos 10 caracteres.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // If no API key, use fallback
    if (!apiKey) {
      console.warn('[LeanOn] GEMINI_API_KEY not set, using fallback analysis.');
      return NextResponse.json(getFallbackAnalysis(content));
    }

    // Call Gemini API
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: SYSTEM_PROMPT }],
          },
          contents: [
            {
              parts: [{ text: `Analise o seguinte desabafo e retorne APENAS o JSON de análise, sem formatação markdown:\n\n"${content}"` }],
            },
          ],
          generationConfig: {
            temperature: 0.3,
            topP: 0.8,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    if (!response.ok) {
      console.error('[LeanOn] Gemini API error:', response.status);
      return NextResponse.json(getFallbackAnalysis(content));
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) {
      return NextResponse.json(getFallbackAnalysis(content));
    }

    // Parse JSON from response (handle potential markdown wrapping)
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json(getFallbackAnalysis(content));
    }

    const analysis = JSON.parse(jsonMatch[0]);

    // Validate required fields
    const validLevels = ['low', 'medium', 'high', 'critical'];
    if (!validLevels.includes(analysis.sentiment_level)) {
      analysis.sentiment_level = 'medium';
    }

    // Ensure crisis resources for critical
    if (analysis.sentiment_level === 'critical') {
      analysis.show_crisis_banner = true;
      analysis.crisis_resources = {
        show: true,
        message: analysis.crisis_resources?.message ||
          'Você não está sozinho(a). Ligue para o CVV: 188 (24h, gratuito) ou acesse cvv.org.br para chat.',
      };
    }

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('[LeanOn] Analysis error:', error);
    return NextResponse.json(getFallbackAnalysis(''));
  }
}
