
import React, { useState } from 'react';
import { Artist, CareerPhase, RiskLevel } from '../types';
import { 
  UserCircle, 
  ChevronDown, 
  ChevronUp, 
  Music2, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Zap, 
  Plus, 
  Users,
  Target,
  BarChart3,
  ExternalLink,
  Trash2
} from 'lucide-react';

interface ArtistRosterProps {
  artists: Artist[];
  onDelete: (id: string) => void;
  onAdd: () => void;
}

const ArtistRoster: React.FC<ArtistRosterProps> = ({ artists, onDelete, onAdd }) => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-500';
      case 'paused': return 'bg-slate-500';
      case 'negotiation': return 'bg-amber-500';
      default: return 'bg-slate-300';
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h2 className="text-2xl font-black tracking-tighter uppercase text-xs tracking-[0.2em] text-slate-400">Roster Activo</h2>
          <p className="text-3xl font-black">Gobernanza Artística</p>
        </div>
        <button 
          onClick={onAdd}
          className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-600/20 hover:scale-105 transition-all flex items-center gap-2"
        >
          <Plus size={16}/> Incorporar Proyecto
        </button>
      </header>

      <div className="space-y-4">
        {artists.map(artist => (
          <div key={artist.id} className="glass rounded-3xl overflow-hidden transition-all hover:bg-white/5">
            <button 
              onClick={() => setExpandedId(expandedId === artist.id ? null : artist.id)}
              className="w-full flex items-center justify-between p-6"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:border-blue-500/50 transition-colors">
                  <UserCircle size={24} className="text-slate-400" />
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-lg">{artist.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">{artist.genre}</span>
                    <div className={`w-1.5 h-1.5 rounded-full ${getStatusColor(artist.status)}`} />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8">
                 <div className="hidden md:flex gap-6">
                    <div className="flex flex-col items-end">
                       <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Fase</span>
                       <span className="text-xs font-bold">{artist.phase}</span>
                    </div>
                    <div className="flex flex-col items-end">
                       <span className="text-[9px] font-black uppercase tracking-widest text-slate-500">Riesgo</span>
                       <span className={`text-xs font-bold ${artist.contractRisk === RiskLevel.HIGH ? 'text-red-400' : 'text-green-400'}`}>{artist.contractRisk}</span>
                    </div>
                 </div>
                 {expandedId === artist.id ? <ChevronUp size={20} className="text-slate-500" /> : <ChevronDown size={20} className="text-slate-500" />}
              </div>
            </button>

            {expandedId === artist.id && (
              <div className="p-8 bg-black/20 border-t border-white/5 animate-in slide-in-from-top duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                   <div className="lg:col-span-2 space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                         <div>
                            <div className="flex items-center gap-2 mb-4 text-blue-400">
                               <Zap size={16} />
                               <span className="text-[10px] font-black uppercase tracking-widest">Estrategia Master</span>
                            </div>
                            <p className="text-sm text-slate-400 italic leading-relaxed">"{artist.strategicGoal}"</p>
                         </div>
                         <div>
                            <div className="flex items-center gap-2 mb-4 text-purple-400">
                               <Users size={16} />
                               <span className="text-[10px] font-black uppercase tracking-widest">Integrantes</span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                               {artist.members?.map(m => (
                                 <span key={m} className="px-3 py-1 bg-white/5 rounded-full text-[10px] font-bold border border-white/10">{m}</span>
                               ))}
                            </div>
                         </div>
                      </div>

                      <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                         <h4 className="font-black text-[10px] text-slate-500 uppercase tracking-widest mb-6">Métricas de Impacto</h4>
                         <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            <div>
                               <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Listeners</p>
                               <p className="text-xl font-black text-white">{artist.socialStats?.spotifyListeners.toLocaleString()}</p>
                            </div>
                            <div>
                               <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Followers (IG)</p>
                               <p className="text-xl font-black text-white">{artist.socialStats?.instagramFollowers.toLocaleString()}</p>
                            </div>
                            <div>
                               <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Engagement</p>
                               <p className="text-xl font-black text-white">{artist.socialStats?.engagementRate}%</p>
                            </div>
                            <div>
                               <p className="text-[9px] text-slate-500 uppercase font-black mb-1">Visibilidad</p>
                               <p className="text-xl font-black text-blue-500">{artist.visibility}%</p>
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="space-y-6">
                      <div className="glass p-6 rounded-3xl border border-white/5">
                         <h4 className="font-black text-[10px] text-slate-500 uppercase tracking-widest mb-4">Activos Documentales</h4>
                         <div className="space-y-2">
                            {artist.documents && artist.documents.length > 0 ? artist.documents.map(doc => (
                              <div key={doc.id} className="flex items-center justify-between p-2 hover:bg-white/5 rounded-xl group transition-colors">
                                 <div className="flex items-center gap-2">
                                    <FileText size={14} className="text-slate-500" />
                                    <span className="text-xs font-medium truncate max-w-[120px]">{doc.name}</span>
                                 </div>
                                 <CheckCircle2 size={12} className="text-green-500" />
                              </div>
                            )) : (
                              <p className="text-[10px] text-slate-500 italic">Sin documentos vinculados.</p>
                            )}
                         </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <button className="flex-1 bg-blue-600/10 text-blue-400 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-blue-500/20 hover:bg-blue-600/20 transition-all">Ver Contratos</button>
                        <button 
                          onClick={() => onDelete(artist.id)}
                          className="w-12 h-12 flex items-center justify-center bg-red-500/10 text-red-400 border border-red-500/20 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                   </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const CheckCircle2 = ({ size, className }: { size?: number, className?: string }) => (
  <svg width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="m9 12 2 2 4-4"/>
  </svg>
);

export default ArtistRoster;
