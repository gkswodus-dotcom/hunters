import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, Fingerprint, Activity, Database } from 'lucide-react';
import { Character } from '../data';

interface CharacterModalProps {
  character: Character | null;
  onClose: () => void;
}

export default function CharacterModal({ character, onClose }: CharacterModalProps) {
  if (!character) return null;

  const imageUrl = `https://d7a.uk/31/${character.id}/01.webp`;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md"
      >
        <motion.div
          initial={{ scale: 0.95, y: 20, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.95, y: 20, opacity: 0 }}
          transition={{ type: "spring", damping: 30, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full max-w-5xl overflow-hidden bg-[#050505] border border-white/10 rounded-none shadow-2xl flex flex-col md:flex-row`}
          style={{ boxShadow: `0 0 50px -15px var(--tw-shadow-color)` }}
        >
          {/* Scanline overlay */}
          <div className="absolute inset-0 pointer-events-none scanline opacity-20 z-50"></div>
          
          {/* Grid Background */}
          <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] z-0"></div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 p-2 text-white/50 hover:text-white bg-black/50 border border-white/10 hover:bg-white/10 transition-colors"
          >
            <X size={20} />
          </button>

          {/* Image Section */}
          <div className="w-full md:w-[45%] h-[400px] md:h-[700px] relative overflow-hidden bg-black border-b md:border-b-0 md:border-r border-white/10 z-10">
            <div className="absolute top-4 left-4 z-20 flex flex-col gap-2">
              <div className="px-2 py-1 bg-red-600/20 border border-red-500/50 backdrop-blur-sm flex items-center gap-2">
                <ShieldAlert size={14} className="text-red-500" />
                <span className="font-mono text-[10px] text-red-500 font-bold tracking-widest uppercase">Classified</span>
              </div>
              <div className="px-2 py-1 bg-black/50 border border-white/10 backdrop-blur-sm">
                <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase">ID: {character.id}</span>
              </div>
            </div>

            <img
              src={imageUrl}
              alt={character.name}
              className="object-cover w-full h-full object-top filter contrast-125 saturate-50"
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${character.name}/800/1200`;
              }}
            />
            
            {/* Tech Overlays on Image */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent z-10"></div>
            <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-end">
              <div className="flex flex-col gap-1">
                <Fingerprint size={24} className="text-white/30 mb-2" />
                <span className="font-mono text-[10px] text-white/50 tracking-widest uppercase">Biometric Match</span>
                <span className="font-mono text-xs text-green-400 tracking-widest">99.9% CONFIRMED</span>
              </div>
              <div className="text-right">
                <span className="font-mono text-[10px] text-white/30 tracking-widest block">STATUS</span>
                <span className="font-mono text-xs text-blue-400 tracking-widest">ACTIVE</span>
              </div>
            </div>
          </div>

          {/* Content Section - Dossier Style */}
          <div className="w-full md:w-[55%] p-6 md:p-10 flex flex-col relative z-10 overflow-y-auto max-h-[700px] custom-scrollbar">
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="flex-1"
            >
              {/* Header */}
              <div className="border-b border-white/10 pb-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <Database size={16} className="text-blue-500" />
                  <span className="font-mono text-xs tracking-[0.2em] text-blue-500 uppercase">Subject Dossier</span>
                </div>
                <h2 className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter uppercase">
                  {character.name}
                </h2>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`px-3 py-1 text-xs font-mono font-bold tracking-widest uppercase border ${character.color} text-white bg-white/5`}>
                    {character.affiliation}
                  </span>
                  <span className="text-sm font-mono text-gray-400 uppercase tracking-wider">{character.role}</span>
                </div>
              </div>
              
              {/* Data Grid */}
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white/5 border border-white/10 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Activity size={14} className="text-gray-500" />
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Threat Level</span>
                  </div>
                  <span className={`text-2xl font-black font-mono ${character.rank.includes('S') ? 'text-yellow-400' : 'text-blue-400'}`}>
                    {character.rank}
                  </span>
                </div>

                <div className="bg-white/5 border border-white/10 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest">Primary Ability</span>
                  </div>
                  <span className="text-sm font-medium text-gray-200 uppercase tracking-wider">
                    {character.ability || 'UNKNOWN'}
                  </span>
                </div>
              </div>

              {/* Detailed Info */}
              <div className="space-y-8">
                <div className="relative">
                  <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-white/10"></div>
                  <h3 className="font-mono text-[10px] text-blue-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500"></span>
                    Psychological Profile
                  </h3>
                  <p className="text-gray-300 leading-relaxed font-light text-sm md:text-base break-keep">
                    {character.personality}
                  </p>
                </div>

                {character.desc && (
                  <div className="relative">
                    <div className="absolute -left-4 top-0 bottom-0 w-[2px] bg-white/10"></div>
                    <h3 className="font-mono text-[10px] text-blue-500 uppercase tracking-[0.2em] mb-3 flex items-center gap-2">
                      <span className="w-2 h-2 bg-blue-500"></span>
                      Background & Observations
                    </h3>
                    <p className="text-gray-400 leading-relaxed text-sm md:text-base font-light break-keep">
                      {character.desc}
                    </p>
                  </div>
                )}
              </div>
              
              {/* Footer Stamp */}
              <div className="mt-12 pt-6 border-t border-white/10 flex justify-between items-center opacity-50">
                <span className="font-mono text-[10px] tracking-widest text-gray-500">HUNTER_MGMT_BUREAU // AUTHORIZED PERSONNEL ONLY</span>
                <div className="w-16 h-16 border-2 border-red-500/30 rounded-full flex items-center justify-center transform -rotate-12">
                  <span className="font-mono text-[8px] text-red-500/50 font-bold tracking-widest">VERIFIED</span>
                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
