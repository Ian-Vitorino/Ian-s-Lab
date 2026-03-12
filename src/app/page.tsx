import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <h1 className="text-4xl font-bold mb-2">🧪 Lab do Ian</h1>
      <p className="text-zinc-400 mb-8">
        Meu laboratório pessoal pra aprender na prática.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <Link
          href="/mapas"
          className="border border-zinc-800 rounded-lg p-6 hover:border-green-500 hover:bg-zinc-900 transition-all"
        >
          <h2 className="text-xl font-semibold mb-2">🗺️ Mapas</h2>
          <p className="text-zinc-400 text-sm">
            Mapas geográficos com Leaflet + Map() do JavaScript
          </p>
          <span className="inline-block mt-3 text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">
            Estudando
          </span>
        </Link>

        <Link
          href="/ia"
          className="border border-zinc-800 rounded-lg p-6 hover:border-blue-500 hover:bg-zinc-900 transition-all"
        >
          <h2 className="text-xl font-semibold mb-2">🤖 IA Integrada</h2>
          <p className="text-zinc-400 text-sm">
            Chat com IA — entender como conectar com APIs de IA
          </p>
          <span className="inline-block mt-3 text-xs bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded">
            Estudando
          </span>
        </Link>
      </div>
    </div>
  );
}
