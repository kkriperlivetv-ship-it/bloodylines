import { motion } from 'framer-motion';
import { GAMES } from '../data.js';
import './pages.css';

const card = {
  hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
  show: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Games() {
  return (
    <div className="games-list">
      {GAMES.map((g, i) => (
        <motion.article
          key={g.id}
          className="game-card"
          custom={i}
          variants={card}
          initial="hidden"
          animate="show"
        >
          <div className="game-icon">
            <img src={g.icon} alt={g.title} />
          </div>
          <div className="game-body">
            <div className="game-titlerow">
              <h3 className="game-title">{g.title}</h3>
              <span className="game-tag">{g.tag}</span>
            </div>
            <p className="game-desc">{g.description}</p>
            <p className="game-comment">
              {g.comment}
              <span className="who">— комментарий bloodylines</span>
            </p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
