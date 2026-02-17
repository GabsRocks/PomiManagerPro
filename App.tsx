
import React, { useState } from 'react';
import { INITIAL_AGENCY, MOCK_ARTISTS } from './constants';
import Sidebar from './components/Sidebar';
import ArtistRoster from './components/ArtistRoster';
import Dashboard from './components/Dashboard';
import TourSimulator from './components/TourSimulator';
import LegalReviewer from './components/LegalReviewer';
import DatabaseMaster from './components/DatabaseMaster';
import MarketingModule from './components/MarketingModule';
import AnalysisModule from './components/AnalysisModule';
import OperationsModule from './components/OperationsModule';
import AgencyProfileView from './components/AgencyProfileView';
import { Artist, CareerPhase, RiskLevel, UIMode, AgencyProfile } from './types';
import { 
  Plus, 
  X,
  LayoutDashboard
} from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [uiMode, setUiMode] = useState<UIMode>(UIMode.PROFESSIONAL);
  const [agency, setAgency] = useState<AgencyProfile>(INITIAL_AGENCY);
  const [artists, setArtists] = useState<Artist[]>(MOCK_ARTISTS);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newArtist, setNewArtist] = useState<Partial<Artist>>({
    name: '',
    genre: '',
    phase: CareerPhase.EMERGING,
    contractDurationMonths: 12,
    financialHealth: 'neutral',
    priority: 'medium',
    contractRisk: RiskLevel.LOW,
    visibility: 10,
    history: '',
    strategicGoal: '',
    epkLink: '',
    status: 'active',
    technicalRiderLevel: 'Básico (Solo Backline)',
    members: []
  });

  const handleDeleteArtist = (id: string) => {
    if (confirm('¿Confirmar eliminación del artista? Esta acción afecta la gobernanza global.')) {
      setArtists(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleUpdateAgency = (updated: AgencyProfile) => {
    setAgency(updated);
  };

  const handleAddArtist = () => {
    if (!newArtist.name || !newArtist.genre) return alert('Nombre y género son obligatorios.');
    const artist: Artist = {
      ...newArtist as Artist,
      id: Math.random().toString(36).substr(2, 9),
    };
    setArtists(prev => [...prev, artist]);
    setShowAddModal(false);
    setNewArtist({
      name: '',
      genre: '',
      phase: CareerPhase.EMERGING,
      contractDurationMonths: 12,
      financialHealth: 'neutral',
      priority: 'medium',
      contractRisk: RiskLevel.LOW,
      visibility: 10,
      history: '',
      strategicGoal: '',
      epkLink: '',
      status: 'active',
      technicalRiderLevel: 'Básico (Solo Backline)',
      members: []
    });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard uiMode={uiMode} artists={artists} agency={agency} onNavigate={setActiveTab} />;
      case 'profile':
        return <AgencyProfileView agency={agency} onUpdate={handleUpdateAgency} />;
      case 'artists':
        return <ArtistRoster artists={artists} onDelete={handleDeleteArtist} onAdd={() => setShowAddModal(true)} />;
      case 'finances':
        return <TourSimulator />;
      case 'legal':
        return <LegalReviewer />;
      case 'database':
        return <DatabaseMaster agency={agency} artists={artists} />;
      case 'marketing':
        return <MarketingModule />;
      case 'analysis':
        return <AnalysisModule />;
      case 'operations':
        return <OperationsModule uiMode={uiMode} />;
      default:
        return (
          <div className="flex flex-col items-center justify-center min-h-[60vh] p-4 md:p-8 text-center animate-in fade-in duration-500">
            <div className="w-20 h-20 md:w-24 md:h-24 glass rounded-[28px] md:rounded-[32px] flex items-center justify-center mb-6 border-white/10 shadow-2xl">
              <LayoutDashboard size={40} className="text-blue-500" />
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-slate-100 uppercase tracking-[0.2em]">{activeTab}</h2>
            <p className="mt-4 max-w-sm text-slate-500 font-bold uppercase text-[10px] tracking-widest leading-relaxed">Módulo en orquestación estratégica Malas Influencias Agencia.</p>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className="mt-10 px-8 md:px-10 py-4 bg-blue-600 text-white rounded-[20px] text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
            >
              Volver al Centro de Decisiones
            </button>
          </div>
        );
    }
  };

  return (
    <div className="flex flex-row h-[100dvh] w-full relative overflow-hidden bg-[#0B1020]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} agencyMode={agency.mode} />
      
      {/* Contenedor Principal con Scroll */}
      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden scroll-container custom-scrollbar z-10">
        <div className="min-h-full w-full">
          {renderContent()}
        </div>
      </main>

      {/* Modal adaptativo */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
          <div className="glass rounded-[32px] md:rounded-[40px] shadow-2xl w-full max-w-xl p-6 md:p-10 animate-in zoom-in duration-300 border-white/10 overflow-y-auto max-h-[90dvh]">
            <div className="flex justify-between items-start mb-8 md:mb-10">
              <div>
                <h3 className="text-2xl md:text-3xl font-black tracking-tighter text-slate-100 leading-none">Nueva Incorporación</h3>
                <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 mt-2">Protocolo de Alta Pomi Manager Pro</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors"><X className="text-slate-500" /></button>
            </div>
            <div className="space-y-6 md:space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                <div className="space-y-2">
                  <label className="block text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Nombre Artístico</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 p-4 border border-white/10 rounded-2xl text-sm outline-none focus:border-blue-500 transition-colors text-slate-100" 
                    placeholder="Ej: Luna Veloz"
                    value={newArtist.name}
                    onChange={e => setNewArtist({...newArtist, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Género Principal</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 p-4 border border-white/10 rounded-2xl text-sm outline-none focus:border-blue-500 transition-colors text-slate-100" 
                    placeholder="Ej: Synth Pop"
                    value={newArtist.genre}
                    onChange={e => setNewArtist({...newArtist, genre: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Fase de Carrera Proyectada</label>
                <select 
                  className="w-full bg-white/5 p-4 border border-white/10 rounded-2xl text-sm outline-none focus:border-blue-500 transition-colors appearance-none text-slate-100 cursor-pointer"
                  value={newArtist.phase}
                  onChange={e => setNewArtist({...newArtist, phase: parseInt(e.target.value)})}
                >
                  <option value={1} className="bg-[#0B1020]">Fase 1: Emergente</option>
                  <option value={2} className="bg-[#0B1020]">Fase 2: Crecimiento</option>
                  <option value={3} className="bg-[#0B1020]">Fase 3: Establecido</option>
                  <option value={4} className="bg-[#0B1020]">Fase 4: Leyenda</option>
                </select>
              </div>
              <button 
                onClick={handleAddArtist}
                className="w-full bg-blue-600 text-white py-4 md:py-5 rounded-[20px] md:rounded-[24px] font-black text-[10px] md:text-xs uppercase tracking-[0.2em] shadow-2xl shadow-blue-600/20 hover:bg-blue-700 active:scale-[0.98] transition-all mt-4"
              >
                Formalizar Incorporación Roster
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
