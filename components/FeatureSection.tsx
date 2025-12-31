
import React from 'react';
import { Shield, MessageSquare, Mic, UserPlus, Star, Layout, Radio, Lock } from 'lucide-react';

interface Props {
  title: string;
  type: 'welcome' | 'leveling' | 'pvc';
}

export const FeatureSection: React.FC<Props> = ({ title, type }) => {
  return (
    <div className="animate-in fade-in slide-in-from-right-4 duration-500 space-y-8">
      <div className="flex items-center justify-between border-b border-white/5 pb-6">
        <div>
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="text-gray-400 mt-1">Configurable automated feature with high reliability.</p>
        </div>
        <div className="p-3 bg-indigo-600/10 border border-indigo-600/20 rounded-xl text-indigo-400">
          {type === 'welcome' && <UserPlus size={28} />}
          {type === 'leveling' && <Star size={28} />}
          {type === 'pvc' && <Radio size={28} />}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Configuration Preview */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Layout size={18} className="text-indigo-400" /> Feature Preview
          </h3>
          
          {type === 'welcome' && (
            <div className="bg-[#1c2135] rounded-2xl overflow-hidden border border-white/5 shadow-2xl">
              <div className="p-4 border-b border-white/5 bg-white/5 flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="text-xs text-gray-400 ml-2">Discord #welcome</span>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-500 flex-shrink-0 flex items-center justify-center font-bold">N</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-indigo-400">NexusBot</span>
                      <span className="bg-indigo-500 text-[10px] px-1.5 py-0.5 rounded uppercase font-bold text-white">Bot</span>
                      <span className="text-gray-500 text-xs">Today at 12:45 PM</span>
                    </div>
                    <div className="bg-[#2b2d31] p-4 rounded-lg border border-white/5">
                      <p className="text-gray-300">Welcome <span className="text-blue-400 font-medium">@NewMember</span> to <span className="font-bold text-white">Gaming Hub!</span> 🎉</p>
                      <p className="text-gray-400 text-sm mt-2">Check out the rules channel to get started.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {type === 'pvc' && (
            <div className="bg-[#1c2135] rounded-2xl p-6 border border-white/5 space-y-4">
               <div className="flex items-center justify-between">
                  <h4 className="font-bold text-indigo-400">Interactive Controls</h4>
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded">Active</span>
               </div>
               <p className="text-sm text-gray-400">Bot creates a private channel and sends this control panel to the owner.</p>
               <div className="grid grid-cols-2 gap-2">
                  <button className="bg-[#4e5058] hover:bg-[#6d6f78] p-2 rounded text-sm flex items-center justify-center gap-2"><Lock size={14}/> Lock VC</button>
                  <button className="bg-[#4e5058] hover:bg-[#6d6f78] p-2 rounded text-sm flex items-center justify-center gap-2">✏️ Rename</button>
                  <button className="bg-[#4e5058] hover:bg-[#6d6f78] p-2 rounded text-sm flex items-center justify-center gap-2">👥 Limit</button>
                  <button className="bg-[#f23f42] hover:bg-[#d83c3e] p-2 rounded text-sm flex items-center justify-center gap-2">❌ Delete</button>
               </div>
            </div>
          )}

          {type === 'leveling' && (
            <div className="bg-gradient-to-br from-indigo-900/40 to-black p-6 rounded-2xl border border-white/10 flex items-center gap-6">
              <div className="w-20 h-20 rounded-full border-4 border-indigo-500 p-1 flex-shrink-0">
                <img src="https://picsum.photos/seed/user/200" className="w-full h-full rounded-full object-cover" alt="User" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-end mb-2">
                  <div>
                    <h3 className="text-xl font-bold">Username#0001</h3>
                    <p className="text-gray-400 text-sm">Rank #15 | Level 12</p>
                  </div>
                  <span className="text-indigo-400 text-sm font-mono font-bold">450 / 1200 XP</span>
                </div>
                <div className="w-full bg-gray-800 h-3 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full w-[38%] shadow-[0_0_15px_rgba(99,102,241,0.5)]"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Technical Specs */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Shield size={18} className="text-emerald-400" /> Logic & Constraints
          </h3>
          <ul className="space-y-4">
            {getSpecs(type).map((spec, i) => (
              <li key={i} className="flex gap-3 bg-[#161925] p-4 rounded-xl border border-white/5">
                <div className="mt-1 flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-200">{spec.title}</p>
                  <p className="text-xs text-gray-500 mt-1 leading-relaxed">{spec.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

const getSpecs = (type: string) => {
  switch(type) {
    case 'welcome':
      return [
        { title: 'Dynamic Placeholder', desc: 'Uses {user} and {guild} to personalize messages instantly.' },
        { title: 'Configurable Channel', desc: 'Use !!setwelcomechannel <#channel> to change the destination.' },
        { title: 'Intents Required', desc: 'Uses GatewayIntentBits.GuildMembers to detect new joins.' }
      ];
    case 'leveling':
      return [
        { title: 'Dual XP Tracking', desc: 'Gain 15-25 XP per message (once per minute) and 10 XP per minute in Voice.' },
        { title: 'Anti-Spam Filter', desc: 'Cooldown mechanism ensures users cannot spam to farm levels.' },
        { title: 'Persistent Storage', desc: 'Users data survives bot restarts via the SQLite backend.' }
      ];
    case 'pvc':
      return [
        { title: 'Join-to-Create', desc: 'Automatically triggers creation when a user enters the master VC.' },
        { title: 'Ownership logic', desc: 'The creator has full permissions over limits, locks, and naming.' },
        { title: 'Auto-Purge', desc: 'Deletes channels when empty to keep the sidebar clean.' }
      ];
    default: return [];
  }
}
