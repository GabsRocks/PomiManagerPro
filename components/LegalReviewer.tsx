
import React, { useState } from 'react';
import { detectLegalRedFlags } from '../services/geminiService';
import { ShieldAlert, FileSearch, Loader2, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';

const LegalReviewer: React.FC = () => {
  const [contractText, setContractText] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<string | null>(null);

  const handleReview = async () => {
    if (!contractText.trim()) return;
    setLoading(true);
    try {
      const res = await detectLegalRedFlags(contractText);
      setAnalysis(res || "No se detectaron riesgos específicos.");
    } catch (e) {
      setAnalysis("Error en el motor legal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="mb-4">
        <h2 className="text-2xl font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Seguridad Contractual</h2>
        <p className="text-3xl font-black text-slate-100">Escáner Legal de Riesgos</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="glass p-8 rounded-3xl border-white/5">
            <h3 className="font-black text-[10px] text-slate-400 uppercase tracking-widest mb-6 flex items-center gap-2">
              <FileSearch size={18} className="text-blue-500" /> Documento a Revisar
            </h3>
            <textarea 
              className="w-full h-80 p-5 bg-white/5 border border-white/10 rounded-2xl text-sm outline-none focus:border-blue-500 transition-all resize-none text-slate-300 placeholder:text-slate-600 leading-relaxed font-mono"
              placeholder="Pega aquí el extracto del contrato, acuerdo de booking o management..."
              value={contractText}
              onChange={(e) => setContractText(e.target.value)}
            />
            <button 
              onClick={handleReview}
              disabled={loading || !contractText}
              className="w-full mt-6 bg-slate-900 text-white py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black disabled:opacity-50 transition-all active:scale-[0.98] shadow-xl shadow-black/20 border border-white/5"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : <ShieldAlert size={18} />}
              Analizar Red Flags AI
            </button>
          </div>

          <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl flex gap-4">
            <AlertCircle size={24} className="text-amber-500 shrink-0" />
            <p className="text-xs text-amber-200/80 leading-relaxed font-medium">
              <strong>Advertencia de Gobernanza:</strong> Este análisis es generado por AI y no sustituye el consejo legal profesional. Úsalo como filtro inicial para detectar cláusulas abusivas.
            </p>
          </div>
        </div>

        <div>
          {analysis ? (
            <div className="glass p-8 rounded-3xl border-white/5 h-full overflow-y-auto max-h-[700px] flex flex-col">
               <div className="flex items-center gap-2 text-red-400 font-black mb-8 uppercase text-[10px] tracking-widest pb-4 border-b border-white/5">
                <ShieldAlert size={16} /> Reporte de Riesgo: LegalAgent
              </div>
              <div className="flex-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-300 font-mono bg-white/5 p-6 rounded-2xl border border-white/5">
                {analysis}
              </div>
              <div className="mt-8 flex gap-3">
                 <button className="flex-1 bg-white/10 hover:bg-white/15 text-slate-300 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">Exportar Auditoría</button>
                 <button className="px-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20">Solicitar Revisión Humana</button>
              </div>
            </div>
          ) : (
            <div className="glass border-2 border-dashed border-white/5 rounded-3xl h-full flex flex-col items-center justify-center text-slate-600 min-h-[500px] p-12 text-center">
              <CheckCircle2 size={64} className="mb-6 opacity-5 text-green-400" />
              <p className="font-bold text-lg text-slate-400">Protección Legal Inactiva</p>
              <p className="text-sm mt-2 opacity-60 max-w-xs leading-relaxed">Sube un contrato para buscar cláusulas abusivas en management, booking o distribución.</p>
              <div className="mt-10 flex gap-4 opacity-40">
                  <ShieldCheck size={20} />
                  <Scale size={20} />
                  <FileSearch size={20} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Scale = ({ size, className }: { size?: number, className?: string }) => (
  <svg width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>
  </svg>
);

export default LegalReviewer;
