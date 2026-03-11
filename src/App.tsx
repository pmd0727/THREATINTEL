import React, { useState, useMemo } from 'react';
import { 
  Shield, 
  Search, 
  Activity, 
  Database, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  ChevronRight, 
  Info, 
  Globe, 
  Target, 
  Zap,
  LayoutDashboard,
  Users,
  FileSearch,
  BookOpen,
  ArrowUpRight,
  ArrowDownRight,
  Minus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { THREAT_ACTORS, IOC_DATA, THREAT_TRENDS } from './data';
import { ThreatActor, IOC, ThreatTrend } from './types';

/** Utility for Tailwind class merging */
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const Card = ({ children, className, id }: { children: React.ReactNode; className?: string; id?: string; key?: React.Key }) => (
  <div id={id} className={cn("bg-[#151619] border border-[#2A2B2E] rounded-xl overflow-hidden", className)}>
    {children}
  </div>
);

const Badge = ({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'high' | 'critical' | 'medium' | 'low' }) => {
  const variants = {
    default: "bg-[#2A2B2E] text-gray-300",
    critical: "bg-red-900/30 text-red-400 border border-red-800/50",
    high: "bg-orange-900/30 text-orange-400 border border-orange-800/50",
    medium: "bg-yellow-900/30 text-yellow-400 border border-yellow-800/50",
    low: "bg-blue-900/30 text-blue-400 border border-blue-800/50",
  };
  return (
    <span className={cn("px-2 py-0.5 rounded text-[10px] font-mono uppercase tracking-wider", variants[variant])}>
      {children}
    </span>
  );
};

// --- Modules ---

const Dashboard = () => {
  const severityData = [
    { name: 'Critical', value: 2, color: '#ef4444' },
    { name: 'High', value: 5, color: '#f97316' },
    { name: 'Medium', value: 8, color: '#eab308' },
    { name: 'Low', value: 12, color: '#3b82f6' },
  ];

  const trendData = [
    { name: 'Mon', threats: 45 },
    { name: 'Tue', threats: 52 },
    { name: 'Wed', threats: 48 },
    { name: 'Thu', threats: 61 },
    { name: 'Fri', threats: 55 },
    { name: 'Sat', threats: 32 },
    { name: 'Sun', threats: 28 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Threats', value: '128', icon: Activity, color: 'text-blue-400' },
          { label: 'Critical IOCs', value: '14', icon: AlertTriangle, color: 'text-red-400' },
          { label: 'Monitored Actors', value: '42', icon: Users, color: 'text-emerald-400' },
          { label: 'Risk Score', value: '72/100', icon: Zap, color: 'text-orange-400' },
        ].map((stat, i) => (
          <Card key={i} className="p-4 flex items-center space-x-4">
            <div className={cn("p-3 rounded-lg bg-white/5", stat.color)}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="text-[11px] font-mono text-gray-500 uppercase tracking-widest">{stat.label}</p>
              <p className="text-2xl font-semibold text-white">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400">Threat Activity (7 Days)</h3>
            <div className="flex items-center space-x-2 text-[10px] font-mono text-emerald-400">
              <ArrowUpRight size={12} />
              <span>+12% vs last week</span>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2A2B2E" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#525252" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#525252" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151619', border: '1px solid #2A2B2E', borderRadius: '8px', fontSize: '12px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="threats" 
                  stroke="#3b82f6" 
                  strokeWidth={2} 
                  dot={{ fill: '#3b82f6', r: 4 }} 
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-6">Risk Distribution</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={severityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {severityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#151619', border: '1px solid #2A2B2E', borderRadius: '8px', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {severityData.map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-400">{item.name}</span>
                </div>
                <span className="text-white font-mono">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

const ThreatActorResearch = () => {
  const [search, setSearch] = useState('');
  const [selectedActor, setSelectedActor] = useState<ThreatActor | null>(null);

  const filteredActors = THREAT_ACTORS.filter(actor => 
    actor.name.toLowerCase().includes(search.toLowerCase()) ||
    actor.aliases.some(a => a.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-1 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input 
            type="text" 
            placeholder="Search threat actors..." 
            className="w-full bg-[#151619] border border-[#2A2B2E] rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="space-y-2">
          {filteredActors.map(actor => (
            <button 
              key={actor.id}
              onClick={() => setSelectedActor(actor)}
              className={cn(
                "w-full text-left p-4 rounded-lg border transition-all",
                selectedActor?.id === actor.id 
                  ? "bg-blue-500/10 border-blue-500/50" 
                  : "bg-[#151619] border-[#2A2B2E] hover:border-gray-600"
              )}
            >
              <div className="flex justify-between items-start">
                <h4 className="font-medium text-white">{actor.name}</h4>
                <Badge variant={actor.riskLevel.toLowerCase() as any}>{actor.riskLevel}</Badge>
              </div>
              <p className="text-xs text-gray-500 mt-1">{actor.origin}</p>
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-2">
        <AnimatePresence mode="wait">
          {selectedActor ? (
            <motion.div
              key={selectedActor.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <Card className="p-8 space-y-8">
                <div className="flex justify-between items-start border-b border-[#2A2B2E] pb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-2">{selectedActor.name}</h2>
                    <div className="flex flex-wrap gap-2">
                      {selectedActor.aliases.map((alias, i) => (
                        <span key={i} className="text-[10px] font-mono text-gray-500 bg-white/5 px-2 py-0.5 rounded">
                          {alias}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Origin</p>
                    <div className="flex items-center space-x-2 text-white">
                      <Globe size={14} className="text-blue-400" />
                      <span>{selectedActor.origin}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <section>
                      <h4 className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
                        <Info size={14} />
                        <span>Background</span>
                      </h4>
                      <p className="text-sm text-gray-300 leading-relaxed">{selectedActor.background}</p>
                    </section>
                    <section>
                      <h4 className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
                        <Target size={14} />
                        <span>Target Sectors</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedActor.targetSectors.map((sector, i) => (
                          <span key={i} className="text-xs text-blue-400 bg-blue-400/10 px-3 py-1 rounded-full border border-blue-400/20">
                            {sector}
                          </span>
                        ))}
                      </div>
                    </section>
                  </div>

                  <div className="space-y-6">
                    <section>
                      <h4 className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
                        <Zap size={14} />
                        <span>Attack Techniques</span>
                      </h4>
                      <ul className="space-y-2">
                        {selectedActor.techniques.map((tech, i) => (
                          <li key={i} className="flex items-center space-x-2 text-sm text-gray-300">
                            <ChevronRight size={12} className="text-blue-500" />
                            <span>{tech}</span>
                          </li>
                        ))}
                      </ul>
                    </section>
                    <section>
                      <h4 className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
                        <Activity size={14} />
                        <span>Primary Motivation</span>
                      </h4>
                      <p className="text-sm text-gray-300">{selectedActor.motivation}</p>
                    </section>
                  </div>
                </div>
              </Card>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-500 border-2 border-dashed border-[#2A2B2E] rounded-xl p-12">
              <Users size={48} className="mb-4 opacity-20" />
              <p>Select a threat actor to view intelligence report</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const IOCAnalysis = () => {
  const [inputValue, setInputValue] = useState('');
  const [analysis, setAnalysis] = useState<IOC | null>(null);

  const handleAnalyze = () => {
    const found = IOC_DATA.find(i => i.value === inputValue.trim());
    if (found) {
      setAnalysis(found);
    } else {
      // Mock analysis for unknown IOCs
      setAnalysis({
        id: 'temp',
        type: inputValue.includes('.') ? (inputValue.match(/[a-z]/i) ? 'Domain' : 'IP') : 'Hash',
        value: inputValue,
        threatType: 'Unknown / Suspicious',
        severity: 'Medium',
        description: 'No direct match in threat database. Behavioral analysis suggests potential malicious intent based on entropy and registration patterns.',
        socAction: 'Monitor outbound traffic and sandbox any associated files.',
        lastSeen: 'N/A'
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-6">
        <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-4">IOC Analyzer</h3>
        <div className="flex space-x-2">
          <input 
            type="text" 
            placeholder="Enter IP, Domain, or File Hash (e.g., 185.175.56.21)" 
            className="flex-1 bg-[#0A0B0D] border border-[#2A2B2E] rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-blue-500 transition-colors font-mono"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button 
            onClick={handleAnalyze}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <Search size={18} />
            <span>Analyze</span>
          </button>
        </div>
        <div className="mt-4 flex space-x-4 text-[10px] font-mono text-gray-500">
          <span>Example IPs: 185.175.56.21, 91.214.124.189</span>
          <span>Example Domain: secure-login-update.com</span>
        </div>
      </Card>

      <AnimatePresence>
        {analysis && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6 border-l-4 border-l-blue-500">
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">IOC Type</p>
                <p className="text-xl font-bold text-white">{analysis.type}</p>
              </Card>
              <Card className="p-6 border-l-4 border-l-orange-500">
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Threat Type</p>
                <p className="text-xl font-bold text-white">{analysis.threatType}</p>
              </Card>
              <Card className={cn("p-6 border-l-4", 
                analysis.severity === 'Critical' ? 'border-l-red-600' : 
                analysis.severity === 'High' ? 'border-l-orange-500' : 'border-l-yellow-500'
              )}>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Severity</p>
                <p className="text-xl font-bold text-white">{analysis.severity}</p>
              </Card>
            </div>

            <Card className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h4 className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">
                    <Info size={14} />
                    <span>Intelligence Summary</span>
                  </h4>
                  <p className="text-sm text-gray-300 leading-relaxed bg-white/5 p-4 rounded-lg border border-white/5">
                    {analysis.description}
                  </p>
                  <div className="mt-6 flex items-center space-x-2 text-xs text-gray-500">
                    <Activity size={12} />
                    <span>Last observed in wild: {analysis.lastSeen}</span>
                  </div>
                </div>
                <div>
                  <h4 className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-gray-400 mb-4">
                    <Shield size={14} className="text-emerald-400" />
                    <span>SOC Defensive Action</span>
                  </h4>
                  <div className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-lg">
                    <p className="text-sm text-emerald-100 leading-relaxed">
                      {analysis.socAction}
                    </p>
                  </div>
                  <div className="mt-6 space-y-3">
                    <div className="flex items-center space-x-3 text-xs text-gray-400">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span>Automated blocking rule generated</span>
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-400">
                      <CheckCircle2 size={14} className="text-emerald-500" />
                      <span>SIEM correlation rule active</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const TrendAnalysis = () => {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {THREAT_TRENDS.map((trend) => (
          <Card key={trend.id} className="p-6 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <Badge variant="default">{trend.category}</Badge>
              <div className={cn(
                "flex items-center space-x-1 text-[10px] font-mono",
                trend.trend === 'Increasing' ? 'text-red-400' : 'text-emerald-400'
              )}>
                {trend.trend === 'Increasing' ? <ArrowUpRight size={12} /> : <Minus size={12} />}
                <span>{trend.trend}</span>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-3">{trend.title}</h3>
            <p className="text-sm text-gray-400 mb-6 flex-grow">{trend.description}</p>
            
            <div className="space-y-4 pt-6 border-t border-[#2A2B2E]">
              <div>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2">Organizational Impact</p>
                <p className="text-xs text-gray-300">{trend.impact}</p>
              </div>
              <div>
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2">Defensive Actions</p>
                <div className="space-y-1">
                  {trend.recommendations.map((rec, i) => (
                    <div key={i} className="flex items-center space-x-2 text-[11px] text-blue-400">
                      <div className="w-1 h-1 rounded-full bg-blue-400" />
                      <span>{rec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

const WorkflowGuide = () => {
  const steps = [
    {
      title: "Collection",
      desc: "Gathering raw data from internal logs, open-source intelligence (OSINT), and dark web monitoring.",
      icon: Database
    },
    {
      title: "Processing",
      desc: "Cleaning and normalizing data into usable formats (STIX/TAXII) for analysis tools.",
      icon: Activity
    },
    {
      title: "Analysis",
      desc: "Identifying patterns, attributing threats to actors, and assessing potential impact.",
      icon: FileSearch
    },
    {
      title: "Dissemination",
      desc: "Sharing actionable intelligence with SOC, incident response, and executive leadership.",
      icon: Globe
    }
  ];

  return (
    <div className="max-w-5xl mx-auto py-8">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-bold text-white mb-4 italic serif">Threat Intelligence Lifecycle</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          A systematic process used by analysts to turn raw data into actionable security intelligence.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#2A2B2E] to-transparent -translate-y-1/2" />
        {steps.map((step, i) => (
          <div key={i} className="relative z-10 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-[#151619] border-2 border-[#2A2B2E] flex items-center justify-center mb-6 shadow-xl">
              <step.icon size={24} className="text-blue-500" />
            </div>
            <h4 className="text-sm font-mono uppercase tracking-widest text-white mb-2">{step.title}</h4>
            <p className="text-xs text-gray-500 leading-relaxed px-4">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'actors' | 'iocs' | 'trends' | 'guide'>('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'actors', label: 'Threat Actors', icon: Users },
    { id: 'iocs', label: 'IOC Analysis', icon: Search },
    { id: 'trends', label: 'Trend Analysis', icon: TrendingUp },
    { id: 'guide', label: 'Workflow Guide', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-[#0A0B0D] text-gray-300 font-sans selection:bg-blue-500/30">
      {/* Sidebar / Navigation */}
      <nav className="fixed top-0 left-0 h-full w-64 bg-[#151619] border-right border-[#2A2B2E] z-50 hidden lg:block">
        <div className="p-6 border-bottom border-[#2A2B2E] flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
            <Shield className="text-white" size={20} />
          </div>
          <h1 className="text-lg font-bold text-white tracking-tight">SENTINEL</h1>
        </div>
        
        <div className="mt-8 px-4 space-y-1">
          <p className="px-4 text-[10px] font-mono text-gray-600 uppercase tracking-widest mb-4">Intelligence Modules</p>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all group",
                activeTab === tab.id 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20" 
                  : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
              )}
            >
              <tab.icon size={18} className={cn(activeTab === tab.id ? "text-white" : "text-gray-500 group-hover:text-gray-300")} />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 border-top border-[#2A2B2E]">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-[10px] font-bold text-white">
              PD
            </div>
            <div>
              <p className="text-xs font-bold text-white">Pramod D.</p>
              <p className="text-[10px] text-gray-500 font-mono">Threat Intel Intern</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <div className="lg:hidden fixed bottom-0 left-0 w-full bg-[#151619] border-top border-[#2A2B2E] z-50 px-2 py-2 flex justify-around">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={cn(
              "flex flex-col items-center p-2 rounded-lg transition-all",
              activeTab === tab.id ? "text-blue-500" : "text-gray-500"
            )}
          >
            <tab.icon size={20} />
            <span className="text-[10px] mt-1">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Content */}
      <main className="lg:ml-64 p-8 pb-24 lg:pb-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">
              {tabs.find(t => t.id === activeTab)?.label}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Cyber Security Internship Project - OJT-1 Report
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-[11px] font-mono bg-[#151619] border border-[#2A2B2E] px-3 py-1.5 rounded-full">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-gray-400">System Status:</span>
              <span className="text-emerald-400">Operational</span>
            </div>
            <div className="text-[11px] font-mono text-gray-500">
              {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'actors' && <ThreatActorResearch />}
            {activeTab === 'iocs' && <IOCAnalysis />}
            {activeTab === 'trends' && <TrendAnalysis />}
            {activeTab === 'guide' && <WorkflowGuide />}
          </motion.div>
        </AnimatePresence>

        {/* Footer / Report Info */}
        <footer className="mt-16 pt-8 border-t border-[#2A2B2E] flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-gray-600 gap-4">
          <p>© 2024 Sentinel Intelligence Platform | Role 15 – Threat Intelligence Intern</p>
          <div className="flex space-x-6">
            <span>Project Architecture: React + Tailwind + Recharts</span>
            <span>Dataset: Simulated Cyber Attack Intelligence</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
