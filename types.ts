
export enum AppMode {
  BASIC = 'BASIC',
  PRO = 'PRO'
}

export enum UIMode {
  FRIENDLY = 'FRIENDLY',
  PROFESSIONAL = 'PROFESSIONAL',
  ADVANCED = 'ADVANCED'
}

export enum CareerPhase {
  EMERGING = 1,
  GROWTH = 2,
  ESTABLISHED = 3,
  LEGEND = 4
}

export enum RiskLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export enum EventType {
  ARTISTIC = 'ARTISTIC',
  TOUR = 'TOUR',
  MARKETING = 'MARKETING',
  LEGAL = 'LEGAL',
  MEETING = 'MEETING'
}

export enum EventStatus {
  PROGRAMMED = 'PROGRAMMED',
  ONGOING = 'ONGOING',
  CONFIRMED = 'CONFIRMED',
  PENDING = 'PENDING',
  CANCELED = 'CANCELED'
}

export interface CalendarEvent {
  id: string;
  title: string;
  type: EventType;
  artistId: string;
  responsible: string;
  startDate: string;
  endDate?: string;
  location?: string;
  status: EventStatus;
  notes?: string;
  isCritical?: boolean;
}

export interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
}

export interface SocialStats {
  spotifyListeners: number;
  instagramFollowers: number;
  tiktokFollowers: number;
  youtubeSubscribers: number;
  engagementRate: number;
  spotifyMonthlyListeners?: number;
}

export interface Artist {
  id: string;
  name: string;
  phase: CareerPhase;
  financialHealth: 'positive' | 'neutral' | 'negative';
  visibility: number; // 0-100
  priority: 'low' | 'medium' | 'high';
  contractRisk: RiskLevel;
  genre: string;
  status: 'active' | 'paused' | 'negotiation';
  nextShow?: string;
  history: string;
  strategicGoal: string;
  epkLink: string;
  technicalRiderLevel: string;
  contractDurationMonths: number;
  socialStats?: SocialStats;
  documents?: Document[];
  members?: string[];
}

export interface AgencyProfile {
  legalName: string;
  taxId: string;
  type: string;
  territory: string;
  capacity: number;
  commission: number;
  is360: boolean;
  mode: AppMode;
  philosophy: string;
  documents?: Document[];
  bannerImage?: string;
  logoImage?: string;
}

export interface FestivalCall {
  id: string;
  name: string;
  organizer: string;
  type: 'Private' | 'Governmental' | 'Municipal' | 'International';
  deadline: string;
  territory: string;
  status: 'Open' | 'Closed' | 'Upcoming';
  relevance: number; // 1-5
}

export interface IndustryOffice {
  id: string;
  name: string;
  region: string;
  contactType: 'Primary' | 'Secondary';
  focus: string;
  reputation: number;
}

export interface MerchProduct {
  id: string;
  artistId: string;
  name: string;
  type: string;
  status: 'Active' | 'Paused';
  platform: string;
  agencyApproved: boolean;
  managerApproved: boolean;
}
