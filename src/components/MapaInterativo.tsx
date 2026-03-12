"use client";

import { useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Corrige o ícone padrão do Leaflet no Next.js
const icone = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Tipo para cada marcador
interface Marcador {
  lat: number;
  lng: number;
  nome: string;
}

// Componente que escuta cliques no mapa
function ClickNoMapa({ aoClicar }: { aoClicar: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      aoClicar(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function MapaInterativo() {
  // ========================================
  // AQUI ESTÁ O Map() DO JAVASCRIPT!
  // É tipo um armário de gavetas:
  //   chave (id) → valor (dados do marcador)
  // ========================================
  const marcadoresMap = useRef<Map<number, Marcador>>(new Map());
  const [marcadores, setMarcadores] = useState<Marcador[]>([]);
  const [contadorId, setContadorId] = useState(1);

  function adicionarMarcador(lat: number, lng: number) {
    const novoMarcador: Marcador = {
      lat,
      lng,
      nome: `Ponto ${contadorId}`,
    };

    // Salvando no Map() — como colocar algo numa gaveta etiquetada
    marcadoresMap.current.set(contadorId, novoMarcador);

    // Atualiza o estado do React pra renderizar na tela
    setMarcadores(Array.from(marcadoresMap.current.values()));
    setContadorId(contadorId + 1);
  }

  function removerMarcador(id: number) {
    // Removendo do Map() — como tirar uma gaveta do armário
    marcadoresMap.current.delete(id);

    setMarcadores(Array.from(marcadoresMap.current.values()));
  }

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      {/* MAPA */}
      <div className="flex-1 rounded-lg overflow-hidden border border-zinc-800">
        <MapContainer
          center={[-23.4869, -46.3487]} // Itaquaquecetuba 😎
          zoom={13}
          className="h-[500px] w-full"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ClickNoMapa aoClicar={adicionarMarcador} />

          {marcadores.map((m, i) => (
            <Marker key={i} position={[m.lat, m.lng]} icon={icone}>
              <Popup>
                <strong>{m.nome}</strong>
                <br />
                Lat: {m.lat.toFixed(4)}
                <br />
                Lng: {m.lng.toFixed(4)}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* PAINEL — mostra o conteúdo do Map() */}
      <div className="lg:w-80 bg-zinc-900 rounded-lg border border-zinc-800 p-4">
        <h2 className="text-lg font-semibold mb-1">📍 Marcadores</h2>
        <p className="text-zinc-500 text-xs mb-3">
          Salvos no <code className="bg-zinc-800 px-1 rounded">Map()</code> —
          Total: {marcadoresMap.current.size}
        </p>

        {marcadores.length === 0 ? (
          <p className="text-zinc-600 text-sm">
            Clique no mapa pra adicionar pontos
          </p>
        ) : (
          <ul className="space-y-2 max-h-[400px] overflow-y-auto">
            {Array.from(marcadoresMap.current.entries()).map(([id, m]) => (
              <li
                key={id}
                className="bg-zinc-800 rounded p-2 text-sm flex justify-between items-start"
              >
                <div>
                  <span className="font-medium">{m.nome}</span>
                  <br />
                  <span className="text-zinc-400 text-xs">
                    {m.lat.toFixed(4)}, {m.lng.toFixed(4)}
                  </span>
                </div>
                <button
                  onClick={() => removerMarcador(id)}
                  className="text-red-400 hover:text-red-300 text-xs ml-2"
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>
        )}

        {/* MOSTRANDO COMO O Map() FUNCIONA POR BAIXO */}
        {marcadores.length > 0 && (
          <div className="mt-4 border-t border-zinc-700 pt-3">
            <p className="text-zinc-500 text-xs mb-2">
              Como o Map() tá por dentro:
            </p>
            <pre className="bg-zinc-800 rounded p-2 text-xs text-green-400 overflow-x-auto">
              {Array.from(marcadoresMap.current.entries())
                .map(([id, m]) => `${id} → "${m.nome}"`)
                .join("\n")}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
