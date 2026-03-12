"use client";

import dynamic from "next/dynamic";
import Link from "next/link";

// Leaflet não funciona no servidor (SSR), então carregamos só no navegador
// Isso se chama "dynamic import" — carrega o componente só quando o navegador precisar
const MapaInterativo = dynamic(() => import("@/components/MapaInterativo"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] bg-zinc-900 rounded-lg flex items-center justify-center text-zinc-500">
      Carregando mapa...
    </div>
  ),
});

export default function MapasPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <Link
        href="/"
        className="text-zinc-400 hover:text-white text-sm mb-4 inline-block"
      >
        ← Voltar pro Lab
      </Link>

      <h1 className="text-3xl font-bold mb-2">🗺️ Mapas em Sistemas</h1>
      <p className="text-zinc-400 mb-6">
        Clique no mapa pra adicionar marcadores. Eles ficam salvos num{" "}
        <code className="bg-zinc-800 px-1 rounded">Map()</code> do JavaScript.
      </p>

      <MapaInterativo />
    </div>
  );
}
