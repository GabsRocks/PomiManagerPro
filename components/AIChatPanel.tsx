
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';
import { analyzeStrategicDecision } from '../services/geminiService';
import { Send, Sparkles, BrainCircuit, Loader2, Mic, MicOff, Volume2 } from 'lucide-react';

// Audio decoding functions as per Gemini Live API standards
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

const AIChatPanel: React.FC = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', content: string}[]>([
    { role: 'assistant', content: 'Soy tu Orchestrator. ¿Qué decisión crítica debemos tomar hoy para la agencia? Puedes usar comandos de voz.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLive, setIsLive] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Voice Live Session Refs
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await analyzeStrategicDecision(userMsg, { agency: 'PRO Mode' });
      setMessages(prev => [...prev, { role: 'assistant', content: response || 'No pude procesar la solicitud.' }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Error conectando con el Orchestrator.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleLiveVoice = async () => {
    if (isLive) {
      setIsLive(false);
      if (sessionRef.current) sessionRef.current.close();
      return;
    }

    setIsLoading(true);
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
            setIsLive(true);
            setIsLoading(false);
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
          onclose: () => setIsLive(false),
          onerror: () => setIsLive(false)
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
          systemInstruction: 'Eres el Executive Orchestrator de POMI. Ayudas al Manager a tomar decisiones estratégicas. Responde de forma clara y directa. La agencia ejecuta, el Manager decide.'
        }
      });
      sessionRef.current = await sessionPromise;
    } catch (e) {
      console.error(e);
      setIsLive(false);
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] bg-white rounded-2xl border border-gray-100 shadow-xl overflow-hidden transition-all duration-300">
      <div className="p-4 border-b bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BrainCircuit size={20} className={isLive ? "text-green-400 animate-pulse" : "text-blue-400"} />
          <span className="font-bold text-sm uppercase tracking-wider">Executive Orchestrator</span>
        </div>
        <div className={`flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${isLive ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'}`}>
          {isLive ? 'LIVE VOICE ON' : 'THINKING MODE ON'}
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
              m.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none shadow-md' 
                : 'bg-white border border-gray-100 text-gray-800 shadow-sm rounded-tl-none prose prose-sm'
            }`}>
              {m.content}
            </div>
          </div>
        ))}
        {isLoading && !isLive && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-100 p-3 rounded-2xl shadow-sm rounded-tl-none">
              <Loader2 size={16} className="animate-spin text-blue-600" />
            </div>
          </div>
        )}
        {isLive && (
          <div className="flex justify-center pt-4">
             <div className="flex gap-1 items-end h-8">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-1 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.1}s`, height: `${Math.random() * 100}%` }} />
                ))}
             </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={input}
              disabled={isLive}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={isLive ? "Escuchando comandos de voz..." : "Escribe una consulta estratégica..."}
              className="w-full pl-4 pr-12 py-3 bg-gray-100 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || isLive || !input.trim()}
              className="absolute right-2 top-1.5 p-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              <Send size={18} />
            </button>
          </div>
          <button
            onClick={toggleLiveVoice}
            disabled={isLoading && !isLive}
            className={`p-3 rounded-xl transition-all shadow-md flex items-center justify-center ${
              isLive ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-900 text-white hover:bg-black'
            }`}
          >
            {isLive ? <MicOff size={20} /> : <Mic size={20} />}
          </button>
        </div>
        {isLive && (
          <p className="text-[10px] text-slate-400 text-center mt-2 font-bold uppercase tracking-widest">Modo Voz Activo - Hable con el Orchestrator</p>
        )}
      </div>
    </div>
  );
};

export default AIChatPanel;
