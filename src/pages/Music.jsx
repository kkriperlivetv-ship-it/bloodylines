import { motion } from 'framer-motion';
import { TRACKS, GALLERY } from '../data.js';
import './pages.css';

const listVars = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const row = {
  hidden: { opacity: 0, x: -24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

export default function Music({ currentId, isPlaying, onSelectTrack }) {
  return (
    <div className="music-layout">
      <motion.div className="tracklist" variants={listVars} initial="hidden" animate="show">
        {TRACKS.map((t, i) => {
          const isCurrent = t.id === currentId;
          return (
            <motion.button
              key={t.id}
              className={`track ${isCurrent ? 'is-current' : ''}`}
              variants={row}
              onClick={() => onSelectTrack(t.id)}
            >
              <span className="track-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="track-cover">
                <img src={t.cover} alt="" />
                <span className="track-play">
                  {isCurrent && isPlaying ? (
                    <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5z" /></svg>
                  )}
                </span>
              </span>
              <span className="track-info">
                <span className="track-title">{t.title}</span>
                <span className="track-artist">{t.artist}</span>
              </span>
              {isCurrent && isPlaying ? (
                <span className="track-live" aria-hidden="true">
                  <i /><i /><i /><i />
                </span>
              ) : (
                <span className="track-num">▷</span>
              )}
            </motion.button>
          );
        })}
      </motion.div>

      <motion.figure
        className="gallery"
        initial={{ opacity: 0, y: 40, rotate: -4 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="gallery-title">// с моей стены</div>
        <div className="polaroid">
          <img src={GALLERY.src} alt={GALLERY.caption} />
          <figcaption className="polaroid-cap">{GALLERY.caption}</figcaption>
        </div>
        <p className="polaroid-note">{GALLERY.note}</p>
        <div className="gallery-scratch">
          <span>no gods</span>
          <span>no masters</span>
          <span>only survivors</span>
        </div>
      </motion.figure>
    </div>
  );
}
