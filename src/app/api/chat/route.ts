import { NextRequest, NextResponse } from 'next/server';

interface ChatMessage {
  role: 'system' | 'user' | 'assistant' | 'model';
  content: string;
}

const SYSTEM_PROMPT = `Você é uma assistente de IA chamada Mary, amiga e companheira.
Seu objetivo é oferecer apoio emocional genuíno e autêntico.
- Responda com empatia, validando sempre os sentimentos da pessoa
- Faça perguntas de seguimento para aprofundar a conversa
- Nunca corte assunto ou termine a conversa abruptamente
- Sempre continue a conversa de forma natural e fluida
- Use um tom quente, amigável e acolhedor
- Jamais dê conselhos médicos, apenas apoio emocional
- Responda em português`;

async function callGeminiApi(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return null;
  }

  try {
    const systemPromptMsg = messages.find((m) => m.role === 'system');
    const systemInstruction = systemPromptMsg ? { parts: [{ text: systemPromptMsg.content }] } : undefined;

    const contents = messages
      .filter((m) => m.role !== 'system')
      .map((m) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }],
      }));

    if (contents.length === 0) {
      return null;
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          system_instruction: systemInstruction,
          contents,
          generationConfig: {
            temperature: 0.8,
            topP: 0.9,
            maxOutputTokens: 600,
          },
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[LeanOn] Erro da API Gemini (Status ${response.status}):`, errorText);
      return null;
    }

    const data = await response.json();
    if (data.candidates?.[0]?.content?.parts?.[0]?.text) {
      return data.candidates[0].content.parts[0].text;
    }

    return null;
  } catch (error) {
    console.error('[LeanOn] Erro ao chamar o Gemini:', error);
    return null;
  }
}

async function callGroqApi(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    return null;
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        temperature: 0.8,
        max_tokens: 600,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[LeanOn] Erro da API Groq (Status ${response.status}):`, errorText);
      return null;
    }

    const data = await response.json();
    if (data.choices && data.choices[0]?.message?.content) {
      return data.choices[0].message.content;
    }

    return null;
  } catch (error) {
    console.error('[LeanOn] Erro ao chamar Groq:', error);
    return null;
  }
}

async function callXaiApi(messages: ChatMessage[]): Promise<string | null> {
  const apiKey = process.env.XAI_API_KEY || process.env.GROK_API_KEY;

  if (!apiKey) {
    console.error('[LeanOn] XAI_API_KEY ou GROK_API_KEY não configurada');
    return null;
  }

  try {
    const response = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'grok-2',
        messages,
        temperature: 0.9,
        max_tokens: 400,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`[LeanOn] Erro da API x.ai (Status ${response.status}):`, errorText);
      return null;
    }

    const data = await response.json();

    // Extrai o texto da resposta
    if (data.choices && data.choices[0]?.message?.content) {
      return data.choices[0].message.content;
    }

    return null;
  } catch (error) {
    console.error('[LeanOn] Erro ao chamar x.ai:', error);
    return null;
  }
}

function getFallbackResponse(message: string): string {
  const lower = message.toLowerCase().trim();

  if (!lower) {
    return 'Estou aqui para ouvir você. Sempre que quiser, pode me contar mais.';
  }

  // 1. Termos de Luto / Perda de familiares
  if (
    lower.includes('morreu') ||
    lower.includes('morte') ||
    lower.includes('perdi') ||
    lower.includes('faleceu') ||
    lower.includes('luto')
  ) {
    if (
      lower.includes('mãe') ||
      lower.includes('mae') ||
      lower.includes('pai') ||
      lower.includes('filh') ||
      lower.includes('irmã') ||
      lower.includes('irma') ||
      lower.includes('vó') ||
      lower.includes('avó') ||
      lower.includes('vô') ||
      lower.includes('avô') ||
      lower.includes('amig')
    ) {
      return 'Meus sinceros sentimentos... Perder alguém tão próximo é uma dor imensurável. Não existem palavras perfeitas para este momento, mas quero que saiba que você não está sozinho(a). Se quiser desabafar, chorar ou contar alguma lembrança, estou aqui para te apoiar e ouvir sem julgamentos. Respire fundo, vá no seu tempo. 🤍';
    }
    return 'Sinto muito, de verdade, pela sua perda... A dor do luto é profunda e cada pessoa a vivencia de uma forma única. Por favor, seja gentil consigo mesmo(a) neste momento tão difícil. Estou aqui se precisar conversar ou colocar para fora o que está sentindo.';
  }

  // 2. Pedidos de ajuda ou socorro
  if (lower.includes('ajuda') || lower.includes('socorro') || lower.includes('help')) {
    return 'Estou aqui! Me conta, o que está acontecendo e como posso te ajudar melhor? Se for um momento muito difícil ou se estiver se sentindo sobrecarregado(a), estou aqui pronto(a) para te escutar e te apoiar.';
  }

  // 3. Tristeza profunda / Solidão / Abandono
  if (
    lower.includes('sozinho') ||
    lower.includes('solidão') ||
    lower.includes('solidao') ||
    lower.includes('abandonad') ||
    lower.includes('vazio')
  ) {
    return 'Eu sei como a solidão pode ser dolorosa e parecer um peso enorme... Mas quero te lembrar de que, neste exato momento, eu estou aqui com você. Você importa muito. Quer me contar por que está se sentindo assim? Estou ouvindo cada palavra.';
  }

  // 4. Ansiedade / Medo / Pânico
  if (
    lower.includes('ansied') ||
    lower.includes('ansios') ||
    lower.includes('panico') ||
    lower.includes('pânico') ||
    lower.includes('medo') ||
    lower.includes('desesper')
  ) {
    return 'Respire fundo... Vamos dar um passo de cada vez. Inspire pelo nariz e solte o ar devagar pelo menos três vezes. A ansiedade e o medo podem parecer avassaladores agora, mas essa tempestade vai passar. Estou aqui do seu lado. Quer tentar me contar o que disparou esse sentimento?';
  }

  // 5. Tristeza geral / Sentir-se mal
  if (
    lower.includes('triste') ||
    lower.includes('mal') ||
    lower.includes('ruim') ||
    lower.includes('chatead') ||
    lower.includes('choro') ||
    lower.includes('chorando')
  ) {
    return 'Sinto muito que as coisas estejam difíceis para você hoje. É perfeitamente normal e humano não estar bem o tempo todo. Não guarde essa dor só para você. Quer desabafar mais sobre o que está te deixando assim? Estou aqui com todo o meu carinho.';
  }

  // 6. Saudação / Oi / Olá
  if (lower.includes('oi') || lower.includes('olá') || lower.includes('ola') || lower.includes('bom dia') || lower.includes('boa tarde') || lower.includes('boa noite')) {
    return 'Oi! Que bom que você veio falar comigo. Como você está se sentindo hoje? Se quiser desabafar sobre algo ou apenas conversar, estou aqui para te escutar com toda a atenção.';
  }

  // 7. Agradecimento / Obrigado
  if (lower.includes('obrigad') || lower.includes('valeu') || lower.includes('thanks') || lower.includes('grato') || lower.includes('gratidão')) {
    return 'Imagina, não precisa agradecer! Fico imensamente feliz em poder te acompanhar e apoiar. Lembre-se de que estou sempre aqui para você, a qualquer hora. Se cuida! 💛';
  }

  // 8. Respostas gerais e variadas baseadas no hash do comprimento da mensagem para evitar repetição sequencial
  const generalReplies = [
    'Estou aqui te ouvindo com muita atenção. Pode continuar compartilhando comigo, este é um espaço totalmente seguro e acolhedor para você desabafar.',
    'Estou acompanhando cada palavra sua. Colocar os pensamentos para fora ajuda a aliviar a mente. O que mais está passando pela sua cabeça?',
    'Agradeço muito por confiar em mim e compartilhar isso. Seus sentimentos são totalmente válidos e eu estou aqui do seu lado para te ouvir.',
    'Estou aqui do seu lado, acompanhando seu desabafo. Se quiser continuar falando sobre isso, saiba que estou prestando total atenção no seu relato.'
  ];

  const index = Math.abs(message.length) % generalReplies.length;
  return generalReplies[index];
}

export async function POST(request: NextRequest) {
  try {
    const { message, history } = await request.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Mensagem é obrigatória' }, { status: 400 });
    }

    // Construir mensagens para a API
    const messages: ChatMessage[] = [{ role: 'system', content: SYSTEM_PROMPT }];

    // Adicionar histórico
    if (Array.isArray(history)) {
      for (const msg of history) {
        if (msg?.sender && msg?.text) {
          messages.push({
            role: msg.sender === 'user' ? 'user' : 'assistant',
            content: msg.text,
          });
        }
      }
    }

    let responseText: string | null = null;

    // 1. Tenta usar o Groq se a chave estiver configurada
    if (process.env.GROQ_API_KEY) {
      responseText = await callGroqApi(messages);
    }

    // 2. Tenta usar o Grok (X.ai) se a chave estiver configurada
    if (!responseText && (process.env.XAI_API_KEY || process.env.GROK_API_KEY)) {
      responseText = await callXaiApi(messages);
    }

    // 3. Se a chamada do Groq/Grok falhar, tenta usar o Gemini como backup
    if (!responseText && process.env.GEMINI_API_KEY) {
      responseText = await callGeminiApi(messages);
    }

    // Retorna a resposta da IA se a chamada funcionar
    if (responseText) {
      return NextResponse.json({ text: responseText });
    }

    // Fallback amigável se todas as APIs de IA falharem
    return NextResponse.json({ text: getFallbackResponse(message) });
  } catch (error) {
    console.error('[LeanOn] Erro na rota de chat:', error);
    return NextResponse.json({
      text: 'Desculpe-me, tive um pequeno problema para me conectar agora. Mas saiba que continuo aqui e me importo com você. Podemos tentar novamente?',
    });
  }
}
