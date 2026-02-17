
import React, { useState, useRef } from 'react';
import { MOCK_ARTISTS, MOCK_EVENTS } from '../constants';
import { CalendarEvent, EventType, EventStatus, UIMode } from '../types';
import { scoutFestivalCalls, generateSpeech } from '../services/geminiService';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { 
  Calendar, 
  List, 
  MapPin, 
  Clock, 
  User, 
  ChevronRight, 
  Plus, 
  Search,
  AlertTriangle,
  MoreVertical,
  Filter,
  Truck,
  Music,
  Megaphone,
  Scale,
  X,
  Target,
  Waves,
  Building2,
  Loader2,
  Sparkles,
  ExternalLink,
  Library,
  Banknote,
  Gavel,
  BrainCircuit,
  Mic,
  MicOff,
  Headphones,
  Settings2,
  Volume2
} from 'lucide-react';

// Audio Helpers for Live API and TTS
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function createBlob(data: Float32Array): { data: string, mimeType: string } {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
}

interface OperationsModuleProps {
  uiMode: UIMode;
}

const MOCK_OFFICES = [
  { id: 'off-1', name: 'Secretaría de Cultura (Federal)', region: 'México', focus: 'Fondos & Giras Nacionales', reputation: 5 },
  { id: 'off-2', name: 'BIME PRO', region: 'España / Latam', focus: 'Showcases Internacionales', reputation: 5 },
  { id: 'off-3', name: 'IMPI (Oficina Marcas)', region: 'México', focus: 'IP & Registro', reputation: 4 },
  { id: 'off-4', name: 'SXSW (Official Hub)', region: 'Global / USA', focus: 'Exportación', reputation: 5 },
  { id: 'off-5', name: 'Secretaría de Cultura Jalisco', region: 'Estatal (MX)', focus: 'Festivales Regionales', reputation: 4 },
];

const OperationsModule: React.FC<OperationsModuleProps> = ({ uiMode }) => {
  const [viewMode, setViewMode] = useState<'calendar' | 'list' | 'scout'>('list');
  const [selectedArtistId, setSelectedArtistId] = useState<string>('all');
  const [events, setEvents] = useState<CalendarEvent[]>(MOCK_EVENTS);
  const [scoutLoading, setScoutLoading] = useState(false);
  const [scoutReport, setScoutReport] = useState<string | null>(null);
  const [ttsLoading, setTtsLoading] = useState(false);

  // Scout Filters
  const [scoutCategory, setScoutCategory] = useState('festivals');
  const [scoutScope, setScoutScope] = useState('national');
  const [useThinking, setUseThinking] = useState(false);

  // Live Voice State
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [isLiveConnecting, setIsLiveConnecting] = useState(false);
  const [voiceName, setVoiceName] = useState<'Zephyr' | 'Puck'>('Zephyr');
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  const filteredEvents = events.filter(ev => 
    selectedArtistId === 'all' || ev.artistId === selectedArtistId
  ).sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  const handleScoutCalls = async () => {
    setScoutLoading(true);
    setScoutReport(null);
    try {
      const genres = MOCK_ARTISTS.map(a => a.genre);
      const res = await scoutFestivalCalls(scoutCategory, scoutScope, genres, useThinking);
      setScoutReport(res || "No se encontraron resultados.");
    } catch (e) {
      setScoutReport("Error de conexión con el Radar Estratégico AI.");
    } finally {
      setScoutLoading(false);
    }
  };

  const playAudioReport = async () => {
    if (!scoutReport || ttsLoading) return;
    setTtsLoading(true);
    try {
      const base64Audio = await generateSpeech(`Reporte de Radar: ${scoutReport}`, voiceName === 'Zephyr' ? 'Kore' : 'Puck');
      if (base64Audio) {
        const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start();
      }
    } catch (e) {
      console.error("TTS Error", e);
    } finally {
      setTtsLoading(false);
    }
  };

  const toggleLiveVoice = async () => {
    if (isLiveActive) {
      if (sessionRef.current) sessionRef.current.close();
      setIsLiveActive(false);
      return;
    }

    setIsLiveConnecting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const pcmBlob = createBlob(inputData);
              sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
            setIsLiveActive(true);
            setIsLiveConnecting(false);
          },
          onmessage: async (message: LiveServerMessage) => {
            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              const ctx = audioContextRef.current!;
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
              const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
              const sourceNode = ctx.createBufferSource();
              sourceNode.buffer = buffer;
              sourceNode.connect(ctx.destination);
              sourceNode.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(sourceNode);
              sourceNode.onended = () => sourcesRef.current.delete(sourceNode);
            }
          },
          onclose: () => setIsLiveActive(false),
          onerror: () => { setIsLiveActive(false); setIsLiveConnecting(false); }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceName } } },
          systemInstruction: `Eres el Radar Scout de Malas Influencias. Tu misión es ayudar al Manager a encontrar convocatorias de festivales, becas (tipo FONCA), trámites legales (tipo IMPI) y oficinas de cultura a nivel nacional e internacional. Sé ejecutivo, directo y enfocado en la oportunidad.`
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (e) {
      setIsLiveActive(false);
      setIsLiveConnecting(false);
    }
  };

  const getEventIcon = (type: EventType) => {
    switch(type) {
      case EventType.ARTISTIC: return <Music size={16} />;
      case EventType.TOUR: return <Truck size={16} />;
      case EventType.MARKETING: return <Megaphone size={16} />;
      case EventType.LEGAL: return <Scale size={16} />;
      case EventType.MEETING: return <Calendar size={16} />;
      default: return <Clock size={16} />;
    }
  };

  const getEventColors = (type: EventType) => {
    switch(type) {
      case EventType.ARTISTIC: return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case EventType.TOUR: return 'bg-violet-500/10 text-violet-400 border-violet-500/20';
      case EventType.MARKETING: return 'bg-pink-500/10 text-pink-400 border-pink-500/20';
      case EventType.LEGAL: return 'bg-slate-500/10 text-slate-300 border-slate-500/20';
      case EventType.MEETING: return 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20';
      default: return 'bg-slate-700/50 text-slate-400 border-white/5';
    }
  };

  const getStatusLabel = (status: EventStatus) => {
    switch(status) {
      case EventStatus.PROGRAMMED: return 'Programado';
      case EventStatus.ONGOING: return 'En Curso';
      case EventStatus.CONFIRMED: return 'Confirmado';
      case EventStatus.PENDING: return 'Pendiente';
      case EventStatus.CANCELED: return 'Cancelado';
    }
  };

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
  };

  const categories = [
    { id: 'festivals', label: 'Festivales', icon: <Music size={14}/> },
    { id: 'calls', label: 'Convocatorias', icon: <Megaphone size={14}/> },
    { id: 'culture_offices', label: 'Cultura Fed/Mun', icon: <Library size={14}/> },
    { id: 'grants', label: 'Becas (FONCA)', icon: <Banknote size={14}/> },
    { id: 'legal_ip', label: 'Legal (IMPI)', icon: <Gavel size={14}/> },
  ];

  const renderScoutView = () => (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-10">
          <div className="glass p-10 md:p-12 rounded-[48px] border-white/5 relative overflow-hidden">
             <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                  <div className="flex items-center gap-6">
                    <div className="p-5 bg-amber-500/20 rounded-[24px] text-amber-500 shadow-xl shadow-amber-500/10">
                      <Waves size={28} className="animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-black text-slate-100 tracking-tight">Radar</h3>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-2">Búsqueda Selectiva • Nacional & Global</p>
                    </div>
                  </div>
                  
                  <div className="flex bg-white/5 p-1.5 rounded-2xl border border-white/10">
                    <button 
                      onClick={() => setScoutScope('national')}
                      className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${scoutScope === 'national' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      Nacional
                    </button>
                    <button 
                      onClick={() => setScoutScope('global')}
                      className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${scoutScope === 'global' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-slate-300'}`}
                    >
                      Global
                    </button>
                  </div>
                </div>

                {/* Category Selection UI */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-12">
                   {categories.map(cat => (
                     <button
                      key={cat.id}
                      onClick={() => setScoutCategory(cat.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-3xl border transition-all gap-3 ${
                        scoutCategory === cat.id ? 'bg-blue-600/10 border-blue-500/40 text-blue-400' : 'bg-white/5 border-white/5 text-slate-500 hover:bg-white/10'
                      }`}
                     >
                       <div className={`p-3 rounded-xl ${scoutCategory === cat.id ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'bg-white/10'}`}>
                         {cat.icon}
                       </div>
                       <span className="text-[9px] font-black uppercase tracking-wider text-center">{cat.label}</span>
                     </button>
                   ))}
                </div>

                {/* Thinking Mode & Voice selection */}
                <div className="flex flex-wrap items-center gap-6 mb-12 border-t border-white/5 pt-10">
                   <div className="flex items-center gap-3">
                      <button 
                        onClick={() => setUseThinking(!useThinking)}
                        className={`w-12 h-6 rounded-full transition-colors relative flex items-center px-1 ${useThinking ? 'bg-blue-600' : 'bg-slate-800'}`}
                      >
                         <div className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${useThinking ? 'translate-x-6' : 'translate-x-0'}`} />
                      </button>
                      <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                        Thinking Mode (Pro) <BrainCircuit size={14} className={useThinking ? 'text-blue-400' : ''} />
                      </span>
                   </div>

                   <div className="flex items-center gap-4 bg-white/5 p-1 rounded-2xl border border-white/10">
                      <button 
                        onClick={() => setVoiceName('Zephyr')}
                        className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${voiceName === 'Zephyr' ? 'bg-slate-700 text-white' : 'text-slate-600'}`}
                      >
                         Zephyr
                      </button>
                      <button 
                        onClick={() => setVoiceName('Puck')}
                        className={`px-4 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${voiceName === 'Puck' ? 'bg-slate-700 text-white' : 'text-slate-600'}`}
                      >
                         Puck
                      </button>
                      <div className="px-3 border-l border-white/10 text-slate-500">
                         <Settings2 size={14} />
                      </div>
                   </div>

                   <button 
                      onClick={toggleLiveVoice}
                      disabled={isLiveConnecting}
                      className={`ml-auto px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 shadow-xl ${
                        isLiveActive ? 'bg-red-500 text-white animate-pulse' : 'bg-white/10 text-slate-300 hover:bg-white/20'
                      }`}
                   >
                      {isLiveConnecting ? <Loader2 size={16} className="animate-spin" /> : isLiveActive ? <MicOff size={16} /> : <Mic size={16} />}
                      {isLiveActive ? 'Voice Live Active' : 'Speak with Radar'}
                   </button>
                </div>

                {!scoutReport && !scoutLoading ? (
                   <div className="py-20 border-2 border-dashed border-white/5 rounded-[40px] text-center space-y-8">
                      <Sparkles size={64} className="mx-auto text-blue-500 opacity-20" />
                      <div className="max-w-md mx-auto px-6">
                        <p className="text-slate-400 font-bold text-lg leading-relaxed">Configura los filtros de categoría y alcance para lanzar el escaneo estratégico.</p>
                        <button 
                          onClick={handleScoutCalls}
                          className="mt-8 px-12 py-5 bg-blue-600 text-white rounded-[24px] text-xs font-black uppercase tracking-[0.2em] shadow-2xl shadow-blue-600/20 hover:scale-105 transition-all flex items-center justify-center gap-4 mx-auto"
                        >
                          <Target size={20} /> Iniciar Escaneo Radar
                        </button>
                      </div>
                   </div>
                ) : (
                  <div className="space-y-8">
                    {scoutLoading ? (
                      <div className="py-32 flex flex-col items-center justify-center space-y-6">
                        <Loader2 size={48} className="animate-spin text-blue-600" />
                        <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.4em] animate-pulse">
                          {useThinking ? 'Analizando Profundamente (Gemini 3 Pro)...' : 'Rastreando Oportunidades Rápidas...'}
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="bg-[#0B1020]/80 p-10 rounded-[40px] border border-white/10 max-h-[650px] overflow-y-auto custom-scrollbar shadow-2xl">
                           <div className="prose prose-invert prose-sm max-w-none prose-p:text-slate-300 prose-p:leading-relaxed prose-headings:text-slate-100 prose-li:text-slate-400">
                             {scoutReport?.split('\n').map((line, i) => (
                               <p key={i} className="text-sm md:text-base mb-4 font-medium leading-relaxed">{line}</p>
                             ))}
                           </div>
                        </div>
                        <div className="flex gap-4">
                          <button 
                            onClick={handleScoutCalls}
                            className="flex-1 px-8 py-4 bg-white/5 text-slate-300 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                          >
                            <RefreshCw className="w-4 h-4" /> Relanzar Escaneo
                          </button>
                          <button 
                            onClick={playAudioReport}
                            disabled={ttsLoading}
                            className="flex-1 px-8 py-4 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600/20 transition-all flex items-center justify-center gap-3 shadow-xl shadow-blue-600/10"
                          >
                            {ttsLoading ? <Loader2 size={16} className="animate-spin" /> : <Volume2 size={16} />}
                            Play Reporte (TTS)
                          </button>
                          <button 
                            onClick={() => setScoutReport(null)}
                            className="px-8 py-4 bg-white/5 text-slate-500 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-white transition-all"
                          >
                            Limpiar
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
             </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-10">
           <div className="glass p-10 rounded-[48px] border-white/5">
              <h3 className="font-black text-[10px] text-slate-500 uppercase tracking-[0.3em] mb-10 flex items-center justify-between">
                Directorio Oficinas <Building2 size={18} />
              </h3>
              <div className="space-y-5">
                 {MOCK_OFFICES.map(office => (
                    <div key={office.id} className="p-6 bg-white/5 border border-white/10 rounded-[32px] group hover:bg-white/10 transition-all">
                       <div className="flex justify-between items-start mb-3">
                          <h4 className="text-sm font-black text-slate-100 tracking-tight">{office.name}</h4>
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < office.reputation ? 'bg-blue-500 shadow-[0_0_8px_rgba(37,99,235,0.4)]' : 'bg-slate-800'}`} />
                            ))}
                          </div>
                       </div>
                       <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{office.region}</p>
                       <p className="text-xs text-slate-500 mt-3 font-medium opacity-80 leading-relaxed">{office.focus}</p>
                       <div className="mt-6 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                          <button className="p-3 bg-white/10 rounded-xl text-slate-100 hover:bg-blue-600 transition-all"><ExternalLink size={16}/></button>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
           
           <div className="bg-slate-900/60 p-10 rounded-[48px] border border-white/5 flex flex-col items-center text-center">
              <Headphones size={40} className="text-blue-500 mb-6 opacity-30" />
              <h4 className="text-slate-100 font-black text-xs uppercase tracking-widest mb-2">Voice Support</h4>
              <p className="text-[10px] text-slate-500 font-bold leading-relaxed px-4">Utiliza el comando de voz para pedir resúmenes de convocatorias específicas sin teclear.</p>
           </div>
        </div>
      </div>
    </div>
  );

  const renderListView = () => (
    <div className="space-y-5 animate-in fade-in duration-500">
      {filteredEvents.map(ev => {
        const artist = MOCK_ARTISTS.find(a => a.id === ev.artistId);
        return (
          <div key={ev.id} className="glass p-6 md:p-8 rounded-[32px] border-white/5 group hover:bg-white/5 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative">
            <div className="flex items-center gap-6">
              <div className={`w-14 h-14 rounded-[20px] flex items-center justify-center border shadow-xl ${getEventColors(ev.type)}`}>
                {getEventIcon(ev.type)}
              </div>
              <div>
                <div className="flex items-center gap-4">
                  <h4 className="font-black text-slate-100 text-lg tracking-tight">{ev.title}</h4>
                  {ev.isCritical && <AlertTriangle size={16} className="text-amber-500 animate-pulse" />}
                </div>
                <div className="flex flex-wrap gap-6 mt-2">
                  <span className="text-[10px] font-black uppercase text-blue-500 tracking-[0.2em]">{artist?.name}</span>
                  <div className="flex items-center gap-2 text-slate-500">
                    <Clock size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">{formatDate(ev.startDate)}</span>
                  </div>
                  {ev.location && (
                    <div className="flex items-center gap-2 text-slate-500">
                      <MapPin size={14} />
                      <span className="text-[10px] font-black uppercase tracking-widest truncate max-w-[150px]">{ev.location}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-8 w-full md:w-auto justify-between md:justify-end border-t md:border-t-0 pt-6 md:pt-0 border-white/5">
              <div className="flex flex-col items-end">
                <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-2">Responsable</span>
                <div className="flex items-center gap-3">
                   <div className="w-6 h-6 rounded-full bg-slate-800 border border-white/10 flex items-center justify-center">
                     <User size={12} className="text-slate-500" />
                   </div>
                   <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{ev.responsible}</span>
                </div>
              </div>
              <div className="flex items-center gap-5">
                 <span className={`px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border shadow-lg ${
                   ev.status === EventStatus.CONFIRMED ? 'bg-green-500/10 text-green-400 border-green-500/20' :
                   ev.status === EventStatus.PENDING ? 'bg-amber-500/10 text-amber-500 border-amber-500/20' :
                   'bg-slate-700/50 text-slate-400 border-white/5'
                 }`}>
                   {getStatusLabel(ev.status)}
                 </span>
                 <button className="p-3 text-slate-600 hover:text-white transition-colors bg-white/5 rounded-2xl">
                   <MoreVertical size={18} />
                 </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderCalendarView = () => (
    <div className="glass p-10 rounded-[48px] border-white/5 animate-in fade-in duration-700 h-[750px] flex flex-col">
       <div className="flex justify-between items-center mb-12 pb-8 border-b border-white/5">
          <div className="flex items-center gap-8">
             <h3 className="text-2xl font-black text-slate-100 tracking-tighter uppercase">Junio 2024</h3>
             <div className="flex gap-3">
               <button className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all"><ChevronRight size={20} className="rotate-180"/></button>
               <button className="w-10 h-10 flex items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-all"><ChevronRight size={20}/></button>
             </div>
          </div>
          <div className="flex gap-6">
             {Object.values(EventType).map(type => (
               <div key={type} className="flex items-center gap-3">
                 <div className={`w-2.5 h-2.5 rounded-full ${
                    type === EventType.ARTISTIC ? 'bg-blue-500' :
                    type === EventType.TOUR ? 'bg-violet-500' :
                    type === EventType.MARKETING ? 'bg-pink-500' :
                    type === EventType.LEGAL ? 'bg-slate-400' : 'bg-indigo-500'
                 }`} />
                 <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">{type}</span>
               </div>
             ))}
          </div>
       </div>

       <div className="flex-1 grid grid-cols-7 grid-rows-5 gap-px bg-white/5 border border-white/5 rounded-[32px] overflow-hidden shadow-2xl">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
            <div key={day} className="bg-slate-900/80 p-5 text-center text-[10px] font-black uppercase text-slate-500 tracking-[0.3em] border-b border-white/5">
              {day}
            </div>
          ))}
          {[...Array(35)].map((_, i) => {
            const dayNum = i - 5; 
            const isToday = dayNum === new Date().getDate();
            const dayEvents = filteredEvents.filter(ev => new Date(ev.startDate).getDate() === dayNum);
            
            return (
              <div key={i} className={`bg-[#0B1020]/40 p-4 min-h-[100px] border-r border-b border-white/5 flex flex-col group transition-all ${dayNum > 0 && dayNum <= 30 ? 'hover:bg-white/5 cursor-pointer' : 'opacity-10 pointer-events-none'}`}>
                <div className="flex justify-between items-start mb-4">
                   <span className={`text-[11px] font-black ${isToday ? 'bg-blue-600 text-white w-7 h-7 rounded-xl flex items-center justify-center shadow-2xl shadow-blue-600/30' : 'text-slate-600'}`}>
                     {dayNum > 0 && dayNum <= 30 ? dayNum : ''}
                   </span>
                </div>
                <div className="space-y-1.5 overflow-hidden">
                   {dayEvents.slice(0, 3).map(ev => (
                     <div key={ev.id} className={`px-2 py-1 rounded-lg text-[8px] font-black uppercase tracking-tight truncate border ${getEventColors(ev.type)}`}>
                        {ev.title}
                     </div>
                   ))}
                   {dayEvents.length > 3 && <p className="text-[8px] font-black text-slate-600 uppercase tracking-widest ml-1">+ {dayEvents.length - 3}</p>}
                </div>
              </div>
            );
          })}
       </div>
    </div>
  );

  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto space-y-10 animate-in fade-in duration-500">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-10">
        <div>
          <h2 className="text-3xl font-black text-slate-400 uppercase tracking-[0.3em] mb-4 leading-none">Agenda Operativa</h2>
          <p className="text-4xl md:text-5xl font-black text-slate-100 tracking-tighter leading-none">Sincronización de Roster</p>
        </div>
        
        <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-5">
           <div className="bg-white/5 p-2 rounded-[24px] border border-white/10 flex gap-1.5 shadow-2xl">
              <button 
                onClick={() => setViewMode('list')}
                className={`flex items-center gap-3 px-8 py-3.5 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'list' ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <List size={18} /> Lista
              </button>
              <button 
                onClick={() => setViewMode('calendar')}
                className={`flex items-center gap-3 px-8 py-3.5 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'calendar' ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <Calendar size={18} /> Calendario
              </button>
              <button 
                onClick={() => setViewMode('scout')}
                className={`flex items-center gap-3 px-8 py-3.5 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all ${viewMode === 'scout' ? 'bg-amber-600 text-white shadow-xl shadow-amber-600/20' : 'text-slate-500 hover:text-slate-300'}`}
              >
                <Waves size={18} /> Radar
              </button>
           </div>
           
           <button className="bg-white/5 text-slate-100 border border-white/10 px-10 py-4.5 rounded-[24px] font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl hover:bg-blue-600 transition-all flex items-center justify-center gap-4">
              <Plus size={20} /> Nuevo Evento
           </button>
        </div>
      </header>

      {viewMode === 'scout' ? renderScoutView() : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-2 relative">
               <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
               <input 
                type="text" 
                placeholder="BUSCAR EVENTO O ARTISTA..." 
                className="w-full pl-16 pr-8 py-5 bg-white/5 border border-white/10 rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] outline-none focus:border-blue-500 transition-all text-slate-100 placeholder:opacity-50"
               />
            </div>
            <div>
               <select 
                value={selectedArtistId}
                onChange={(e) => setSelectedArtistId(e.target.value)}
                className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-[24px] text-[10px] font-black uppercase tracking-[0.2em] outline-none focus:border-blue-500 cursor-pointer appearance-none text-slate-100"
               >
                  <option value="all" className="bg-[#0B1020]">Todos los Artistas</option>
                  {MOCK_ARTISTS.map(a => (
                    <option key={a.id} value={a.id} className="bg-[#0B1020]">{a.name}</option>
                  ))}
               </select>
            </div>
            <div className="flex gap-4">
               <button className="flex-1 bg-white/5 border border-white/10 px-6 rounded-[24px] flex items-center justify-center gap-3 text-slate-500 hover:text-slate-300 transition-all">
                 <Filter size={18} /> <span className="text-[10px] font-black uppercase tracking-widest">Filtros</span>
               </button>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-10">
            <div className="xl:col-span-8 space-y-10">
               {viewMode === 'list' ? renderListView() : renderCalendarView()}
            </div>

            <div className="xl:col-span-4 space-y-10">
               <div className="glass p-10 rounded-[48px] border-white/5 shadow-2xl">
                  <h3 className="font-black text-[10px] text-slate-500 uppercase tracking-[0.3em] mb-10 flex items-center justify-between">
                    Alertas Críticas <AlertTriangle size={18} className="text-amber-500" />
                  </h3>
                  <div className="space-y-6">
                     {events.filter(e => e.isCritical && e.status !== EventStatus.CONFIRMED).map(e => {
                       const artist = MOCK_ARTISTS.find(a => a.id === e.artistId);
                       return (
                        <div key={e.id} className="p-6 bg-red-500/10 border border-red-500/20 rounded-[32px] flex items-start gap-5 hover:bg-red-500/15 transition-all">
                           <div className="w-12 h-12 bg-red-500 text-white rounded-[18px] flex items-center justify-center shadow-xl shadow-red-500/20 shrink-0">
                             {getEventIcon(e.type)}
                           </div>
                           <div>
                             <p className="text-[9px] font-black text-red-400 uppercase tracking-[0.2em] mb-2">{e.type} • {artist?.name}</p>
                             <h5 className="text-sm font-black text-slate-100 mb-2 leading-tight">{e.title}</h5>
                             <p className="text-[10px] text-red-200/60 font-bold uppercase tracking-widest">{formatDate(e.startDate)}</p>
                           </div>
                        </div>
                       );
                     })}
                  </div>
               </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const RefreshCw = ({ className }: { className?: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 2v6h-6"/><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M3 22v-6h6"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/>
  </svg>
);

export default OperationsModule;
