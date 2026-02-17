
import React, { useState } from 'react';
import { simulateTourFinance } from '../services/geminiService';
import { MOCK_ARTISTS } from '../constants';
import { Plane, Truck, Hotel, Music, Loader2, Calculator, ChevronRight, User, ShieldCheck } from 'lucide-react';

const TourSimulator: React.FC = () => {
  const [selectedArtistId, setSelectedArtistId] = useState(MOCK_ARTISTS[0].id);
  const [cities, setCities] = useState('Monterrey, Guadalajara, Querétaro');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<string | null>(null);

  const selectedArtist = MOCK_ARTISTS.find(a => a.id === selectedArtistId) || MOCK_ARTISTS[0];

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await simulateTourFinance(selectedArtist.name, cities.split(','), selectedArtist.technicalRiderLevel);
      setReport(res || "Error en simulación.");
    } catch (e) {
      setReport("Error al conectar con el motor financiero.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="mb-4">
        <h2 className="text-3xl font-black text-slate-100 flex items-center gap-3 tracking-tighter uppercase text-sm tracking-[0.2em] text-slate-400">
           Simulador Operativo
        </h2>
        <p className="text-3xl font-black text-slate-100 mt-2">Balance Financiero AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-6">
          <div className="glass p-6 rounded-3xl border-white/5">
            <h3 className="font-black text-[10px] text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <User size={16} className="text-blue-500" /> Selección de Proyecto
            </h3>
            <div className="space-y-2">
              {MOCK_ARTISTS.map(a => (
                <button
                  key={a.id}
                  onClick={() => setSelectedArtistId(a.id)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between ${
                    selectedArtistId === a.id ? 'bg-blue-600/10 border-blue-500/30 ring-1 ring-blue-500/20' : 'border-white/5 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center font-black text-slate-300 border border-white/5">
                      {a.name[0]}
                    </div>
                    <div>
                        <span className="text-sm font-bold text-slate-100 block leading-tight">{a.name}</span>
                        <span className="text-[10px] text-slate-500 uppercase tracking-widest">{a.genre}</span>
                    </div>
                  </div>
                  {selectedArtistId === a.id && <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.6)]" />}
                </button>
              ))}
            </div>

            <div className="mt-6 space-y-4 pt-6 border-t border-white/5">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Ruta Sugerida (Comas)</label>
                <input 
                  type="text" 
                  value={cities}
                  onChange={(e) => setCities(e.target.value)}
                  className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-sm focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                  placeholder="Ej: MTY, GDL, QRO"
                />
              </div>
              
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-1">Contexto Técnico</p>
                <p className="text-xs font-bold text-slate-300">{selectedArtist.technicalRiderLevel}</p>
              </div>

              <button 
                onClick={handleSimulate}
                disabled={loading}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-blue-700 disabled:opacity-50 shadow-xl shadow-blue-600/20 transition-all active:scale-95"
              >
                {loading ? <Loader2 size={18} className="animate-spin" /> : <Calculator size={18} />}
                Ejecutar Simulación AI
              </button>
            </div>
          </div>

          <div className="bg-slate-900/60 p-6 rounded-3xl border border-white/5">
            <h4 className="font-black text-[10px] text-slate-500 uppercase tracking-widest mb-6">Parámetros Operativos</h4>
            <div className="space-y-6">
               <div className="flex items-start gap-4">
                 <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Truck size={16} />
                 </div>
                 <div>
                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Transporte</p>
                   <p className="text-[11px] text-slate-500 leading-tight">Van 15pax, Diesel, Casetas federales.</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Hotel size={16} />
                 </div>
                 <div>
                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Alojamiento</p>
                   <p className="text-[11px] text-slate-500 leading-tight">Media 3* (Staff), Single 4* (Artista).</p>
                 </div>
               </div>
               <div className="flex items-start gap-4">
                 <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                    <Music size={16} />
                 </div>
                 <div>
                   <p className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Producción</p>
                   <p className="text-[11px] text-slate-500 leading-tight">Renta PA local, Backline según rider master.</p>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          {report ? (
            <div className="glass p-8 rounded-3xl border-white/5 min-h-[600px] flex flex-col">
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/5">
                <div className="flex items-center gap-2 text-blue-400 font-black uppercase text-[10px] tracking-widest">
                  <ChevronRight size={16} /> Reporte FinanceAgent
                </div>
                <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Gobernanza: {selectedArtist.name}</div>
              </div>
              <div className="flex-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-300 font-mono bg-white/5 p-6 rounded-2xl border border-white/5 overflow-y-auto">
                {report}
              </div>
              <div className="mt-8 p-5 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex items-center gap-4">
                <div className="p-3 bg-blue-600 text-white rounded-xl shadow-lg shadow-blue-600/20">
                  <ShieldCheck size={20} />
                </div>
                <p className="text-xs text-blue-200 leading-relaxed font-medium">
                  <strong>Recomendación Estratégica:</strong> Analiza el ROI contra el valor de mercado proyectado. El motor sugiere viabilidad alta si el fee promedio supera los gastos en un 35%.
                </p>
              </div>
            </div>
          ) : (
            <div className="glass border-2 border-dashed border-white/5 rounded-3xl h-full min-h-[600px] flex flex-col items-center justify-center text-slate-600 text-center p-12">
              <Plane size={64} className="mb-6 opacity-10 text-blue-500" />
              <p className="font-bold text-lg text-slate-400">Motor de Cálculo Inactivo</p>
              <p className="text-sm mt-2 opacity-60 max-w-xs leading-relaxed">Selecciona un proyecto y define la ruta para generar el balance financiero estratégico.</p>
              <p className="text-[10px] mt-8 font-black uppercase tracking-[0.3em] opacity-40">Agencia Ejecuta • Manager Decide</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TourSimulator;
