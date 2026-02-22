export type ScamType = 
  | 'phishing'
  | 'investment'
  | 'impersonation'
  | 'romance'
  | 'tech-support'
  | 'lottery'
  | 'loan'
  | 'package-delivery'
  | 'job-scam'
  | 'safe';

export type ManipulationTactic = 
  | 'urgency'
  | 'authority'
  | 'fear'
  | 'greed'
  | 'trust'
  | 'curiosity';

export interface RedFlag {
  text: string;
  severity: 'high' | 'medium' | 'low';
}

export interface AnalysisResult {
  scamType: ScamType;
  riskScore: number;
  tactics: ManipulationTactic[];
  redFlags: RedFlag[];
  explanation: string;
  safetyGuidance: string[];
  originalMessage: string;
  timestamp: Date;
}

export interface CommunityReport {
  id: string;
  scamType: ScamType;
  district: string;
  timestamp: Date;
  riskScore: number;
}

export interface ThreatTrend {
  scamType: ScamType;
  count: number;
  avgRiskScore: number;
  districts: string[];
}
