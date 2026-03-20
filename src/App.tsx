/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Intro from './components/Intro';
import MainDashboard from './components/MainDashboard';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [bgmEnabled, setBgmEnabled] = useState(false);
  const [audio] = useState(() => {
    const a = new Audio('https://d7a.uk/16/hunter.mp3');
    a.loop = true;
    return a;
  });

  useEffect(() => {
    if (bgmEnabled) {
      audio.play().catch(e => console.error("Audio play failed:", e));
    } else {
      audio.pause();
    }
    return () => {
      audio.pause();
    };
  }, [bgmEnabled, audio]);

  return (
    <>
      {showIntro ? (
        <Intro 
          onComplete={() => setShowIntro(false)} 
          bgmEnabled={bgmEnabled}
          setBgmEnabled={setBgmEnabled}
        />
      ) : (
        <MainDashboard 
          bgmEnabled={bgmEnabled}
          setBgmEnabled={setBgmEnabled}
        />
      )}
    </>
  );
}
