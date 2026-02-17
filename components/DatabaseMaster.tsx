
import React, { useState, useRef } from 'react';
import { AgencyProfile, Artist, Document } from '../types';
import { 
  Database, 
  ShieldCheck, 
  Briefcase, 
  History, 
  Target, 
  Link as LinkIcon, 
  UserCheck, 
  Lock, 
  Unlock, 
  Save, 
  X, 
  Smartphone,
  Upload,
  FileText,
  Trash2,
  CheckCircle,
  File as FileIcon,
  Fingerprint,
  ExternalLink
} from 'lucide-react';

interface DatabaseMasterProps {
  agency: AgencyProfile;
  artists: Artist[];
}

const DatabaseMaster: React.FC<DatabaseMasterProps> = ({ agency: initialAgency, artists: initialArtists }) => {
  const [isLocked, setIsLocked] = useState(true);
  const [show2FA, setShow2FA] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [agency, setAgency] = useState(initialAgency);
  const [artists, setArtists] = useState(initialArtists);
  const [editSuccess, setEditSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadingFor, setUploadingFor] = useState<{ type: 'agency' | 'artist', id?: string } | null>(null);

  const handleRequestEdit = () => {
    setShow2FA(true);
  };

  const verify2FA = () => {
    if (verificationCode === '123456') {
      setIsLocked(false);
      setShow2FA(false);
      setVerificationCode('');
    } else {
      alert('Código de seguridad incorrecto. Use 123456 para pruebas.');
    }
  };

  const handleSave = () => {
    setIsLocked(true);
    setEditSuccess(true);
    setTimeout(() => setEditSuccess(false), 3000);
  };

  const updateArtist = (id: string, field: keyof Artist, value: any) => {
    setArtists(prev => prev.map(a => a.id === id ? { ...a, [field]: value } : a));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !uploadingFor) return;

    const newDocs: Document[] = Array.from(files).map((file: File) => ({
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      type: file.type,
      uploadDate: new Date().toISOString().split('T')[0],
      size: `${(file.size / (1024 * 1024)).toFixed(1)}MB`
    }));

    if (uploadingFor.type === 'agency') {
      setAgency(prev => ({ ...prev, documents: [...(prev.documents || []), ...newDocs] }));
    } else if (uploadingFor.type === 'artist' && uploadingFor.id) {
      setArtists(prev => prev.map(a => a.id === uploadingFor.id ? { ...a, documents: [...(a.documents || []), ...newDocs] } : a));
    }

    setUploadingFor(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeDocument = (target: 'agency' | 'artist', docId: string, artistId?: string) => {
    if (target === 'agency') {
      setAgency(prev => ({ ...prev, documents: prev.documents?.filter(d => d.id !== docId) || [] }));
    } else if (target === 'artist' && artistId) {
      setArtists(prev => prev.map(a => a.id === artistId ? { ...a, documents: a.documents?.filter(d => d.id !== docId) || [] } : a));
    }
  };

  const DocumentList = ({ documents, target, artistId }: { documents?: Document[], target: 'agency' | 'artist', artistId?: string }) => (
    <div className="mt-4 space-y-2">
      {documents && documents.length > 0 ? documents.map(doc => (
        <div key={doc.id} className="flex items-center justify-between p-3 bg-white/5 border border-white/5 rounded-2xl group hover:bg-white/10 transition-colors">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
              <FileText size={16} />
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-200 truncate max-w-[140px]">{doc.name}</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest">{doc.size} • {doc.uploadDate}</p>
            </div>
          </div>
          {!isLocked && (
            <button 
              onClick={() => removeDocument(target, doc.id, artistId)}
              className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100"
            >
              <Trash2 size={14} />
            </button>
          )}
        </div>
      )) : (
        <p className="text-[10px] text-slate-500 italic">No hay archivos vinculados.</p>
      )}
      {!isLocked && (
        <button 
          onClick={() => {
            setUploadingFor({ type: target, id: artistId });
            fileInputRef.current?.click();
          }}
          className="w-full mt-3 py-4 border-2 border-dashed border-blue-500/20 rounded-2xl flex items-center justify-center gap-2 text-blue-400 hover:bg-blue-500/5 transition-all text-[10px] font-black uppercase tracking-widest"
        >
          <Upload size={16} />
          Subir Archivo Master
        </button>
      )}
    </div>
  );

  if (show2FA) {
    return (
      <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-50 flex items-center justify-center p-4">
        <div className="glass rounded-[40px] shadow-2xl max-w-md w-full p-10 text-center animate-in zoom-in duration-300 border-white/10">
          <div className="w-20 h-20 bg-blue-600 rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-600/30">
            <Smartphone size={36} className="text-white" />
          </div>
          <h3 className="text-2xl font-black text-slate-100 mb-3 tracking-tight">Autorización Maestra</h3>
          <p className="text-sm text-slate-400 mb-10 leading-relaxed px-4">
            Se requiere verificación biométrica o código de 6 dígitos para modificar la gobernanza del Data Master.
          </p>
          <div className="space-y-6">
            <input 
              type="text" 
              maxLength={6}
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="· · · · · ·"
              className="w-full text-center text-4xl tracking-[0.6em] font-mono py-6 bg-white/5 border border-white/10 rounded-[24px] focus:border-blue-500 outline-none transition-all shadow-inner"
            />
            <button 
              onClick={verify2FA}
              className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20"
            >
              Validar Identidad
            </button>
            <button 
              onClick={() => setShow2FA(false)}
              className="w-full text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] hover:text-slate-300 transition-colors"
            >
              Abortar Acceso
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <input type="file" multiple ref={fileInputRef} onChange={handleFileUpload} className="hidden" />

      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-white/5 pb-8">
        <div>
          <h2 className="text-3xl font-black text-slate-100 flex items-center gap-3">
            <Database className="text-blue-500" /> Assets & Data Master
          </h2>
          <p className="text-slate-500 mt-1 uppercase text-[10px] font-black tracking-[0.2em]">Gobernanza Centralizada</p>
        </div>
        
        <div className="flex gap-4">
          {editSuccess && (
            <div className="px-5 py-2.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 animate-in slide-in-from-right">
              <CheckCircle size={16} /> Datos Sincronizados
            </div>
          )}
          {isLocked ? (
            <button 
              onClick={handleRequestEdit}
              className="bg-slate-900 text-slate-100 px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3 hover:bg-black transition-all shadow-xl shadow-black/20 border border-white/5"
            >
              <Lock size={16} /> Desbloquear Master (2FA)
            </button>
          ) : (
            <div className="flex gap-3">
              <button 
                onClick={() => setIsLocked(true)}
                className="bg-white/5 text-slate-400 border border-white/10 px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white/10"
              >
                <X size={16} /> Cancelar
              </button>
              <button 
                onClick={handleSave}
                className="bg-blue-600 text-white px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20"
              >
                <Save size={16} /> Guardar Cambios
              </button>
            </div>
          )}
        </div>
      </header>

      {!isLocked && (
        <div className="bg-blue-600/20 text-blue-400 p-5 rounded-3xl border border-blue-500/20 flex items-center gap-5 shadow-xl shadow-blue-600/5 animate-in slide-in-from-top">
          <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-lg">
            <Unlock size={20} />
          </div>
          <div>
            <p className="text-[11px] font-black uppercase tracking-[0.2em]">Acceso Maestro Concedido</p>
            <p className="text-xs opacity-70 mt-0.5">La sesión de edición expirará automáticamente tras el guardado.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 rounded-[32px] border-white/5">
            <h3 className="font-black text-slate-400 mb-8 flex items-center gap-2 border-b border-white/5 pb-5 uppercase text-[10px] tracking-widest">
              <ShieldCheck size={18} className="text-blue-500" /> Perfil Agencia
            </h3>
            <div className="space-y-8">
              <div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Nombre Legal</p>
                {!isLocked ? (
                  <input className="w-full text-sm p-3 bg-white/5 border border-white/10 rounded-xl" value={agency.legalName} onChange={e => setAgency({...agency, legalName: e.target.value})} />
                ) : (
                  <p className="text-sm font-black text-slate-100">{agency.legalName}</p>
                )}
              </div>
              <div>
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-2">Filosofía de Gestión</p>
                {!isLocked ? (
                  <textarea className="w-full text-xs p-4 bg-white/5 border border-white/10 rounded-xl h-40 leading-relaxed" value={agency.philosophy} onChange={e => setAgency({...agency, philosophy: e.target.value})} />
                ) : (
                  <p className="text-xs text-slate-400 leading-relaxed italic opacity-80">"{agency.philosophy}"</p>
                )}
              </div>
              
              <div className="pt-6 border-t border-white/5">
                <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-4">Certificaciones Agencia</p>
                <DocumentList documents={agency.documents} target="agency" />
              </div>
            </div>
          </div>

          <div className="bg-slate-900/80 text-white p-8 rounded-[32px] shadow-2xl relative overflow-hidden border border-white/5">
             <div className="relative z-10">
               <div className="flex items-center gap-3 mb-6 text-blue-400">
                  <UserCheck size={22} />
                  <span className="text-[10px] font-black uppercase tracking-widest">Master Orchestrator</span>
               </div>
               <p className="text-xs text-slate-400 leading-relaxed italic mb-8">"Toda modificación queda auditada bajo el protocolo de integridad Malas Influencias Agencia."</p>
               <div className="flex items-center gap-3 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-black/20 p-3 rounded-xl border border-white/5">
                  <Fingerprint size={16} /> ID-PRO-2024-MX
               </div>
             </div>
             <Database size={200} className="absolute -bottom-16 -right-16 text-white/5 pointer-events-none" />
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="flex justify-between items-center px-4 mb-2">
            <h3 className="font-black text-slate-400 flex items-center gap-2 uppercase text-[10px] tracking-[0.2em]">
              <Briefcase size={18} className="text-blue-500" /> Directorio de Activos Roster
            </h3>
            {!isLocked && <p className="text-[10px] text-blue-400 font-black uppercase animate-pulse tracking-widest">Modo Maestro</p>}
          </div>

          {artists.map(artist => (
            <div key={artist.id} className={`glass p-10 rounded-[32px] transition-all border border-white/5 ${!isLocked ? 'ring-2 ring-blue-500/20 bg-blue-500/5' : ''}`}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
                <div className="md:col-span-8 space-y-8">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-blue-600 rounded-[22px] flex items-center justify-center font-black text-2xl text-white shadow-xl shadow-blue-600/20">
                      {artist.name[0]}
                    </div>
                    <div>
                      {!isLocked ? (
                        <div className="space-y-2">
                          <input className="font-black text-slate-100 text-2xl bg-white/5 p-2 rounded-xl border border-blue-500/30 outline-none" value={artist.name} onChange={e => updateArtist(artist.id, 'name', e.target.value)} />
                          <input className="block text-[10px] text-blue-400 font-black uppercase tracking-widest bg-transparent outline-none ml-2" value={artist.genre} onChange={e => updateArtist(artist.id, 'genre', e.target.value)} />
                        </div>
                      ) : (
                        <>
                          <h4 className="font-black text-slate-100 text-2xl tracking-tighter">{artist.name}</h4>
                          <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mt-1">{artist.genre} • FASE {artist.phase}</p>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                      <div className="flex items-center gap-2 mb-4 text-slate-500">
                        <History size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Resumen de Trayectoria</span>
                      </div>
                      {!isLocked ? (
                        <textarea className="w-full text-xs p-4 bg-white/5 border border-white/10 rounded-2xl h-40 leading-relaxed text-slate-300" value={artist.history} onChange={e => updateArtist(artist.id, 'history', e.target.value)} />
                      ) : (
                        <p className="text-xs text-slate-400 leading-relaxed line-clamp-6 opacity-80">{artist.history}</p>
                      )}
                    </div>
                    <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                      <div className="flex items-center gap-2 mb-4 text-slate-500">
                        <Target size={16} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Gobernanza Estratégica</span>
                      </div>
                      {!isLocked ? (
                        <textarea className="w-full text-xs p-4 bg-white/5 border border-white/10 rounded-2xl h-40 leading-relaxed text-slate-300" value={artist.strategicGoal} onChange={e => updateArtist(artist.id, 'strategicGoal', e.target.value)} />
                      ) : (
                        <p className="text-xs text-slate-100 font-medium leading-relaxed italic line-clamp-6">"{artist.strategicGoal}"</p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 bg-black/20 p-8 rounded-[32px] border border-white/5 space-y-8 h-fit">
                  <div>
                    <h5 className="text-[10px] text-slate-500 font-black uppercase tracking-widest mb-5 flex items-center justify-between">
                      Activos Digitales <FileIcon size={14} />
                    </h5>
                    <DocumentList documents={artist.documents} target="artist" artistId={artist.id} />
                  </div>

                  <div className="pt-8 border-t border-white/10">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-5">
                      <LinkIcon size={16} /> Enlaces Externos
                    </div>
                    {!isLocked ? (
                      <input className="w-full text-[10px] bg-white/5 p-3 border border-white/10 rounded-xl text-blue-400 font-bold" value={artist.epkLink} onChange={e => updateArtist(artist.id, 'epkLink', e.target.value)} placeholder="Link EPK" />
                    ) : (
                      <a href={artist.epkLink} target="_blank" rel="noreferrer" className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 text-[10px] text-blue-400 font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                        EPK Corporativo <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DatabaseMaster;
