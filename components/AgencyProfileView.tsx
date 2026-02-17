
import React, { useState, useRef } from 'react';
import { AgencyProfile, AppMode } from '../types';
import { 
  Briefcase, 
  MapPin, 
  Globe, 
  ShieldCheck, 
  Edit3, 
  Save, 
  X, 
  CheckCircle2, 
  BarChart, 
  Target, 
  Building2,
  Users,
  Percent,
  Award,
  Camera,
  Smartphone,
  Fingerprint,
  Lock,
  Unlock,
  Image as ImageIcon
} from 'lucide-react';

interface AgencyProfileViewProps {
  agency: AgencyProfile;
  onUpdate: (updated: AgencyProfile) => void;
}

const AgencyProfileView: React.FC<AgencyProfileViewProps> = ({ agency: initialAgency, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isLocked, setIsLocked] = useState(true);
  const [show2FA, setShow2FA] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  const [agency, setAgency] = useState<AgencyProfile>(initialAgency);
  const [showSuccess, setShowSuccess] = useState(false);

  const bannerInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleRequestEdit = () => {
    if (isLocked) {
      setShow2FA(true);
    } else {
      setIsEditing(true);
    }
  };

  const verify2FA = () => {
    // Simulated master key for governance unlock
    if (verificationCode === '123456') {
      setIsLocked(false);
      setShow2FA(false);
      setIsEditing(true);
      setVerificationCode('');
    } else {
      alert('Código Maestro incorrecto. Use 123456.');
    }
  };

  const handleSave = () => {
    onUpdate(agency);
    setIsEditing(false);
    setIsLocked(true); // Auto-lock after save for maximum governance
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, target: 'banner' | 'logo') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        if (target === 'banner') {
          setAgency({ ...agency, bannerImage: result });
        } else {
          setAgency({ ...agency, logoImage: result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const stats = [
    { label: 'Artistas en Roster', value: '12', icon: <Users size={16}/> },
    { label: 'Tasa de Éxito', value: '94%', icon: <Award size={16}/> },
    { label: 'Proyectos 360', value: '08', icon: <Building2 size={16}/> },
  ];

  if (show2FA) {
    return (
      <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-[200] flex items-center justify-center p-4">
        <div className="glass rounded-[40px] shadow-2xl max-w-md w-full p-10 text-center animate-in zoom-in duration-300 border-white/10">
          <div className="w-20 h-20 bg-blue-600 rounded-[28px] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-blue-600/30">
            <Smartphone size={36} className="text-white" />
          </div>
          <h3 className="text-2xl font-black text-slate-100 mb-3 tracking-tight">Acceso de Gobernanza</h3>
          <p className="text-sm text-slate-400 mb-10 leading-relaxed px-4">
            Valide su identidad para modificar el Perfil Maestro de la Agencia.
          </p>
          <div className="space-y-6">
            <input 
              type="text" 
              maxLength={6}
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="· · · · · ·"
              className="w-full text-center text-4xl tracking-[0.6em] font-mono py-6 bg-white/5 border border-white/10 rounded-[24px] focus:border-blue-500 outline-none transition-all shadow-inner text-slate-100"
            />
            <button 
              onClick={verify2FA}
              className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20"
            >
              Confirmar Manager
            </button>
            <button 
              onClick={() => setShow2FA(false)}
              className="w-full text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] hover:text-slate-300 transition-colors"
            >
              Cancelar Auditoría
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <input type="file" ref={bannerInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'banner')} />
      <input type="file" ref={logoInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'logo')} />

      {/* Banner / Header Section */}
      <div className="relative glass rounded-[40px] overflow-hidden border-white/5 shadow-2xl">
        <div className={`h-48 md:h-64 relative group transition-all duration-700 ${!agency.bannerImage ? 'bg-gradient-to-r from-blue-900 via-blue-800 to-slate-900' : ''}`}>
           {agency.bannerImage && <img src={agency.bannerImage} className="w-full h-full object-cover" alt="Banner" />}
           <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
           
           {isEditing && (
             <button 
               onClick={() => bannerInputRef.current?.click()}
               className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 cursor-pointer"
             >
                <ImageIcon size={32} className="text-white mb-2" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white">Cambiar Portada Master</span>
             </button>
           )}

           <div className="absolute -bottom-14 left-8 md:left-12 z-30">
              <div className={`w-28 h-28 md:w-36 md:h-36 bg-[#0B1020] rounded-[36px] md:rounded-[48px] border-4 border-[#0B1020] shadow-2xl flex items-center justify-center overflow-hidden relative group/logo ${isEditing ? 'cursor-pointer' : ''}`}>
                {agency.logoImage ? (
                  <img src={agency.logoImage} className="w-full h-full object-cover" alt="Logo" />
                ) : (
                  <div className="w-full h-full bg-blue-600 flex items-center justify-center text-white text-3xl md:text-5xl font-black">
                    {agency.legalName[0]}
                  </div>
                )}
                {isEditing && (
                  <div 
                    onClick={() => logoInputRef.current?.click()}
                    className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center opacity-0 group-hover/logo:opacity-100 transition-opacity"
                  >
                    <Camera size={24} className="text-white mb-1" />
                    <span className="text-[8px] font-black text-white uppercase tracking-widest">Logo</span>
                  </div>
                )}
              </div>
           </div>
        </div>
        
        <div className="pt-20 md:pt-24 px-8 md:px-12 pb-12">
           <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
              <div className="flex-1 space-y-4">
                 {isEditing ? (
                    <div className="space-y-4 w-full">
                       <div className="space-y-2">
                          <label className="text-[9px] font-black uppercase text-slate-500 tracking-widest ml-1">Nombre Legal de la Agencia</label>
                          <input 
                            type="text" 
                            className="w-full bg-white/5 border border-blue-500/30 rounded-2xl p-4 text-2xl md:text-3xl font-black text-slate-100 outline-none focus:border-blue-500 transition-all shadow-inner"
                            value={agency.legalName}
                            onChange={e => setAgency({...agency, legalName: e.target.value})}
                          />
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                             <label className="text-[9px] font-black uppercase text-slate-500 tracking-widest ml-1">Modelo de Negocio</label>
                             <input 
                               type="text" 
                               className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs font-bold text-slate-300 outline-none"
                               value={agency.type}
                               onChange={e => setAgency({...agency, type: e.target.value})}
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[9px] font-black uppercase text-slate-500 tracking-widest ml-1">Territorio Master</label>
                             <input 
                               type="text" 
                               className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-xs font-bold text-slate-300 outline-none"
                               value={agency.territory}
                               onChange={e => setAgency({...agency, territory: e.target.value})}
                             />
                          </div>
                       </div>
                    </div>
                 ) : (
                    <div>
                       <h2 className="text-3xl md:text-5xl font-black text-slate-100 tracking-tighter flex items-center gap-4">
                          {agency.legalName} <ShieldCheck className="text-blue-500" size={32}/>
                       </h2>
                       <div className="flex flex-wrap items-center gap-6 mt-4">
                          <p className="text-blue-400 font-black uppercase text-[10px] md:text-xs tracking-[0.2em] flex items-center gap-2">
                             {agency.type}
                          </p>
                          <div className="w-1.5 h-1.5 bg-slate-700 rounded-full" />
                          <p className="text-slate-400 font-black uppercase text-[10px] md:text-xs tracking-[0.2em] flex items-center gap-2">
                             {agency.territory} <Globe size={14}/>
                          </p>
                       </div>
                    </div>
                 )}
              </div>
              
              <div className="flex flex-col gap-4">
                 {isEditing ? (
                    <div className="flex gap-3">
                      <button 
                        onClick={() => { setIsEditing(false); setIsLocked(true); }} 
                        className="px-6 py-4 bg-white/5 text-slate-400 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
                      >
                        <X size={16}/> Cancelar
                      </button>
                      <button 
                        onClick={handleSave} 
                        className="px-10 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-2xl shadow-blue-600/30 hover:bg-blue-700 transition-all flex items-center gap-3"
                      >
                        <Save size={18}/> Guardar Cambios
                      </button>
                    </div>
                 ) : (
                    <button 
                      onClick={handleRequestEdit} 
                      className="px-10 py-4 bg-white/5 text-slate-100 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-3 group"
                    >
                      {isLocked ? <Lock size={18} className="text-slate-500 group-hover:text-blue-500" /> : <Unlock size={18} className="text-blue-500" />}
                      {isLocked ? 'Editar Perfil Master' : 'Entrar en Edición'}
                    </button>
                 )}
              </div>
           </div>

           {showSuccess && (
              <div className="mt-8 p-5 bg-green-500/10 border border-green-500/20 rounded-3xl flex items-center gap-4 text-green-400 text-xs font-black uppercase tracking-widest animate-in slide-in-from-bottom">
                <CheckCircle2 size={20}/> Gobernanza Sincronizada: Perfil Maestro Actualizado.
              </div>
           )}
        </div>
      </div>

      {!isLocked && isEditing && (
        <div className="bg-blue-600/10 border border-blue-500/20 p-6 rounded-[32px] flex items-center justify-between shadow-2xl animate-in slide-in-from-top">
           <div className="flex items-center gap-6">
              <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-xl">
                 <Fingerprint size={28} />
              </div>
              <div>
                 <p className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-400">Sesión de Edición Autorizada</p>
                 <p className="text-xs text-slate-400 mt-1 font-bold">Modificando estructura core de Malas Influencias Agencia.</p>
              </div>
           </div>
           <div className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em]">ADMIN_ACTIVE: PRO_MODE</div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Columna Izquierda: Información Estructural */}
        <div className="lg:col-span-2 space-y-10">
           <div className="glass p-10 md:p-12 rounded-[48px] border-white/5">
              <h3 className="font-black text-slate-400 uppercase text-[10px] tracking-[0.4em] mb-10 flex items-center gap-4 border-b border-white/5 pb-6">
                 <Target size={20} className="text-blue-500"/> Filosofía Estratégica
              </h3>
              {isEditing ? (
                 <textarea 
                  className="w-full h-56 bg-white/5 border border-white/10 rounded-[32px] p-8 text-slate-100 text-sm leading-relaxed outline-none focus:border-blue-500 transition-all font-medium shadow-inner"
                  value={agency.philosophy}
                  onChange={e => setAgency({...agency, philosophy: e.target.value})}
                  placeholder="Defina la misión y visión estratégica de la agencia..."
                 />
              ) : (
                 <p className="text-slate-300 text-lg leading-relaxed italic opacity-80 font-medium px-4">
                    "{agency.philosophy}"
                 </p>
              )}
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="glass p-10 rounded-[40px] border-white/5">
                 <h4 className="font-black text-slate-500 text-[10px] uppercase tracking-widest mb-8">Modelo de Comisión</h4>
                 <div className="space-y-6">
                    <div className="flex flex-col gap-3 p-5 bg-white/5 rounded-3xl border border-white/5">
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-tight">Comisión Estándar</span>
                       {isEditing ? (
                         <div className="flex items-center gap-4">
                            <input 
                              type="number" 
                              className="w-full bg-white/10 border border-blue-500/20 rounded-xl p-3 text-xl font-black text-slate-100 outline-none"
                              value={agency.commission}
                              onChange={e => setAgency({...agency, commission: parseInt(e.target.value)})}
                            />
                            <Percent size={20} className="text-slate-500" />
                         </div>
                       ) : (
                         <span className="text-2xl font-black text-slate-100">{agency.commission}%</span>
                       )}
                    </div>
                    <div className="flex justify-between items-center p-6 bg-white/5 rounded-3xl border border-white/5">
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-tight">Estructura 360°</span>
                       {isEditing ? (
                         <button 
                           onClick={() => setAgency({...agency, is360: !agency.is360})}
                           className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${agency.is360 ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-700 text-slate-400'}`}
                         >
                           {agency.is360 ? 'Activa' : 'Inactiva'}
                         </button>
                       ) : (
                         <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${agency.is360 ? 'text-blue-500' : 'text-slate-500'}`}>
                            {agency.is360 ? 'Habilitada' : 'No Habilitada'}
                         </span>
                       )}
                    </div>
                 </div>
              </div>
              <div className="glass p-10 rounded-[40px] border-white/5">
                 <h4 className="font-black text-slate-500 text-[10px] uppercase tracking-widest mb-8">Capacidad & Gobernanza</h4>
                 <div className="space-y-6">
                    <div className="flex flex-col gap-3 p-5 bg-white/5 rounded-3xl border border-white/5">
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-tight">Límite de Roster</span>
                       {isEditing ? (
                         <input 
                            type="number" 
                            className="w-full bg-white/10 border border-blue-500/20 rounded-xl p-3 text-xl font-black text-slate-100 outline-none"
                            value={agency.capacity}
                            onChange={e => setAgency({...agency, capacity: parseInt(e.target.value)})}
                          />
                       ) : (
                         <span className="text-2xl font-black text-slate-100">{agency.capacity} Artistas</span>
                       )}
                    </div>
                    <div className="flex justify-between items-center p-6 bg-white/5 rounded-3xl border border-white/5">
                       <span className="text-[10px] font-black text-slate-500 uppercase tracking-tight">Modo Maestro</span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">
                          {agency.mode}
                       </span>
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Columna Derecha: Datos Fiscales y KPIs */}
        <div className="space-y-10">
           <div className="glass p-10 rounded-[48px] border-white/5">
              <h3 className="font-black text-slate-400 uppercase text-[10px] tracking-[0.4em] mb-10">Información Legal</h3>
              <div className="space-y-8">
                 <div className="p-6 bg-white/5 rounded-[32px] border border-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">RFC / Tax ID Maestro</p>
                    {isEditing ? (
                       <input 
                        className="w-full bg-white/5 p-4 rounded-xl border border-white/10 text-sm font-black text-slate-100 outline-none shadow-inner" 
                        value={agency.taxId} 
                        onChange={e => setAgency({...agency, taxId: e.target.value})}
                       />
                    ) : (
                       <p className="text-sm font-black text-slate-100 tracking-tight">{agency.taxId}</p>
                    )}
                 </div>
                 <div className="p-6 bg-slate-900/60 rounded-[32px] border border-white/5">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-3">Validación de Datos</p>
                    <div className="flex items-center gap-3">
                       <ShieldCheck size={20} className="text-blue-500" />
                       <span className="text-xs font-bold text-slate-300">Biometría 2FA Activa</span>
                    </div>
                 </div>
              </div>
           </div>

           <div className="bg-slate-900 p-10 rounded-[48px] shadow-2xl relative overflow-hidden border border-white/5 text-white">
              <div className="relative z-10">
                 <h4 className="font-black text-[10px] uppercase tracking-[0.4em] mb-10 flex items-center gap-3 opacity-60">
                    <BarChart size={18}/> Métricas de Impacto
                 </h4>
                 <div className="space-y-8">
                    {stats.map((s, i) => (
                       <div key={i} className="flex justify-between items-center group">
                          <div className="flex items-center gap-4">
                             <div className="p-3 bg-white/5 rounded-2xl group-hover:bg-blue-600 transition-colors shadow-lg">{s.icon}</div>
                             <span className="text-[10px] font-black uppercase tracking-widest opacity-60">{s.label}</span>
                          </div>
                          <span className="text-2xl font-black">{s.value}</span>
                       </div>
                    ))}
                 </div>
              </div>
              <Building2 size={240} className="absolute -bottom-24 -right-24 text-white/5 pointer-events-none" />
           </div>

           <div className="glass p-10 rounded-[48px] border-white/5 text-center flex flex-col items-center justify-center gap-4">
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.4em]">Estatus Institucional</p>
              <div className="inline-flex items-center gap-3 px-8 py-3 bg-blue-500/10 text-blue-400 rounded-[20px] border border-blue-500/20 text-[10px] font-black uppercase tracking-widest shadow-xl">
                 <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)] animate-pulse"/> Perfil Verificado
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AgencyProfileView;
