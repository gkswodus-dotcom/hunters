import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, SkipForward } from 'lucide-react';

interface IntroProps {
  onComplete: () => void;
  bgmEnabled: boolean;
  setBgmEnabled: (enabled: boolean) => void;
}

export default function Intro({ onComplete, bgmEnabled, setBgmEnabled }: IntroProps) {
  const [step, setStep] = useState<'button' | 'boot' | 'text' | 'logo'>('button');

  const handleEnter = () => {
    setStep('boot');
    setBgmEnabled(true);
    
    // Sequence
    setTimeout(() => {
      setStep('text');
      setTimeout(() => {
        setStep('logo');
        setTimeout(() => {
          onComplete();
        }, 3500); // Logo shows for 3.5 seconds
      }, 4000); // Text shows for 4 seconds
    }, 1500); // Boot sequence shows for 1.5 seconds
  };

  return (
    <div className="fixed inset-0 bg-[#020202] z-50 flex flex-col items-center justify-center overflow-hidden">
      <div className="scanline"></div>
      
      {/* Controls */}
      {step !== 'button' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute top-6 right-6 flex gap-4 z-50"
        >
          <button 
            onClick={() => setBgmEnabled(!bgmEnabled)}
            className="p-2 rounded-none border border-white/10 bg-black/50 hover:bg-white/10 text-white/70 hover:text-white transition-all backdrop-blur-md"
          >
            {bgmEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button 
            onClick={onComplete}
            className="flex items-center gap-2 px-4 py-2 rounded-none border border-white/10 bg-black/50 hover:bg-white/10 text-white/70 hover:text-white transition-all text-xs tracking-[0.2em] uppercase backdrop-blur-md"
          >
            <SkipForward size={14} />
            SKIP
          </button>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        {step === 'button' && (
          <motion.div
            key="button"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <button
              onClick={handleEnter}
              className="relative px-16 py-5 text-sm font-bold tracking-[0.3em] text-blue-400 uppercase transition-all duration-500 border border-blue-500/30 hover:border-blue-400 bg-blue-950/20 hover:bg-blue-900/40 group overflow-hidden"
            >
              <span className="relative z-10 glitch-text" data-text="[ SYSTEM ACCESS ]">[ SYSTEM ACCESS ]</span>
              <div className="absolute inset-0 h-full w-full bg-blue-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-blue-400"></div>
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-blue-400"></div>
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-blue-400"></div>
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-blue-400"></div>
            </button>
          </motion.div>
        )}

        {step === 'boot' && (
          <motion.div
            key="boot"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-left font-mono text-xs md:text-sm text-blue-400/70 w-full max-w-2xl px-8"
          >
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>&gt; INITIALIZING SYSTEM...</motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>&gt; LOADING WORLDVIEW DATA...</motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>&gt; CONNECTING TO HUNTER NETWORK...</motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>&gt; BYPASSING SECURITY PROTOCOLS...</motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="text-white">&gt; ACCESS GRANTED.</motion.p>
          </motion.div>
        )}

        {step === 'text' && (
          <motion.div
            key="text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 1 }}
            className="text-center flex flex-col items-center"
          >
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6"
            >
              환영합니다.
            </motion.h1>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 1, duration: 0.8, ease: "circOut" }}
              className="w-24 h-[1px] bg-blue-500 mb-6"
            />
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="text-2xl md:text-3xl font-light text-blue-400 tracking-tight"
              style={{ textShadow: '0 0 20px rgba(59,130,246,0.5)' }}
            >
              신입 헌터.
            </motion.p>
          </motion.div>
        )}

        {step === 'logo' && (
          <motion.div
            key="logo"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="w-full max-w-3xl px-8 relative"
          >
            <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full"></div>
            <img 
              src="https://d7a.uk/16/로고.png" 
              alt="Logo" 
              className="w-full h-auto relative z-10"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
