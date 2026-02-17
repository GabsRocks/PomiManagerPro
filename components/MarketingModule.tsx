
import React, { useState } from 'react';
import { MOCK_ARTISTS } from '../constants';
import { MerchProduct, Artist } from '../types';
import { 
  Megaphone, 
  ShoppingBag, 
  CheckCircle, 
  AlertTriangle, 
  Box, 
  RefreshCw, 
  BarChart, 
  ChevronDown, 
  ChevronUp, 
  Instagram, 
  Music2, 
  Youtube, 
  PlayCircle,
  TrendingUp,
  Globe
} from 'lucide-react';

const MOCK_PRODUCTS: MerchProduct[] = [
  { id: 'p1', artistId: '1', name: 'T-Shirt "Veloz" Edition', type: 'Textil', status: 'Active', platform: 'Amazon', agencyApproved: true, managerApproved: true },
  { id: 'p2', artistId: '1', name: 'Hoodie Minimal Synth', type: 'Textil', status: 'Paused', platform: 'Amazon', agencyApproved: true, managerApproved: false },
  { id: 'p3', artistId: '2', name: 'Gorra "Ecos" Logo', type: 'Accesorio', status: 'Active', platform: 'Amazon', agencyApproved: true, managerApproved: true },
  { id: 'p4', artistId: '3', name: 'Stickers Neon Samurai Pack', type: 'Accesorio', status: 'Active', platform: 'Amazon', agencyApproved: true, managerApproved: true },
];

const formatNumber = (num: number) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
};

const SocialStatsAccordion: React.FC<{ artist: Artist }> = ({ artist }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!artist.socialStats) return null;

  const stats = artist.socialStats;

  return (
    <div className="glass rounded-2xl overflow-hidden border-white/5 transition-all hover:bg-white/5">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center font-black text-white shadow-lg shadow-blue-600/10">
            {artist.name[0]}
          </div>
          <div className="text-left">
            <h4 className="font-bold text-slate-100 text-base">{artist.name}</h4>
            <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-0.5">Network Score: {((stats.engagementRate * 10)).toFixed(0)}/100</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6">
             <div className="flex items-center gap-2 text-green-400">
                <PlayCircle size={16} />
                <span className="text-xs font-black">{formatNumber(stats.spotifyMonthlyListeners || stats.spotifyListeners)}</span>
             </div>
             <div className="flex items-center gap-2 text-pink-500">
                <Instagram size={16} />
                <span className="text-xs font-black">{formatNumber(stats.instagramFollowers)}</span>
             </div>
          </div>
          {isOpen ? <ChevronUp size={20} className="text-slate-600" /> : <ChevronDown size={20} className="text-slate-600" />}
        </div>
      </button>

      {isOpen && (
        <div className="p-8 bg-black/20 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 animate-in slide-in-from-top duration-300">
          <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
             <div className="flex items-center gap-2 mb-3 text-green-500">
                <PlayCircle size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">Spotify</span>
             </div>
             <p className="text-2xl font-black text-slate-100">{formatNumber(stats.spotifyListeners)}</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Listeners</p>
          </div>

          <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
             <div className="flex items-center gap-2 mb-3 text-pink-500">
                <Instagram size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">Instagram</span>
             </div>
             <p className="text-2xl font-black text-slate-100">{formatNumber(stats.instagramFollowers)}</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Followers</p>
          </div>

          <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
             <div className="flex items-center gap-2 mb-3 text-slate-300">
                <Music2 size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">TikTok</span>
             </div>
             <p className="text-2xl font-black text-slate-100">{formatNumber(stats.tiktokFollowers)}</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Total Fans</p>
          </div>

          <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
             <div className="flex items-center gap-2 mb-3 text-red-500">
                <Youtube size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">YouTube</span>
             </div>
             <p className="text-2xl font-black text-slate-100">{formatNumber(stats.youtubeSubscribers)}</p>
             <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Subscribers</p>
          </div>

          <div className="bg-blue-600/90 p-5 rounded-2xl border border-blue-500/30 text-white shadow-xl shadow-blue-600/5">
             <div className="flex items-center gap-2 mb-3 opacity-90">
                <TrendingUp size={18} />
                <span className="text-[10px] font-black uppercase tracking-widest">Impacto</span>
             </div>
             <p className="text-2xl font-black">{stats.engagementRate}%</p>
             <p className="text-[10px] opacity-70 font-bold uppercase tracking-wider mt-1">Engagement</p>
          </div>
        </div>
      )}
    </div>
  );
};

const MarketingModule: React.FC = () => {
  const [selectedArtistId, setSelectedArtistId] = useState(MOCK_ARTISTS[0].id);

  const artistProducts = MOCK_PRODUCTS.filter(p => p.artistId === selectedArtistId);
  const selectedArtist = MOCK_ARTISTS.find(a => a.id === selectedArtistId)!;

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start gap-8">
        <div>
          <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3">
            <Megaphone className="text-blue-500" /> <span className="text-slate-100">Marketing Intelligence Hub</span>
          </h2>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-black tracking-[0.2em]">Estrategia & Activos Digitales</p>
        </div>
        <div className="flex bg-white/5 p-2 rounded-2xl border border-white/5 backdrop-blur-md overflow-x-auto max-w-full">
          {MOCK_ARTISTS.map(a => (
            <button
              key={a.id}
              onClick={() => setSelectedArtistId(a.id)}
              className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                selectedArtistId === a.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {a.name}
            </button>
          ))}
        </div>
      </header>

      <section className="space-y-6">
        <h3 className="font-black text-slate-500 uppercase text-[10px] tracking-[0.3em] flex items-center gap-3 px-1">
          <Globe size={18} className="text-blue-500" /> Deep-Dive Social Intelligence
        </h3>
        <div className="space-y-4">
          {MOCK_ARTISTS.map(artist => (
            <SocialStatsAccordion key={artist.id} artist={artist} />
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-slate-900/80 p-10 rounded-[40px] border border-white/5 relative overflow-hidden">
             <div className="relative z-10">
               <div className="flex items-center gap-3 mb-8 text-amber-500">
                 <CheckCircle size={20} />
                 <span className="text-[10px] font-black uppercase tracking-widest">Propuesta Narrativa</span>
               </div>
               <h3 className="font-black text-2xl text-slate-100 mb-4 tracking-tighter">Identity: {selectedArtist.name}</h3>
               <p className="text-sm text-slate-400 italic mb-10 leading-relaxed">"El objetivo es {selectedArtist.strategicGoal.toLowerCase()}. Mantenemos la pureza de marca evitando sobreexposición comercial."</p>
               
               <div className="space-y-4">
                 <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
                   <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Release Velocity</span>
                   <span className="text-xs font-black text-blue-400 uppercase">Balanced</span>
                 </div>
                 <div className="flex items-center justify-between p-5 bg-white/5 rounded-2xl border border-white/5">
                   <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Digital Exposure</span>
                   <span className="text-xs font-black text-green-400 uppercase">Controlled</span>
                 </div>
               </div>
             </div>
             <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/5 blur-[80px] rounded-full translate-x-12 -translate-y-12" />
          </div>

          <div className="glass p-8 rounded-[40px] border-white/5">
             <h4 className="font-black text-[10px] text-slate-500 uppercase mb-8 tracking-widest flex items-center justify-between">
               Marketing Performance <BarChart size={16} />
             </h4>
             <div className="space-y-8">
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl">
                        <RefreshCw size={18} />
                      </div>
                      <span className="text-sm text-slate-300 font-bold uppercase tracking-tight">Real Interaction</span>
                   </div>
                   <span className="text-lg font-black text-slate-100">{selectedArtist.socialStats?.engagementRate || '4.8'}%</span>
                </div>
                <div className="flex items-center justify-between">
                   <div className="flex items-center gap-4">
                      <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
                        <BarChart size={18} />
                      </div>
                      <span className="text-sm text-slate-300 font-bold uppercase tracking-tight">C.P.A. Target</span>
                   </div>
                   <span className="text-lg font-black text-slate-100">$1.20 USD</span>
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="glass p-10 rounded-[40px] border-white/5">
            <div className="flex items-center justify-between mb-10">
               <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-500/10 text-blue-400 rounded-2xl">
                    <ShoppingBag size={24} />
                  </div>
                  <h3 className="font-black text-slate-100 uppercase text-xs tracking-[0.3em]">Amazon Merch Operations</h3>
               </div>
               <button className="px-6 py-3 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-700 shadow-xl shadow-blue-600/20 transition-all">
                  + NUEVO SKU
               </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               {artistProducts.length > 0 ? artistProducts.map(p => (
                 <div key={p.id} className="p-6 rounded-[32px] border border-white/5 bg-white/5 hover:bg-white/10 transition-all group relative overflow-hidden">
                   <div className="flex items-start justify-between mb-6">
                      <div className="p-4 bg-slate-900 rounded-2xl shadow-inner border border-white/5">
                        <Box size={28} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                      </div>
                      <div className={`px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                        p.status === 'Active' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                      }`}>
                        {p.status}
                      </div>
                   </div>
                   <h4 className="font-black text-lg text-slate-100 mb-1">{p.name}</h4>
                   <p className="text-[10px] text-slate-500 mb-8 uppercase font-black tracking-[0.2em]">{p.type} • Marketplace: {p.platform}</p>
                   
                   <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${p.agencyApproved ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-red-500'}`} />
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Agencia</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${p.managerApproved ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]' : 'bg-red-500'}`} />
                        <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Manager</span>
                      </div>
                   </div>
                   {!p.managerApproved && (
                     <div className="mt-6 p-4 bg-red-500/10 rounded-2xl flex items-center gap-4 border border-red-500/20">
                        <AlertTriangle size={16} className="text-red-500 shrink-0" />
                        <span className="text-[10px] text-red-400 font-black uppercase leading-tight tracking-wider">Locked: Narrative Mismatch</span>
                     </div>
                   )}
                 </div>
               )) : (
                 <div className="col-span-2 h-64 border-2 border-dashed border-white/5 rounded-[40px] flex flex-col items-center justify-center text-slate-600 gap-4">
                    <Box size={40} className="opacity-10 text-blue-500" />
                    <p className="font-bold text-slate-500 italic">No hay activos de merchandising registrados.</p>
                 </div>
               )}
            </div>
          </div>

          <div className="bg-blue-600/90 p-10 rounded-[40px] shadow-2xl relative overflow-hidden border border-blue-400/20">
             <div className="relative z-10 flex gap-8 items-start">
                <div className="p-5 bg-white/10 backdrop-blur-xl text-white rounded-[24px] shadow-lg border border-white/10">
                   <CheckCircle size={36} />
                </div>
                <div>
                   <h4 className="font-black text-xl text-white mb-3 tracking-tight">IP Governance Protocol</h4>
                   <ul className="text-sm space-y-3 opacity-90 text-blue-50">
                      <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-blue-300 rounded-full shadow-glow" /> Derechos fonográficos y editoriales validados.</li>
                      <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-blue-300 rounded-full shadow-glow" /> Marcas registradas ante IMPI/Oficina correspondiente.</li>
                      <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 bg-blue-300 rounded-full shadow-glow" /> Red Flags: 0 conflictos de IP detectados en roster.</li>
                      <li className="mt-6 pt-6 border-t border-white/20 font-black uppercase tracking-[0.2em] text-[10px] italic">Canal Legal: Consultar para extensiones de IP.</li>
                   </ul>
                </div>
             </div>
             <TrendingUp size={240} className="absolute -bottom-24 -right-24 text-white/5 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingModule;
