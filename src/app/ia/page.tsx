"use client";

import { useState } from "react";
import Link from "next/link";

interface Mensagem {
  role: "user" | "assistant";
  content: string;
}

export default function IAPage() {
  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [input, setInput] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function enviarMensagem(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || carregando) return;

    const apiKey = localStorage.getItem("api-key");
    const systemPrompt = localStorage.getItem("system-prompt");

    if (!apiKey) {
      alert("Você precisa configurar a API Key primeiro!");
      return;
    }

    const novaMensagem: Mensagem = { role: "user", content: input };
    const mensagensAtualizadas = [...mensagens, novaMensagem];
    setMensagens(mensagensAtualizadas);
    setInput("");
    setCarregando(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mensagens: mensagensAtualizadas,
          apiKey,
          systemPrompt,
        }),
      });

      const dados = await res.json();

      if (!res.ok) {
        setMensagens([
          ...mensagensAtualizadas,
          { role: "assistant", content: `Erro: ${dados.erro}` },
        ]);
        return;
      }

      setMensagens([
        ...mensagensAtualizadas,
        { role: "assistant", content: dados.resposta },
      ]);
    } catch {
      setMensagens([
        ...mensagensAtualizadas,
        { role: "assistant", content: "Erro ao conectar com a API." },
      ]);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col">
      {/* Header */}
      <div className="border-b border-zinc-800 p-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-zinc-400 hover:text-white text-sm"
          >
            ← Lab
          </Link>
          <h1 className="text-lg font-semibold">🤖 IA Integrada</h1>
        </div>
        <Link
          href="/ia/config"
          className="text-sm bg-zinc-800 hover:bg-zinc-700 px-3 py-1.5 rounded"
        >
          ⚙️ Configurar API Key
        </Link>
      </div>

      {/* Mensagens */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {mensagens.length === 0 && (
          <div className="text-center text-zinc-600 mt-20">
            <p className="text-4xl mb-4">🤖</p>
            <p>Mande uma mensagem pra começar.</p>
            <p className="text-sm mt-2">
              Não esqueça de{" "}
              <Link href="/ia/config" className="text-blue-400 underline">
                configurar a API Key
              </Link>{" "}
              antes.
            </p>
          </div>
        )}

        {mensagens.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[70%] rounded-lg px-4 py-2 ${
                msg.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-zinc-800 text-zinc-100"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {carregando && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 text-zinc-400 rounded-lg px-4 py-2">
              Pensando...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={enviarMensagem}
        className="border-t border-zinc-800 p-4 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Digite sua mensagem..."
          className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={carregando || !input.trim()}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 disabled:text-zinc-500 px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
