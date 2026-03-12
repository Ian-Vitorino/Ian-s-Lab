"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ConfigPage() {
  const [apiKey, setApiKey] = useState("");
  const [prompt, setPrompt] = useState("");
  const [salvo, setSalvo] = useState(false);

  // Carrega os dados salvos quando a página abre
  useEffect(() => {
    const chaveSalva = localStorage.getItem("api-key");
    const promptSalvo = localStorage.getItem("system-prompt");
    if (chaveSalva) setApiKey(chaveSalva);
    if (promptSalvo) setPrompt(promptSalvo);
  }, []);

  function salvar() {
    if (!apiKey.trim()) {
      alert("Cole sua API Key primeiro!");
      return;
    }

    localStorage.setItem("api-key", apiKey.trim());
    localStorage.setItem("system-prompt", prompt.trim());
    setSalvo(true);
    setTimeout(() => setSalvo(false), 2000);
  }

  function limpar() {
    localStorage.removeItem("api-key");
    localStorage.removeItem("system-prompt");
    setApiKey("");
    setPrompt("");
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <Link
        href="/ia"
        className="text-zinc-400 hover:text-white text-sm mb-6 inline-block"
      >
        ← Voltar pro Chat
      </Link>

      <h1 className="text-3xl font-bold mb-2">⚙️ Configuração</h1>
      <p className="text-zinc-400 mb-8">
        Configure sua API Key e o prompt do sistema.
      </p>

      <div className="max-w-lg space-y-4">
        <div>
          <label className="block text-sm text-zinc-400 mb-1">API Key</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-... ou sua chave"
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm text-zinc-400 mb-1">
            Prompt do Sistema
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ex: Você é um cozinheiro brasileiro especialista em comida caseira. Responda sempre com receitas simples."
            rows={4}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-2 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 resize-none"
          />
          <p className="text-zinc-600 text-xs mt-1">
            Isso define quem a IA é. Deixe vazio pra ela ser uma assistente genérica.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={salvar}
            className="bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            {salvo ? "✓ Salvo!" : "Salvar"}
          </button>
          <button
            onClick={limpar}
            className="bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-lg font-medium transition-colors"
          >
            Limpar
          </button>
        </div>

        {/* Explicação educativa */}
        <div className="mt-8 border border-zinc-800 rounded-lg p-4 bg-zinc-900">
          <h3 className="font-semibold mb-2">📚 O que tá acontecendo aqui?</h3>
          <ul className="text-sm text-zinc-400 space-y-2">
            <li>
              <strong className="text-zinc-200">System Prompt</strong> — é a primeira
              instrução que a IA recebe, antes do usuário falar. Define a
              personalidade, regras e comportamento da IA. É tipo o briefing que
              você dá pro funcionário antes dele começar a trabalhar.
            </li>
            <li>
              <strong className="text-zinc-200">localStorage</strong> — armazenamento
              do navegador. Tipo uma gavetinha que só o seu navegador acessa.
            </li>
            <li>
              <strong className="text-zinc-200">API Key no frontend?</strong> — Aqui tá ok
              porque é seu Lab pessoal. Em produção, a chave ficaria no servidor
              dentro de um arquivo <code className="bg-zinc-800 px-1 rounded">.env</code>.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
