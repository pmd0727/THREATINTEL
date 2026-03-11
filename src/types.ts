
export interface ThreatActor {
  id: string;
  name: string;
  aliases: string[];
  origin: string;
  background: string;
  targetSectors: string[];
  techniques: string[];
  motivation: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
}

export interface IOC {
  id: string;
  type: 'IP' | 'Domain' | 'Hash';
  value: string;
  threatType: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  description: string;
  socAction: string;
  lastSeen: string;
}

export interface ThreatTrend {
  id: string;
  title: string;
  category: 'Ransomware' | 'Phishing' | 'Supply Chain' | 'Zero-Day' | 'Malware';
  description: string;
  impact: string;
  trend: 'Increasing' | 'Stable' | 'Decreasing';
  recommendations: string[];
}

export interface Recommendation {
  id: string;
  category: string;
  action: string;
  priority: 'P0' | 'P1' | 'P2';
  status: 'Open' | 'In Progress' | 'Resolved';
}
