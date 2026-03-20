import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { WORLDVIEW, STATS, CHARACTERS, Character } from '../data';
import CharacterModal from './CharacterModal';

interface MainDashboardProps {
  bgmEnabled: boolean;
  setBgmEnabled: (enabled: boolean) => void;
}

export default function MainDashboard({ bgmEnabled, setBgmEnabled }: MainDashboardProps) {
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);

  // Group characters by affiliation
  const groupedCharacters = CHARACTERS.reduce((acc, char) => {
    if (!acc[char.affiliation]) acc[char.affiliation] = [];
    acc[char.affiliation].push(char);
    return acc;
  }, {} as Record<string, Character[]>);

  const getGateColor = (name: string) => {
    if (name.includes('블루')) return { border: 'border-blue-500/50', text: 'text-blue-400', bg: 'group-hover:bg-blue-500/10', line: 'from-blue-500/0 via-blue-500/50 to-blue-500/0' };
    if (name.includes('레드')) return { border: 'border-red-500/50', text: 'text-red-400', bg: 'group-hover:bg-red-500/10', line: 'from-red-500/0 via-red-500/50 to-red-500/0' };
    if (name.includes('블랙')) return { border: 'border-gray-600/50', text: 'text-gray-300', bg: 'group-hover:bg-gray-800/50', line: 'from-gray-500/0 via-gray-500/50 to-gray-500/0' };
    return { border: 'border-white/10', text: 'text-white', bg: 'group-hover:bg-white/5', line: 'from-white/0 via-white/50 to-white/0' };
  };

  const getGuildColor = (name: string) => {
    switch(name) {
      case '천명길드': return { border: 'border-blue-500/50', text: 'text-blue-400', bg: 'group-hover:bg-blue-500/10', line: 'group-hover:bg-blue-500/50' };
      case '백호길드': return { border: 'border-gray-300/50', text: 'text-gray-100', bg: 'group-hover:bg-white/10', line: 'group-hover:bg-white/50' };
      case '미라클': return { border: 'border-red-500/50', text: 'text-red-400', bg: 'group-hover:bg-red-500/10', line: 'group-hover:bg-red-500/50' };
      case '가이아': return { border: 'border-green-500/50', text: 'text-green-400', bg: 'group-hover:bg-green-500/10', line: 'group-hover:bg-green-500/50' };
      case '섀도우 워커': return { border: 'border-gray-800', text: 'text-gray-400', bg: 'group-hover:bg-gray-900/80', line: 'group-hover:bg-gray-700/50' };
      case '안티 에테르': return { border: 'border-[#8B4513]/50', text: 'text-[#cd853f]', bg: 'group-hover:bg-[#8B4513]/20', line: 'group-hover:bg-[#8B4513]/50' };
      default: return { border: 'border-white/10', text: 'text-white', bg: 'group-hover:bg-white/5', line: 'group-hover:bg-white/50' };
    }
  };

  return (
    <div className="min-h-screen bg-[#020202] text-gray-200 selection:bg-blue-500/30 relative">
      <div className="scanline"></div>
      
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#020202]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 bg-blue-500 animate-pulse shadow-[0_0_10px_#3b82f6]"></div>
            <span className="font-mono font-bold tracking-[0.3em] text-xs text-white/80">HUNTER_SYSTEM_OS</span>
          </div>
          <button 
            onClick={() => setBgmEnabled(!bgmEnabled)}
            className="p-2 border border-white/5 hover:bg-white/5 text-gray-400 hover:text-white transition-colors"
          >
            {bgmEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </div>
      </header>

      <main className="pt-24 pb-40 max-w-[1600px] mx-auto space-y-40">
        
        {/* Marquee Banner */}
        <div className="w-full overflow-hidden bg-blue-900/20 border-y border-blue-500/50 py-3 relative flex whitespace-nowrap shadow-[0_0_15px_rgba(59,130,246,0.2)]">
          <div className="animate-marquee flex gap-8 text-blue-400 font-mono text-sm font-bold tracking-[0.3em] uppercase drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]">
            {[...Array(10)].map((_, i) => (
              <span key={i}>// TOP SECRET // CLASSIFIED INFORMATION // UNAUTHORIZED ACCESS STRICTLY PROHIBITED //</span>
            ))}
          </div>
        </div>

        {/* Worldview Section */}
        <section className="relative px-6 md:px-12">
          <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500/50 via-transparent to-transparent hidden md:block"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:pl-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] text-blue-500">01</span>
              <h2 className="font-mono text-xs font-bold tracking-[0.3em] text-white/50 uppercase">Worldview</h2>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">세계관</h1>
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-4xl font-light break-keep">
              {WORLDVIEW.background}
            </p>
          </motion.div>
        </section>

        {/* Gates Section */}
        <section className="relative px-6 md:px-12">
          <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500/50 via-transparent to-transparent hidden md:block"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 md:pl-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] text-blue-500">02</span>
              <h2 className="font-mono text-xs font-bold tracking-[0.3em] text-white/50 uppercase">Gates</h2>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter">게이트 분류</h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-px bg-white/5 border border-white/5 md:ml-12">
            {WORLDVIEW.gates.map((gate, idx) => {
              const colors = getGateColor(gate.name);
              return (
                <motion.div
                  key={gate.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`p-8 md:p-10 bg-[#050505] transition-colors group relative overflow-hidden ${colors.bg}`}
                >
                  <div className={`absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r ${colors.line} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                  <h3 className={`text-2xl font-bold mb-4 tracking-tight ${colors.text}`}>{gate.name}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light break-keep">{gate.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Guilds Section */}
        <section className="relative px-6 md:px-12">
          <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500/50 via-transparent to-transparent hidden md:block"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 md:pl-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] text-blue-500">03</span>
              <h2 className="font-mono text-xs font-bold tracking-[0.3em] text-white/50 uppercase">Factions</h2>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter">주요 세력</h1>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 md:gap-px bg-white/5 border border-white/5 md:ml-12">
            {WORLDVIEW.guilds.map((guild, idx) => {
              const colors = getGuildColor(guild.name);
              return (
                <motion.div
                  key={guild.name}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className={`p-8 md:p-10 bg-[#050505] transition-colors relative group ${colors.bg}`}
                >
                  <div className={`absolute left-0 top-0 bottom-0 w-[2px] bg-transparent ${colors.line} transition-colors`}></div>
                  <h3 className={`text-xl font-bold mb-4 tracking-tight ${colors.text}`}>{guild.name}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed font-light break-keep">{guild.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative px-6 md:px-12">
          <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500/50 via-transparent to-transparent hidden md:block"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 md:pl-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] text-blue-500">04</span>
              <h2 className="font-mono text-xs font-bold tracking-[0.3em] text-white/50 uppercase">System</h2>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tighter">스탯 시스템</h1>
            <p className="text-lg text-gray-400 leading-relaxed max-w-4xl font-light break-keep">
              {STATS.desc}
            </p>
          </motion.div>

          <div className="overflow-x-auto pb-8 md:pl-12 hide-scrollbar">
            <div className="flex gap-4 min-w-max">
              {STATS.levels.map((stat, idx) => (
                <motion.div
                  key={stat.level}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="w-64 p-8 bg-[#050505] border border-white/5 flex flex-col relative group hover:border-white/20 transition-colors"
                >
                  <div className="absolute top-4 right-4 font-mono text-[10px] text-white/20">LVL_{stat.level.padStart(2, '0')}</div>
                  <span className="font-mono text-5xl font-black text-white/10 mb-4 group-hover:text-white/20 transition-colors">{stat.level}</span>
                  <span className="text-2xl font-bold text-white mb-4 tracking-tight">{stat.rank}</span>
                  {stat.desc && <p className="text-sm text-gray-400 leading-relaxed font-light mt-auto break-keep">{stat.desc}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Characters Section */}
        <section className="relative px-6 md:px-12">
          <div className="absolute left-6 md:left-12 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500/50 via-transparent to-transparent hidden md:block"></div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20 md:pl-12"
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="font-mono text-xs tracking-[0.2em] text-blue-500">05</span>
              <h2 className="font-mono text-xs font-bold tracking-[0.3em] text-white/50 uppercase">Database</h2>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter">등장인물</h1>
          </motion.div>

          <div className="space-y-32 md:pl-12">
            {Object.entries(groupedCharacters).map(([affiliation, chars], groupIdx) => (
              <div key={affiliation}>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-6 mb-12"
                >
                  <h3 className="text-3xl font-black text-white tracking-tight">{affiliation}</h3>
                  <div className="h-[1px] flex-1 bg-white/10"></div>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {chars.map((char, idx) => (
                    <motion.div
                      key={char.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setSelectedChar(char)}
                      className={`group relative overflow-hidden bg-[#050505] border-t-2 border-x border-b border-x-white/5 border-b-white/5 ${char.color} cursor-pointer transition-all duration-500 hover:-translate-y-2 ${char.glow}`}
                    >
                      <div className="aspect-[2/3] overflow-hidden relative">
                        <img 
                          src={`https://d7a.uk/31/${char.id}/01.webp`} 
                          alt={char.name}
                          className="w-full h-full object-cover object-top filter grayscale-[0.8] contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${char.name}/600/900`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#020202] via-[#020202]/40 to-transparent z-20"></div>
                        
                        <div className="absolute bottom-0 left-0 right-0 p-6 z-30">
                          <div className="flex items-center gap-3 mb-3">
                            <span className={`font-mono text-[10px] font-bold tracking-widest px-2 py-1 bg-white/10 backdrop-blur-md border ${char.color} text-white uppercase`}>
                              {char.rank}
                            </span>
                            <span className="text-xs text-gray-400 truncate font-light">{char.role}</span>
                          </div>
                          <h4 className="text-3xl font-black text-white tracking-tighter">{char.name}</h4>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <CharacterModal 
        character={selectedChar} 
        onClose={() => setSelectedChar(null)} 
      />
    </div>
  );
}
