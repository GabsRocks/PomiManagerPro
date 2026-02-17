
import React, { useState, useRef } from 'react';
import { NAV_ITEMS } from '../constants';
import { AppMode } from '../types';
import { Mic, MicOff, Loader2, Database, RefreshCw, ChevronLeft, ChevronRight, Menu, Camera, User } from 'lucide-react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  agencyMode: AppMode;
}

// Manual encoding/decoding as per Gemini Live API rules
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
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
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, agencyMode }) => {
  const [isCollapsed, setIsCollapsed] = useState(true); // Por defecto colapsado en pantallas móviles
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [agencyLogo, setAgencyLogo] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  
  // Audio Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  const toggleVoiceSession = async () => {
    if (isVoiceActive) {
      if (sessionRef.current) sessionRef.current.close();
      setIsVoiceActive(false);
      return;
    }

    setIsConnecting(true);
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
            setIsVoiceActive(true);
            setIsConnecting(false);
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
            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onclose: () => setIsVoiceActive(false),
          onerror: () => {
            setIsVoiceActive(false);
            setIsConnecting(false);
          }
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
          systemInstruction: 'Eres el Executive Orchestrator. Estás en modo manos libres para el Manager. Ayúdale a navegar la agencia, analizar riesgos o simular giras mediante comandos de voz. Sé ejecutivo y directo.'
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (e) {
      console.error('Voice failed', e);
      setIsConnecting(false);
      setIsVoiceActive(false);
    }
  };

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAgencyLogo(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className={`transition-all duration-500 ease-in-out h-full sticky top-0 border-r border-white/5 z-50 flex flex-col bg-slate-900/40 backdrop-blur-xl text-white ${isCollapsed ? 'w-16 md:w-20' : 'w-64'}`}>
      
      {/* Botón de Colapso - Ajustado para touch */}
      <button 
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute top-1/2 -right-3.5 transform -translate-y-1/2 bg-blue-600 text-white w-7 h-7 flex items-center justify-center rounded-full shadow-lg hover:bg-blue-700 transition-colors z-[60]"
      >
        {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {/* Header & Logo */}
      <div className={`flex flex-col items-center pt-8 pb-4 transition-all duration-300 ${isCollapsed ? 'px-2' : 'px-6'}`}>
        <div 
          onClick={() => !isCollapsed && logoInputRef.current?.click()}
          className={`relative group cursor-pointer transition-all duration-500 rounded-full overflow-hidden border-2 border-blue-500/20 shadow-2xl shadow-blue-500/10 flex-shrink-0 ${
            isCollapsed ? 'w-10 h-10' : 'w-20 h-20 mb-4'
          }`}
        >
          {agencyLogo ? (
            <img src={agencyLogo} alt="Logo" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-slate-800 flex items-center justify-center text-blue-400 font-black uppercase text-[10px]">
              {isCollapsed ? 'PRO' : <User size={32} />}
            </div>
          )}
          
          {!isCollapsed && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera size={20} className="text-white" />
            </div>
          )}
          <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={handleLogoChange} />
        </div>

        {!isCollapsed && (
          <div className="text-center animate-in fade-in duration-500 overflow-hidden w-full">
            <h1 className="text-xs font-black tracking-widest text-white uppercase whitespace-nowrap">Pomi Manager Pro</h1>
            <p className="text-[9px] font-medium text-slate-500 mt-1 uppercase tracking-tight">by Malas Influencias</p>
          </div>
        )}
      </div>

      {/* Navigation - Con scroll si es necesario */}
      <nav className="flex-1 mt-4 px-2 md:px-4 space-y-2 overflow-y-auto custom-scrollbar overflow-x-hidden py-4">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            title={isCollapsed ? item.label : ''}
            className={`flex items-center gap-3 transition-all relative group ${
              isCollapsed 
                ? 'justify-center w-full h-12 rounded-xl' 
                : 'w-full px-4 py-3 rounded-xl'
            } ${
              activeTab === item.id 
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/20 shadow-lg' 
                : 'text-slate-500 hover:bg-white/5 hover:text-white'
            }`}
          >
            <div className={`transition-transform duration-300 ${isCollapsed ? 'scale-110' : ''}`}>
              {item.icon}
            </div>
            {!isCollapsed && (
              <span className="text-[10px] font-black uppercase tracking-widest animate-in fade-in slide-in-from-left-2 duration-300 truncate">
                {item.label}
              </span>
            )}
            {isCollapsed && (
               <div className="absolute left-full ml-4 px-2 py-1 bg-blue-600 text-white text-[8px] font-black uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-[100] shadow-xl">
                 {item.label}
               </div>
            )}
          </button>
        ))}
      </nav>

      {/* Footer Actions */}
      <div className={`p-4 border-t border-white/5 space-y-4 transition-all duration-300 ${isCollapsed ? 'items-center' : ''}`}>
        <div className={`flex flex-wrap ${isCollapsed ? 'flex-col items-center' : 'justify-center'} gap-3`}>
          <button
            onClick={toggleVoiceSession}
            disabled={isConnecting}
            className={`${isCollapsed ? 'w-10 h-10' : 'w-11 h-11'} flex items-center justify-center rounded-xl transition-all shadow-xl relative group overflow-hidden border border-white/5 ${
              isVoiceActive ? 'bg-red-500 text-white animate-pulse' : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            {isConnecting ? <Loader2 size={18} className="animate-spin" /> : isVoiceActive ? <MicOff size={18} /> : <Mic size={18} />}
          </button>

          <button
            onClick={handleRefreshData}
            disabled={isRefreshing}
            className={`${isCollapsed ? 'w-10 h-10' : 'w-11 h-11'} flex items-center justify-center rounded-xl transition-all shadow-xl relative group border border-white/5 ${
              isRefreshing ? 'bg-blue-600/20 text-blue-400' : 'bg-white/5 text-slate-400 hover:bg-white/10'
            }`}
          >
            {isRefreshing ? <RefreshCw size={18} className="animate-spin" /> : <Database size={18} />}
          </button>
        </div>

        {!isCollapsed && (
          <div className="text-[7px] text-slate-600 px-1 font-black uppercase tracking-widest animate-in fade-in duration-500 leading-tight text-center">
            MR (marca registrada) Pomi ManagerPro<br/>by Malas Influencias Agencia
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
