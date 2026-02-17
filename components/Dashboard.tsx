
import React from 'react';
import { UIMode, Artist, AgencyProfile } from '../types';
import FinancialChart from './FinancialChart';
import { 
  Users, 
  TrendingUp, 
  Target, 
  Zap, 
  AlertTriangle, 
  ShieldCheck, 
  ArrowUpRight, 
  Clock,
  Sparkles,
  BarChart3,
  Layers,
  ChevronRight,
  Calendar
} from 'lucide-react';

interface DashboardProps {
  uiMode: UIMode;
  artists: Artist[];
  agency: AgencyProfile;
  onNavigate: (tab: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ uiMode, artists, agency, onNavigate }) => {
  const activeArtistsCount = artists.filter(a => a.status === 'active').length;
  
  const renderFriendly = () => (
    <div className="space-y-6 md:space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="glass p-8 md:p-10 rounded-[40px] flex flex-col items-center text-center group hover:bg-white/5 transition-all border-white/5">
          <div className="w-16 h-16 bg-blue-600 rounded-[24px] flex items-center justify-center mb-6 shadow-2xl shadow-blue-600/20 group-hover:scale-110 transition-transform">
            <Users size={28} className="text-white" />
          </div>
          <h3 className="text-xl font-black mb-2 text-slate-100 tracking-tight">Mi Roster</h3>
          <p className="text-sm text-slate-500 mb-8 font-medium">Gestiona tus {artists.length} proyectos activos con precisión.</p>
          <button onClick={() => onNavigate('artists')} className="text-blue-400 font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:text-blue-300">Explorar <ChevronRight size={14}/></button>
        </div>
        <div className="glass p-8 md:p-10 rounded-[40px] flex flex-col items-center text-center group hover:bg-white/5 transition-all border-white/5">
          <div className="w-16 h-16 bg-purple-600 rounded-[24px] flex items-center justify-center mb-6 shadow-2xl shadow-purple-600/20 group-hover:scale-110 transition-transform">
            <Sparkles size={28} className="text-white" />
          </div>
          <h3 className="text-xl font-black mb-2 text-slate-100 tracking-tight">IA Orchestrator</h3>
          <p className="text-sm text-slate-500 mb-8 font-medium">Consultoría estratégica basada en datos reales.</p>
          <button onClick={() => onNavigate('dashboard')} className="text-purple-400 font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:text-purple-300">Consultar <ChevronRight size={14}/></button>
        </div>
        <div className="glass p-8 md:p-10 rounded-[40px] flex flex-col items-center text-center group hover:bg-white/5 transition-all border-white/5">
          <div className="w-16 h-16 bg-green-600 rounded-[24px] flex items-center justify-center mb-6 shadow-2xl shadow-green-600/20 group-hover:scale-110 transition-transform">
            <TrendingUp size={28} className="text-white" />
          </div>
          <h3 className="text-xl font-black mb-2 text-slate-100 tracking-tight">Ingresos</h3>
          <p className="text-sm text-slate-500 mb-8 font-medium">Análisis de ROI y proyecciones financieras.</p>
          <button onClick={() => onNavigate('finances')} className="text-green-400 font-black text-[10px] uppercase tracking-[0.2em] flex items-center gap-2 hover:text-green-300">Detalles <ChevronRight size={14}/></button>
        </div>
      </div>
    </div>
  );

  const renderProfessional = () => (
    <div className="space-y-8 md:space-y-12 animate-in fade-in duration-500">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Roster', val: activeArtistsCount, icon: <Users size={16}/>, color: 'text-blue-400' },
          { label: 'Ingreso Est.', val: '$145k', icon: <TrendingUp size={16}/>, color: 'text-green-400' },
          { label: 'Riesgos IP', val: '02', icon: <AlertTriangle size={16}/>, color: 'text-red-400' },
          { label: 'Eventos Q2', val: '14', icon: <Calendar size={16}/>, color: 'text-amber-400' },
        ].map((kpi, i) => (
          <div key={i} className="glass p-6 md:p-8 rounded-[32px] border-white/5 hover:bg-white/5 transition-all">
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">{kpi.label}</span>
              <div className={`${kpi.color} opacity-70`}>{kpi.icon}</div>
            </div>
            <div className="text-3xl md:text-4xl font-black text-slate-100 tracking-tighter">{kpi.val}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
        <div className="lg:col-span-2 glass p-10 rounded-[48px] border-white/5 shadow-2xl">
          <div className="flex justify-between items-center mb-10">
            <div>
              <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-500 mb-1">Rendimiento</h3>
              <p className="text-xl font-black text-slate-100 tracking-tight">Flujo de Caja Semestral</p>
            </div>
            <ArrowUpRight className="text-blue-500" size={20} />
          </div>
          <div className="w-full h-72">
            <FinancialChart />
          </div>
        </div>
        <div className="glass p-10 rounded-[48px] border-white/5 space-y-10">
          <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-slate-500">Alertas de Gobernanza</h3>
          <div className="space-y-6">
            <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-[28px] flex gap-4">
              <AlertTriangle className="text-red-500 shrink-0" size={20}/>
              <div>
                <p className="text-[10px] font-black uppercase text-red-500 mb-2 tracking-widest">Legal / IP</p>
                <p className="text-sm text-slate-100 leading-relaxed font-bold">Contrato Los Ecos expira en 45 días.</p>
                <p className="text-xs text-slate-500 mt-1">Requiere revisión inmediata.</p>
              </div>
            </div>
            <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-[28px] flex gap-4">
              <Zap className="text-amber-500 shrink-0" size={20}/>
              <div>
                <p className="text-[10px] font-black uppercase text-amber-500 mb-2 tracking-widest">Expansión</p>
                <p className="text-sm text-slate-100 leading-relaxed font-bold">Pico de demanda en MTY.</p>
                <p className="text-xs text-slate-500 mt-1">Activar campaña de boletos.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto space-y-10 md:space-y-14">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div>
          <h2 className="text-3xl md:text-5xl font-black tracking-tighter flex items-center gap-4 text-slate-100 leading-none">
             <BarChart3 className="text-blue-500" size={40} /> Panel Ejecutivo
          </h2>
          <p className="text-slate-500 mt-3 uppercase text-[10px] font-black tracking-[0.4em] ml-1">{agency.legalName}</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-white/5 px-6 py-3 rounded-2xl border border-white/10 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)] animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Live Orchestrator Active</span>
           </div>
        </div>
      </header>

      {uiMode === UIMode.FRIENDLY && renderFriendly()}
      {uiMode === UIMode.PROFESSIONAL && renderProfessional()}
    </div>
  );
};

export default Dashboard;
