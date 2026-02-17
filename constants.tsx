
import React from 'react';
import { Artist, CareerPhase, RiskLevel, AgencyProfile, AppMode, CalendarEvent, EventType, EventStatus } from './types';
import { 
  Users, 
  DollarSign, 
  FileText, 
  Megaphone, 
  BarChart3, 
  Calendar, 
  LayoutDashboard,
  UserCircle,
  Database,
  Briefcase,
  Mic,
  ShieldCheck
} from 'lucide-react';

export const INITIAL_AGENCY: AgencyProfile = {
  legalName: 'Malas Influencias Agencia',
  taxId: 'PMG-2024-MX',
  type: 'Agencia Boutique',
  territory: 'Latinoamérica / España',
  capacity: 10,
  commission: 20,
  is360: true,
  mode: AppMode.PRO,
  philosophy: 'Gobernanza artística basada en datos y protección de carrera a largo plazo.',
  documents: [
    { id: 'doc-a1', name: 'Constitucion_Legal.pdf', type: 'application/pdf', uploadDate: '2024-01-10', size: '2.4MB' }
  ]
};

export const MOCK_ARTISTS: Artist[] = [
  {
    id: '1',
    name: 'Luna Veloz',
    phase: CareerPhase.GROWTH,
    financialHealth: 'positive',
    visibility: 75,
    priority: 'high',
    contractRisk: RiskLevel.LOW,
    genre: 'Synth Pop',
    status: 'active',
    nextShow: '2024-06-15',
    history: 'Proyecto solista nacido en CDMX en 2021. 2 EPs editados con éxito en plataformas.',
    strategicGoal: 'Consolidar mercado en ciudades secundarias de México y preparar gira por España.',
    epkLink: 'https://pomi.pro/luna-veloz-epk',
    technicalRiderLevel: 'Full Backline + In-Ears',
    contractDurationMonths: 24,
    members: ['Luna Veloz', 'Damián (Sintetizadores)'],
    socialStats: {
      spotifyListeners: 125000,
      instagramFollowers: 45000,
      tiktokFollowers: 82000,
      youtubeSubscribers: 12000,
      engagementRate: 5.8
    },
    documents: [
      { id: 'doc-1-1', name: 'Contrato_Representacion_2024.pdf', type: 'application/pdf', uploadDate: '2024-02-15', size: '1.2MB' },
      { id: 'doc-1-2', name: 'Rider_Tecnico_V3.pdf', type: 'application/pdf', uploadDate: '2024-03-01', size: '0.8MB' }
    ]
  },
  {
    id: '2',
    name: 'Los Ecos del Norte',
    phase: CareerPhase.ESTABLISHED,
    financialHealth: 'neutral',
    visibility: 60,
    priority: 'medium',
    contractRisk: RiskLevel.MEDIUM,
    genre: 'Regional Alternativo',
    status: 'active',
    nextShow: '2024-07-02',
    history: 'Banda con 10 años de trayectoria. Muy fuertes en el norte de México y sur de USA.',
    strategicGoal: 'Optimizar márgenes operativos de gira y renovación de contratos de distribución.',
    epkLink: 'https://pomi.pro/ecos-norte-epk',
    technicalRiderLevel: 'Show Completo (Iluminación + Video)',
    contractDurationMonths: 36,
    members: ['Beto', 'Pancho', 'Lupe', 'Kike'],
    socialStats: {
      spotifyListeners: 850000,
      instagramFollowers: 120000,
      tiktokFollowers: 25000,
      youtubeSubscribers: 98000,
      engagementRate: 3.2
    },
    documents: [
      { id: 'doc-2-1', name: 'Contrato_Tour_USA.pdf', type: 'application/pdf', uploadDate: '2023-11-20', size: '3.1MB' }
    ]
  },
  {
    id: '3',
    name: 'Neon Samurai',
    phase: CareerPhase.EMERGING,
    financialHealth: 'negative',
    visibility: 30,
    priority: 'high',
    contractRisk: RiskLevel.HIGH,
    genre: 'Electronic / Rock',
    status: 'negotiation',
    nextShow: '2024-08-10',
    history: 'Banda emergente con sonido disruptivo. Recién firmados por la agencia.',
    strategicGoal: 'Posicionamiento en festivales clase B para generar credibilidad (showcase mode).',
    epkLink: 'https://pomi.pro/neon-samurai-epk',
    technicalRiderLevel: 'Básico (Solo Backline)',
    contractDurationMonths: 12,
    members: ['Kenji', 'Satoru'],
    socialStats: {
      spotifyListeners: 12000,
      instagramFollowers: 8500,
      tiktokFollowers: 15000,
      youtubeSubscribers: 2500,
      engagementRate: 8.4
    },
    documents: []
  }
];

export const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: 'ev-1',
    title: 'Show Case: Luna Veloz',
    type: EventType.ARTISTIC,
    artistId: '1',
    responsible: 'Manager General',
    startDate: '2024-06-15T21:00:00',
    location: 'Bajo Circuito, CDMX',
    status: EventStatus.CONFIRMED,
    isCritical: true,
    notes: 'Requiere validación de rider técnico final.'
  },
  {
    id: 'ev-2',
    title: 'Gira Norte: Los Ecos',
    type: EventType.TOUR,
    artistId: '2',
    responsible: 'Operations Agent',
    startDate: '2024-07-02T10:00:00',
    location: 'Monterrey - Saltillo',
    status: EventStatus.PROGRAMMED,
    notes: 'Logística de transporte confirmada.'
  },
  {
    id: 'ev-3',
    title: 'Lanzamiento Single "Neon"',
    type: EventType.MARKETING,
    artistId: '3',
    responsible: 'Marketing Lead',
    startDate: '2024-08-01T00:00:00',
    status: EventStatus.PENDING,
    isCritical: true,
    notes: 'Coordinar con Amazon Merch para drop simultáneo.'
  },
  {
    id: 'ev-4',
    title: 'Reunión de Roster Q3',
    type: EventType.MEETING,
    artistId: '1',
    responsible: 'Agencia Admin',
    startDate: '2024-06-20T11:00:00',
    location: 'Oficinas Malas Influencias',
    status: EventStatus.PROGRAMMED
  },
  {
    id: 'ev-5',
    title: 'Vencimiento Contrato Los Ecos',
    type: EventType.LEGAL,
    artistId: '2',
    responsible: 'Legal Agent',
    startDate: '2024-08-15T23:59:59',
    status: EventStatus.PENDING,
    isCritical: true,
    notes: 'Revisar cláusulas de renovación inmediata.'
  }
];

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'profile', label: 'Perfil', icon: <Briefcase size={20} /> },
  { id: 'artists', label: 'Roster', icon: <UserCircle size={20} /> },
  { id: 'finances', label: 'Finanzas', icon: <DollarSign size={20} /> },
  { id: 'legal', label: 'Legal', icon: <FileText size={20} /> },
  { id: 'marketing', label: 'Marketing', icon: <Megaphone size={20} /> },
  { id: 'operations', label: 'Agenda', icon: <Calendar size={20} /> },
  { id: 'database', label: 'Data Master', icon: <Database size={20} /> },
  { id: 'analysis', label: 'Análisis', icon: <BarChart3 size={20} /> },
];
