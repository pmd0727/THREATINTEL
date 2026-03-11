import { ThreatActor, IOC, ThreatTrend } from './types';

export const THREAT_ACTORS: ThreatActor[] = [
  {
    id: '1',
    name: 'APT28 (Fancy Bear)',
    aliases: ['Pawn Storm', 'Sofacy Group'],
    origin: 'Russia',
    background: 'A highly sophisticated threat group active since at least the mid-2000s, often associated with Russian military intelligence (GRU).',
    targetSectors: ['Government', 'Military', 'Energy', 'Media'],
    techniques: ['Spear-phishing', 'Zero-day exploits', 'Credential harvesting', 'Custom malware (X-Agent)'],
    motivation: 'Espionage / Political Influence',
    riskLevel: 'Critical'
  },
  {
    id: '2',
    name: 'Lazarus Group',
    aliases: ['Hidden Cobra', 'Guardians of Peace'],
    origin: 'North Korea',
    background: 'State-sponsored group known for high-profile financial heists and destructive attacks.',
    targetSectors: ['Finance', 'Cryptocurrency', 'Government', 'Entertainment'],
    techniques: ['Custom backdoors', 'Wiper malware', 'Social engineering via LinkedIn', 'Supply chain attacks'],
    motivation: 'Financial Gain / Sabotage',
    riskLevel: 'Critical'
  },
  {
    id: '3',
    name: 'Wizard Spider',
    aliases: ['UNC1878'],
    origin: 'Eastern Europe',
    background: 'A financially motivated criminal group behind the Ryuk and Conti ransomware operations.',
    targetSectors: ['Healthcare', 'Education', 'Manufacturing', 'Logistics'],
    techniques: ['TrickBot deployment', 'Cobalt Strike', 'Big Game Hunting (Ransomware)', 'Data Exfiltration'],
    motivation: 'Financial Gain',
    riskLevel: 'High'
  },
  {
    id: '4',
    name: 'APT41 (Double Dragon)',
    aliases: ['Barium', 'Winnti'],
    origin: 'China',
    background: 'A prolific group that conducts both state-sponsored espionage and financially motivated cybercrime.',
    targetSectors: ['Technology', 'Healthcare', 'Gaming', 'Telecommunications'],
    techniques: ['Supply chain compromise', 'Software signed with stolen certificates', 'SQL injection', 'Spear-phishing'],
    motivation: 'Espionage / Financial Gain',
    riskLevel: 'High'
  }
];

export const IOC_DATA: IOC[] = [
  {
    id: '1',
    type: 'IP',
    value: '185.175.56.21',
    threatType: 'C2 Server',
    severity: 'High',
    description: 'Associated with Cobalt Strike beaconing activity observed in recent phishing campaigns.',
    socAction: 'Block IP at perimeter firewall and search proxy logs for outbound connections.',
    lastSeen: '2024-03-10'
  },
  {
    id: '2',
    type: 'Domain',
    value: 'secure-login-update.com',
    threatType: 'Phishing',
    severity: 'Medium',
    description: 'Credential harvesting domain mimicking a popular cloud service provider.',
    socAction: 'Sinkhole domain and reset credentials for any users who visited the site.',
    lastSeen: '2024-03-09'
  },
  {
    id: '3',
    type: 'Hash',
    value: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    threatType: 'Ransomware',
    severity: 'Critical',
    description: 'SHA-256 hash for a new variant of LockBit ransomware payload.',
    socAction: 'Blacklist hash in EDR and perform full scan on any endpoint where the file was detected.',
    lastSeen: '2024-03-11'
  },
  {
    id: '4',
    type: 'IP',
    value: '91.214.124.189',
    threatType: 'Brute Force',
    severity: 'Low',
    description: 'Source of repeated SSH brute force attempts against public-facing servers.',
    socAction: 'Enable rate limiting and temporary IP blocking for failed login attempts.',
    lastSeen: '2024-03-10'
  }
];

export const THREAT_TRENDS: ThreatTrend[] = [
  {
    id: '1',
    title: 'Ransomware-as-a-Service (RaaS) Proliferation',
    category: 'Ransomware',
    description: 'The shift towards affiliate models where developers provide ransomware to less technical attackers for a cut of the profit.',
    impact: 'Increased volume of attacks across all sectors, particularly targeting small to medium businesses.',
    trend: 'Increasing',
    recommendations: ['Implement offline backups', 'Enable Multi-Factor Authentication (MFA)', 'Conduct regular incident response drills']
  },
  {
    id: '2',
    title: 'AI-Enhanced Phishing Campaigns',
    category: 'Phishing',
    description: 'Attackers using LLMs to generate highly convincing, grammatically correct phishing emails in multiple languages.',
    impact: 'Higher success rates for social engineering attacks, bypassing traditional email filters.',
    trend: 'Increasing',
    recommendations: ['User awareness training', 'Implement DMARC/SPF/DKIM', 'Use advanced email security gateways']
  },
  {
    id: '3',
    title: 'Software Supply Chain Attacks',
    category: 'Supply Chain',
    description: 'Compromising third-party libraries or software update mechanisms to distribute malware to a wide user base.',
    impact: 'Massive downstream impact, often affecting thousands of organizations through a single breach.',
    trend: 'Stable',
    recommendations: ['Software Bill of Materials (SBOM) tracking', 'Vulnerability scanning of dependencies', 'Zero Trust architecture']
  }
];
