import { NextRequest, NextResponse } from "next/server";

// API Route — roda no SERVIDOR, não no navegador
// Faz o fetch pra API da OpenAI usando a chave do cliente

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { mensagens, apiKey, systemPrompt } = body;

  // Validação: chave existe?
  if (!apiKey) {
    return NextResponse.json(
      { erro: "API Key não foi enviada." },
      { status: 401 } // 401 = não autorizado
    );
  }

  // Validação: tem mensagens?
  if (!mensagens || mensagens.length === 0) {
    return NextResponse.json(
      { erro: "Nenhuma mensagem enviada." },
      { status: 400 } // 400 = requisição inválida
    );
  }

  try {
    // ============================================
    // FETCH PRA OPENAI — é aqui que a mágica acontece
    // Seu servidor faz uma requisição HTTP POST
    // pro servidor da OpenAI, mandando:
    //   1. A API Key no header (identificação)
    //   2. O modelo que quer usar
    //   3. As mensagens da conversa
    // ============================================
    const resposta = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",     // "Tô mandando JSON"
        "Authorization": `Bearer ${apiKey}`,     // "Minha chave é essa"
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",  // Modelo barato e rápido (bom pra testar)
        messages: [
          // System message = define quem a IA é (o briefing pro funcionário)
          // Se não tiver prompt configurado, usa um padrão genérico
          {
            role: "system",
            content: systemPrompt || "Você é um assistente útil. Responda em português.",
          },
          // Depois vem todas as mensagens da conversa (user + assistant)
          ...mensagens,
        ],
      }),
    });

    // Se a OpenAI retornou erro (chave inválida, sem crédito, etc)
    if (!resposta.ok) {
      const erro = await resposta.json();
      return NextResponse.json(
        { erro: erro.error?.message || "Erro na API da OpenAI." },
        { status: resposta.status }
      );
    }

    // Pega a resposta da OpenAI
    const dados = await resposta.json();

    // A resposta vem nessa estrutura:
    // dados.choices[0].message.content = "texto que a IA respondeu"
    const respostaIA = dados.choices[0].message.content;

    return NextResponse.json({ resposta: respostaIA });

  } catch {
    return NextResponse.json(
      { erro: "Não conseguiu conectar com a OpenAI. Verifique sua internet." },
      { status: 500 } // 500 = erro interno do servidor
    );
  }
}
