
import React from 'react';
import { Artist, RiskLevel } from '../types';
import { TrendingUp, TrendingDown, Clock, Trash2 } from 'lucide-react';

interface ArtistCardProps {
  artist: Artist;
  onDelete?: (id: string) => void;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist, onDelete }) => {
  const getPhaseLabel = (phase: number) => {
    switch(phase) {
      case 1: return 'Emergente';
      case 2: return 'Crecimiento';
      case 3: return 'Establecido';
      case 4: return 'Leyenda';
      default: return 'Desconocido';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:border-blue-300 transition-colors relative group">
      {onDelete && (
        <button 
          onClick={() => onDelete(artist.id)}
          className="absolute top-4 right-4 p-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
          title="Eliminar Artista"
        >
          <Trash2 size={16} />
        </button>
      )}
      
      <div className="flex justify-between items-start mb-4 pr-8">
        <div>
          <h3 className="font-bold text-lg">{artist.name}</h3>
          <p className="text-sm text-gray-500">{artist.genre} • {getPhaseLabel(artist.phase)}</p>
        </div>
        <div className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${
          artist.priority === 'high' ? 'bg-red-100 text-red-600' : 'bg-gray-100 text-gray-600'
        }`}>
          {artist.priority} PRIORITY
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">Salud Financiera</p>
          <div className="flex items-center gap-1">
            {artist.financialHealth === 'positive' ? (
              <TrendingUp size={16} className="text-green-500" />
            ) : (
              <TrendingDown size={16} className="text-orange-500" />
            )}
            <span className="text-sm font-semibold capitalize">{artist.financialHealth}</span>
          </div>
        </div>
        <div className="p-3 bg-gray-50 rounded-lg">
          <p className="text-[10px] uppercase text-gray-400 font-bold mb-1">Vigencia Contrato</p>
          <div className="flex items-center gap-1 text-slate-700">
            <Clock size={16} className="text-blue-500" />
            <span className="text-sm font-semibold">{artist.contractDurationMonths} Meses</span>
          </div>
        </div>
      </div>

      <div className="mb-2 flex items-center gap-2">
        <p className="text-[10px] uppercase text-gray-400 font-bold">Riesgo Contractual</p>
        <div className={`w-2 h-2 rounded-full ${
          artist.contractRisk === RiskLevel.LOW ? 'bg-green-500' :
          artist.contractRisk === RiskLevel.MEDIUM ? 'bg-amber-500' : 'bg-red-500'
        }`} />
        <span className="text-[10px] font-bold text-slate-600 uppercase">{artist.contractRisk}</span>
      </div>

      <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
        <div 
          className="bg-blue-600 h-full rounded-full transition-all duration-500" 
          style={{ width: `${artist.visibility}%` }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-gray-400 font-bold">VISIBILIDAD</span>
        <span className="text-[10px] text-gray-600 font-bold">{artist.visibility}%</span>
      </div>
    </div>
  );
};

export default ArtistCard;
