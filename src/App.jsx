import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import Background from './components/Background.jsx';
import VHSOverlay from './components/VHSOverlay.jsx';
import SideNav from './components/SideNav.jsx';
import Player from './components/Player.jsx';

import Profile from './pages/Profile.jsx';
import Games from './pages/Games.jsx';
import Music from './pages/Music.jsx';

import { PAGES, TRACKS } from './data.js';

const pageIndex = (id) => PAGES.findIndex((p) => p.id === id);

// VHS "channel-change" transition between pages
const pageVariants = {
  enter: (dir) => ({
    opacity: 0,
    x: dir > 0 ? 46 : -46,
    scale: 1.03,
    filter: 'blur(9px) brightness(1.35)',
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: 'blur(0px) brightness(1)',
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (dir) => ({
    opacity: 0,
    x: dir > 0 ? -40 : 40,
    scale: 0.985,
    filter: 'blur(9px) brightness(0.55)',
    transition: { duration: 0.32, ease: [0.65, 0, 0.35, 1] },
  }),
};

export default function App() {
  const [active, setActive] = useState('profile');
  const [dir, setDir] = useState(1);

  const scrollRef = useRef(null);
  const lockRef = useRef(false);

  // ---------- page switching ----------
  const changePage = useCallback(
    (id) => {
      const from = pageIndex(active);
      const to = pageIndex(id);
      if (to === from || to < 0) return;
      setDir(to > from ? 1 : -1);
      setActive(id);
      lockRef.current = true;
      window.setTimeout(() => {
        lockRef.current = false;
      }, 850);
    },
    [active]
  );

  // magnetic wheel navigation at scroll boundaries
  const onWheel = useCallback(
    (e) => {
      if (lockRef.current) return;
      const el = scrollRef.current;
      if (!el) return;
      const atTop = el.scrollTop <= 3;
      const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 3;
      const idx = pageIndex(active);
      if (e.deltaY > 22 && atBottom && idx < PAGES.length - 1) {
        changePage(PAGES[idx + 1].id);
      } else if (e.deltaY < -22 && atTop && idx > 0) {
        changePage(PAGES[idx - 1].id);
      }
    },
    [active, changePage]
  );

  // keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      const idx = pageIndex(active);
      if ((e.key === 'ArrowDown' || e.key === 'ArrowRight') && idx < PAGES.length - 1) {
        changePage(PAGES[idx + 1].id);
      } else if ((e.key === 'ArrowUp' || e.key === 'ArrowLeft') && idx > 0) {
        changePage(PAGES[idx - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [active, changePage]);

  // ---------- audio engine (persists across pages) ----------
  const audioRef = useRef(null);
  const [currentId, setCurrentId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.85);

  const currentIndex = useMemo(() => TRACKS.findIndex((t) => t.id === currentId), [currentId]);
  const track = currentIndex >= 0 ? TRACKS[currentIndex] : null;

  useEffect(() => {
    const a = audioRef.current;
    if (!a || !track) return;
    a.src = track.src;
    a.load();
    a.volume = volume;
    const p = a.play();
    if (p && p.then) p.then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentId]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const togglePlay = useCallback(() => {
    const a = audioRef.current;
    if (!currentId) {
      setCurrentId(TRACKS[0].id);
      return;
    }
    if (!a) return;
    if (a.paused) {
      a.play();
      setIsPlaying(true);
    } else {
      a.pause();
      setIsPlaying(false);
    }
  }, [currentId]);

  const next = useCallback(() => {
    const i = currentIndex < 0 ? 0 : (currentIndex + 1) % TRACKS.length;
    setCurrentId(TRACKS[i].id);
  }, [currentIndex]);

  const prev = useCallback(() => {
    const i = currentIndex <= 0 ? TRACKS.length - 1 : currentIndex - 1;
    setCurrentId(TRACKS[i].id);
  }, [currentIndex]);

  const seek = useCallback(
    (frac) => {
      const a = audioRef.current;
      if (a && duration) {
        a.currentTime = frac * duration;
        setProgress(frac * duration);
      }
    },
    [duration]
  );

  const selectTrack = useCallback(
    (id) => {
      if (id === currentId) togglePlay();
      else setCurrentId(id);
    },
    [currentId, togglePlay]
  );

  const renderPage = () => {
    switch (active) {
      case 'games':
        return <Games />;
      case 'music':
        return <Music currentId={currentId} isPlaying={isPlaying} onSelectTrack={selectTrack} />;
      default:
        return <Profile />;
    }
  };

  const meta = PAGES[pageIndex(active)];

  return (
    <div className="app-shell">
      <Background />

      <div className="stage">
        <SideNav pages={PAGES} active={active} onChange={changePage} />

        <div className="viewport" onWheel={onWheel}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.section
              key={active}
              ref={scrollRef}
              className="page"
              custom={dir}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <div className="page-head">
                <span className="idx">{meta.index}</span>
                <h2>{meta.title}</h2>
                <span className="sub">
                  {meta.label} <span className="blink" />
                </span>
              </div>
              {renderPage()}
            </motion.section>
          </AnimatePresence>
        </div>
      </div>

      <Player
        track={track}
        isPlaying={isPlaying}
        progress={progress}
        duration={duration}
        volume={volume}
        onPlayPause={togglePlay}
        onNext={next}
        onPrev={prev}
        onSeek={seek}
        onVolume={setVolume}
      />

      <VHSOverlay />

      <audio
        ref={audioRef}
        preload="metadata"
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={next}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}
