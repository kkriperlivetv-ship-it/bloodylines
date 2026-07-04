import { motion } from 'framer-motion';
import './Player.css';

function fmt(sec) {
  if (!sec || Number.isNaN(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function Player({
  track,
  isPlaying,
  progress,
  duration,
  volume,
  onPlayPause,
  onNext,
  onPrev,
  onSeek,
  onVolume,
}) {
  const pct = duration ? (progress / duration) * 100 : 0;

  const seek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    onSeek(frac);
  };

  return (
    <motion.footer
      className="player"
      initial={{ y: 90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="player-now">
        <div className={`player-cover ${isPlaying ? 'spin' : ''}`}>
          {track ? <img src={track.cover} alt="" /> : <span className="player-cover-empty" />}
          <span className="player-cover-hole" />
        </div>
        <div className="player-meta">
          <span className="player-title">{track ? track.title : 'нет сигнала'}</span>
          <span className="player-artist">{track ? track.artist : 'выбери трек ниже'}</span>
        </div>
        <div className={`eq ${isPlaying ? 'on' : ''}`} aria-hidden="true">
          <i /><i /><i /><i /><i />
        </div>
      </div>

      <div className="player-controls">
        <div className="player-buttons">
          <button className="pbtn" onClick={onPrev} aria-label="назад">
            <svg viewBox="0 0 24 24"><path d="M18 5v14l-9-7 9-7zM7 5h2v14H7z" /></svg>
          </button>
          <button className="pbtn pbtn-play" onClick={onPlayPause} aria-label="плей / пауза">
            {isPlaying ? (
              <svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7L8 5z" /></svg>
            )}
          </button>
          <button className="pbtn" onClick={onNext} aria-label="вперёд">
            <svg viewBox="0 0 24 24"><path d="M6 5l9 7-9 7V5zM15 5h2v14h-2z" /></svg>
          </button>
        </div>

        <div className="player-seekrow">
          <span className="tcode">{fmt(progress)}</span>
          <div className="seek" onClick={seek}>
            <div className="seek-track" />
            <div className="seek-fill" style={{ width: `${pct}%` }} />
            <div className="seek-head" style={{ left: `${pct}%` }} />
          </div>
          <span className="tcode">{fmt(duration)}</span>
        </div>
      </div>

      <div className="player-vol">
        <svg viewBox="0 0 24 24" className="vol-ico">
          <path d="M4 9v6h4l5 5V4L8 9H4z" />
        </svg>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => onVolume(parseFloat(e.target.value))}
          aria-label="громкость"
        />
      </div>
    </motion.footer>
  );
}
