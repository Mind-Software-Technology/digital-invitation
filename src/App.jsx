import { useState, useCallback, useEffect } from 'react';
import { weddingConfig } from './data/weddingConfig';
import { useAudioPlayer } from './hooks/useAudioPlayer';

// Components — Vintage Toile de Jouy Voyage Flow
import CoverPage from './components/CoverPage';
import HeroVoyage from './components/HeroVoyage';
import WithLove from './components/WithLove';
import CoupleProfile from './components/CoupleProfile';
import SaveTheDate from './components/SaveTheDate';
import EventDetails from './components/EventDetails';
import LoveStory from './components/LoveStory';
import Gallery from './components/Gallery';
import WeddingGift from './components/WeddingGift';
import WishesSection from './components/WishesSection';
import ClosingSection from './components/ClosingSection';
import FloatingControls from './components/FloatingControls';

import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [coverClosing, setCoverClosing] = useState(false);
  const { isPlaying, toggle, play } = useAudioPlayer(weddingConfig.music.src);

  // Lock page scroll while cover is closed so HeroVoyage sits cleanly behind it
  useEffect(() => {
    document.body.style.overflow = isOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleOpen = useCallback(() => {
    if (coverClosing || isOpen) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    setCoverClosing(true);
    play({ fadeInMs: 1800 });

    // Unmount CoverPage smoothly once its slow upward curtain glide finishes
    setTimeout(() => {
      setIsOpen(true);
      setCoverClosing(false);
    }, 1850);
  }, [coverClosing, isOpen, play]);

  const voyageStarted = coverClosing || isOpen;

  return (
    <div className="app">
      {/* Scene 0: Light Floral Watercolor Cover (slides upward revealing the voyage underneath) */}
      {!isOpen && <CoverPage onOpen={handleOpen} isClosing={coverClosing} />}

      {/* Main Invitation Content — HeroVoyage stays mounted behind Cover so reveal has zero gap */}
      <main className={`invitation-content ${!isOpen ? 'is-locked' : ''}`}>
        {/* Scene 1: Choreographed Opening (Parting Canopy -> Trees In -> Birds -> Sailing Ship -> Frosted Oval -> Names & Resepsi Date) */}
        <HeroVoyage isActive={voyageStarted} />

        {/* Remaining sections mount once cover opens to keep initial render crisp */}
        {isOpen && (
          <>
            {/* Scene 2: WITH LOVE — QS Ar-Rum: 21 */}
            <WithLove />

            {/* Scene 3: We Are Getting Married! Tall Toile Arch */}
            <CoupleProfile />

            {/* Scene 4: Solid Slate-Indigo SAVE THE DATE + Countdown + Calendar */}
            <SaveTheDate />

            {/* Scene 5: Gold-Trimmed Akad Nikah & Resepsi Arches + Dress Code */}
            <EventDetails />

            {/* Scene 6–10: Harmonized Continuation Sections */}
            <WeddingGift />
            <WishesSection />
            <LoveStory />
            <Gallery />
            <ClosingSection />
          </>
        )}
      </main>

      {/* Dual Right-Edge White Circular Controls (Menu + Music) */}
      {isOpen && <FloatingControls isPlaying={isPlaying} onToggleMusic={toggle} />}
    </div>
  );
}

export default App;
