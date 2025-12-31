
import React, { useState } from 'react';
import { 
  Bot, 
  Settings, 
  MessageSquare, 
  Mic, 
  ShieldCheck, 
  Layers, 
  Terminal, 
  ExternalLink,
  Users,
  Volume2,
  Lock,
  ChevronRight,
  Database,
  Code,
  Globe,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { FeatureSection } from './components/FeatureSection';
import { CodeBlock } from './components/CodeBlock';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-[#0f111a] flex">
      {/* Sidebar */}
      <nav className="w-64 bg-[#161925] border-r border-white/5 flex flex-col fixed h-full">
        <div className="p-6 flex items-center gap-3 border-b border-white/5">
          <div className="p-2 bg-indigo-600 rounded-lg">
            <Bot size={24} className="text-white" />
          </div>
          <span className="font-bold text-xl tracking-tight">NexusCore</span>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-2">
          <NavItem 
            icon={<Layers size={20} />} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
          />
          <NavItem 
            icon={<MessageSquare size={20} />} 
            label="Welcome System" 
            active={activeTab === 'welcome'} 
            onClick={() => setActiveTab('welcome')} 
          />
          <NavItem 
            icon={<Users size={20} />} 
            label="Leveling" 
            active={activeTab === 'leveling'} 
            onClick={() => setActiveTab('leveling')} 
          />
          <NavItem 
            icon={<Volume2 size={20} />} 
            label="Private VCs" 
            active={activeTab === 'pvc'} 
            onClick={() => setActiveTab('pvc')} 
          />
          <NavItem 
            icon={<Code size={20} />} 
            label="Source Code" 
            active={activeTab === 'code'} 
            onClick={() => setActiveTab('code')} 
          />
        </div>

        <div className="p-4 border-t border-white/5 bg-[#1a1e2e]">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium">
            <Database size={16} />
            SQLite Connected
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="ml-64 flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          {activeTab === 'overview' && <OverviewTab />}
          {activeTab === 'welcome' && <FeatureSection title="Welcome System" type="welcome" />}
          {activeTab === 'leveling' && <FeatureSection title="Leveling System" type="leveling" />}
          {activeTab === 'pvc' && <FeatureSection title="Auto Private Voice" type="pvc" />}
          {activeTab === 'code' && <CodeTab />}
        </div>
      </main>
    </div>
  );
};

const NavItem: React.FC<{ icon: any, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
      active 
        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
        : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const OverviewTab: React.FC = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <header className="flex justify-between items-start">
      <div>
        <h1 className="text-4xl font-extrabold mb-2 text-white">24/7 Deployment Hub</h1>
        <p className="text-gray-400 text-lg">Follow these steps to put NexusCore into production.</p>
      </div>
      <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center gap-2 text-emerald-400 text-sm font-bold">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
        Ready for Production
      </div>
    </header>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Left Column: Checklist */}
      <div className="space-y-6">
        <section className="bg-[#161925] border border-white/5 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
            <CheckCircle2 size={20} className="text-indigo-400" /> Setup Checklist
          </h2>
          <div className="space-y-4">
            <CheckItem title="Create Application" desc="Visit Discord Developer Portal and create a new app." done={true} />
            <CheckItem title="Enable Privileged Intents" desc="Presence, Members, and Message Content MUST be ON." done={false} />
            <CheckItem title="Bot Token" desc="Copy your token and place it in the .env file." done={false} />
            <CheckItem title="Invite Bot" desc="Generate OAuth2 link with 'Administrator' permissions." done={false} />
          </div>
        </section>

        <section className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-2 flex items-center gap-2 text-amber-400">
            <AlertTriangle size={20} /> Crucial Reminder
          </h2>
          <p className="text-sm text-gray-300">
            Without enabling <b>"Message Content Intent"</b> in the Developer Portal, your Leveling System and Commands will not work!
          </p>
        </section>
      </div>

      {/* Right Column: Hosting */}
      <div className="space-y-6">
        <section className="bg-[#161925] border border-white/5 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
            <Globe size={20} className="text-sky-400" /> 24/7 Hosting Strategy
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <h4 className="font-bold text-sm text-gray-200">Cloud Host: Railway</h4>
              <p className="text-xs text-gray-400 mt-1">Automatically installs dependencies and keeps the bot alive. Ideal for bots using SQLite.</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/5">
              <h4 className="font-bold text-sm text-gray-200">Self-Hosting: PM2</h4>
              <p className="text-xs text-gray-400 mt-1">If using a VPS, use PM2 to restart the bot automatically on crashes or system reboots.</p>
              <code className="block bg-black/50 p-2 mt-2 rounded text-[10px] text-indigo-300">pm2 start bot.js --name "nexus-bot"</code>
            </div>
          </div>
        </section>

        <section className="bg-[#161925] border border-white/5 rounded-2xl p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-white">
            <Terminal size={20} className="text-indigo-400" /> Console Logs
          </h2>
          <div className="bg-black/40 rounded-xl p-4 font-mono text-xs space-y-1 text-emerald-400">
            <p>[SYSTEM] Initializing SQLite...</p>
            <p>[SYSTEM] Tables verified.</p>
            <p>[BOT] Logged in as NexusCore#1234</p>
            <p className="text-white animate-pulse">_</p>
          </div>
        </section>
      </div>
    </div>
  </div>
);

const CheckItem: React.FC<{ title: string, desc: string, done: boolean }> = ({ title, desc, done }) => (
  <div className="flex gap-4 items-start group">
    <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${done ? 'bg-indigo-500 border-indigo-500' : 'border-gray-600'}`}>
      {done && <CheckCircle2 size={12} className="text-white" />}
    </div>
    <div>
      <h4 className={`text-sm font-bold ${done ? 'text-gray-400 line-through' : 'text-gray-200'}`}>{title}</h4>
      <p className="text-xs text-gray-500">{desc}</p>
    </div>
  </div>
);

const StatCard: React.FC<{ label: string, value: string, sub: string, color: string }> = ({ label, value, sub, color }) => (
  <div className="bg-[#161925] border border-white/5 p-6 rounded-2xl transition-transform hover:scale-[1.02]">
    <span className="text-gray-500 text-sm font-medium uppercase tracking-wider">{label}</span>
    <div className={`text-3xl font-bold mt-1 mb-2 ${color}`}>{value}</div>
    <span className="text-gray-400 text-xs">{sub}</span>
  </div>
);

const CodeTab: React.FC = () => (
  <div className="space-y-6">
    <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold">Bot Source Code</h2>
      <a 
        href="https://railway.app" 
        target="_blank" 
        className="flex items-center gap-2 px-4 py-2 bg-pink-600 hover:bg-pink-700 rounded-lg text-sm font-bold transition-colors"
      >
        <ExternalLink size={16} /> Deploy to Railway
      </a>
    </div>
    <div className="space-y-4">
      <CodeBlock title="bot.js (Main Logic)" language="javascript" />
      <CodeBlock title="database.js (SQLite Handler)" language="javascript" />
      <CodeBlock title="package.json" language="json" />
    </div>
  </div>
);

export default App;
