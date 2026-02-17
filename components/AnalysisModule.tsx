
import React from 'react';
import { 
  BarChart3, 
  ShieldAlert, 
  Activity, 
  CheckCircle2, 
  AlertCircle, 
  Users, 
  TrendingUp, 
  Scale, 
  Network, 
  Layers,
  Zap
} from 'lucide-react';

const AnalysisModule: React.FC = () => {
  const diagnostics = [
    { title: 'Estructura Agencia', status: 'healthy', value: 'Sana', icon: <Layers size={20} /> },
    { title: 'Rol del Manager', status: 'warning', value: 'Ajustes', icon: <Activity size={20} /> },
    { title: 'Procesos Operativos', status: 'healthy', value: 'Sana', icon: <Zap size={20} /> },
    { title: 'Estado Legal', status: 'critical', value: 'Riesgo', icon: <Scale size={20} /> },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-500';
      case 'warning': return 'bg-amber-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-slate-400';
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start gap-6">
        <div>
          <h2 className="text-2xl font-black text-slate-100 flex items-center gap-3">
            <BarChart3 className="text-blue-600" /> <span className="text-slate-100">Diagnóstico & Strategic Control</span>
          </h2>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-black tracking-[0.2em]">Auditoría de Gobernanza Artística</p>
        </div>
        <div className="flex gap-2">
          <div className="px-5 py-2 bg-white/5 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/10">
            Escaneo Global: Hoy, 09:45 AM
          </div>
        </div>
      </header>

      {/* 7. Matriz de Diagnóstico Final */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {diagnostics.map((d, i) => (
          <div key={i} className="glass p-6 rounded-[32px] border-white/5 flex items-center gap-5 hover:bg-white/5 transition-all">
            <div className={`p-4 rounded-2xl text-white ${getStatusColor(d.status)} shadow-2xl shadow-${d.status === 'healthy' ? 'green' : d.status === 'warning' ? 'amber' : 'red'}-500/20`}>
              {d.icon}
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{d.title}</p>
              <p className="text-xl font-black text-slate-100 tracking-tight">{d.value}</p>
            </div>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          
          <div className="glass p-10 rounded-[40px] border-white/5">
            <h3 className="font-black text-slate-100 mb-10 flex items-center gap-3 uppercase text-[10px] tracking-[0.3em] border-b border-white/5 pb-6">
              <Layers size={18} className="text-blue-500" /> 1. Análisis Estructural Agencia
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-1 bg-green-500/20 rounded-full mt-1">
                    <CheckCircle2 size={16} className="text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-100">Capacidad Operativa Real</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">3 Proyectos Activos / Capacidad 10. Tiempo medio de respuesta: 4h.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="p-1 bg-green-500/20 rounded-full mt-1">
                    <CheckCircle2 size={16} className="text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-100">Claridad de Servicios</p>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">Modelo 360° validado: Booking, PR e Infraestructura Técnica.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white/5 p-6 rounded-3xl border border-white/5">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Market Coherence</p>
                <div className="flex gap-3 flex-wrap">
                  {['Pop', 'Regional', 'Rock'].map(t => (
                    <span key={t} className="px-3 py-1 bg-slate-900 border border-white/5 rounded-lg text-[10px] font-black text-slate-400 uppercase tracking-widest">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-6 text-[10px] text-green-400 font-black uppercase tracking-widest italic opacity-60 flex items-center gap-2">
                   <CheckCircle2 size={12} /> 0 Conflictos de Agenda
                </p>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/80 p-10 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden">
            <h3 className="font-black text-blue-400 mb-10 flex items-center gap-3 uppercase text-[10px] tracking-[0.3em] border-b border-white/5 pb-6">
              <TrendingUp size={18} /> 2. Auditoría Rol del Manager (Executive)
            </h3>
            <div className="space-y-10 relative z-10">
              <div className="flex justify-between items-center">
                <div className="space-y-1">
                  <p className="text-lg font-bold text-slate-100">Control Estratégico</p>
                  <p className="text-xs text-slate-500">Capacidad de decisión y planificación proyectada a 24 meses.</p>
                </div>
                <span className="px-5 py-2 bg-amber-500/10 text-amber-500 rounded-full text-[10px] font-black border border-amber-500/20 uppercase tracking-widest">
                  Ajustes Sugeridos
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                   <p className="text-[10px] text-blue-400 font-black uppercase mb-4 tracking-widest">Consonancia Artística</p>
                   <p className="text-xs text-slate-400 leading-relaxed italic">"Identidad protegida en Luna Veloz. Riesgo detectado en Los Ecos por dilución narrativa."</p>
                </div>
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                   <p className="text-[10px] text-blue-400 font-black uppercase mb-4 tracking-widest">Risk Management</p>
                   <p className="text-xs text-slate-400 leading-relaxed italic">"Protocolos de decisión activos. Documentación estratégica registrada al 80%."</p>
                </div>
              </div>
            </div>
            <TrendingUp size={200} className="absolute -bottom-20 -right-20 opacity-5 text-blue-500 pointer-events-none" />
          </div>
        </div>

        <div className="space-y-10">
          
          <div className="glass p-8 rounded-[40px] border-white/5">
            <h3 className="font-black text-slate-100 mb-8 flex items-center gap-3 uppercase text-[10px] tracking-[0.3em] border-b border-white/5 pb-5">
              <Scale size={18} className="text-blue-500" /> 3. Legal Health Scan
            </h3>
            <div className="space-y-6">
              <div className="p-5 bg-red-500/10 border border-red-500/20 rounded-2xl">
                <p className="text-[10px] font-black text-red-500 uppercase mb-2 flex items-center gap-2">
                  <AlertCircle size={14} /> Red Flag Critical
                </p>
                <p className="text-xs text-red-100/80 leading-relaxed">Contrato "Neon Samurai": Exclusividad territorial sin justificación operativa.</p>
                <button className="mt-4 text-[10px] font-black text-red-400 uppercase tracking-widest underline hover:text-red-300">Escalar a Legal Hub</button>
              </div>
              <div className="p-5 bg-white/5 border border-white/5 rounded-2xl">
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Legal Referral</p>
                <div className="flex justify-between items-center">
                   <span className="text-xs font-bold text-slate-300">Protocolo PM-LGL-01</span>
                   <span className="text-[10px] font-black text-slate-600 uppercase">Verificado</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-[40px] border-white/5">
            <h3 className="font-black text-slate-100 mb-8 flex items-center gap-3 uppercase text-[10px] tracking-[0.3em] border-b border-white/5 pb-5">
              <Zap size={18} className="text-blue-500" /> 4. Marketing Core Audit
            </h3>
            <div className="space-y-5">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-tight">Identity Coherence</span>
                <span className="text-[10px] font-black text-green-500 uppercase tracking-widest">Sólido</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-tight">Exposure Rhythm</span>
                <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Optimizado</span>
              </div>
              <div className="pt-4 mt-4 border-t border-white/5">
                <p className="text-[10px] font-black text-slate-600 uppercase mb-3 tracking-widest">Amazon Merch (IP Control)</p>
                <p className="text-[11px] text-slate-500 italic leading-relaxed">"Canal operativo validado. No compromete la exclusividad de marca."</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-[40px] border-white/5">
            <h3 className="font-black text-slate-100 mb-8 flex items-center gap-3 uppercase text-[10px] tracking-[0.3em] border-b border-white/5 pb-5">
              <Network size={18} className="text-blue-500" /> 5. Relational Power
            </h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600/10 text-blue-400 rounded-xl flex items-center justify-center font-black text-lg border border-blue-500/20 shadow-xl shadow-blue-500/5">
                  85
                </div>
                <div>
                   <p className="text-xs font-black text-slate-100 uppercase tracking-tight">Network Score</p>
                   <p className="text-[10px] text-slate-500 uppercase tracking-widest mt-0.5">Relaciones Clase A Activas</p>
                </div>
              </div>
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-start gap-3">
                <AlertCircle size={16} className="text-amber-500 mt-0.5 shrink-0" />
                <p className="text-[10px] text-amber-200/80 leading-relaxed font-medium uppercase tracking-tighter">Precaución: Historial de pagos lento en Promotor Q1-LATAM.</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      <footer className="bg-slate-900 p-12 rounded-[48px] shadow-2xl relative overflow-hidden border border-white/5">
        <div className="relative z-10 flex flex-col md:flex-row justify-between gap-12 items-center">
          <div className="max-w-md text-center md:text-left">
            <h4 className="text-2xl font-black text-slate-100 mb-3 tracking-tight">Reporte de Gobernanza Artística</h4>
            <p className="text-xs text-slate-500 mb-8 italic leading-relaxed uppercase tracking-widest">Compendio estratégico para la toma de decisiones inmediata del Manager.</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
               <button className="px-10 py-4 bg-blue-600 text-white rounded-[20px] text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                 Exportar Protocolo PDF
               </button>
               <button className="px-10 py-4 bg-white/5 text-slate-400 rounded-[20px] text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all border border-white/10 active:scale-95">
                 Sincronizar Manager
               </button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6 flex-1 w-full md:w-auto">
             <div className="bg-black/20 p-6 rounded-[32px] border border-white/5 text-center">
               <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">Riesgos Críticos</p>
               <p className="text-4xl font-black text-red-500">01</p>
             </div>
             <div className="bg-black/20 p-6 rounded-[32px] border border-white/5 text-center">
               <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-2">Siguiente Hito</p>
               <p className="text-xs font-black text-slate-300 uppercase leading-tight mt-2">Auditoría Legal<br/>Fase Emergente</p>
             </div>
          </div>
        </div>
        <Activity size={400} className="absolute -bottom-32 -right-32 text-blue-600 opacity-[0.03] pointer-events-none" />
      </footer>
    </div>
  );
};

export default AnalysisModule;
