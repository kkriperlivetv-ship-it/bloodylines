import { motion } from 'framer-motion';
import { PROFILE, SOCIALS } from '../data.js';
import './pages.css';

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const rise = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Profile() {
  return (
    <motion.div className="profile" variants={stagger} initial="hidden" animate="show">
      <motion.div className="profile-top" variants={rise}>
        <span>ID // {PROFILE.nick}</span>
        <span className="dot-on">● {PROFILE.status}</span>
      </motion.div>

      <div className="profile-hero">
        <motion.div
          className="avatar-frame"
          variants={{
            hidden: { opacity: 0, scale: 0.94, filter: 'blur(10px)' },
            show: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
          }}
        >
          <img src={PROFILE.avatar} alt={PROFILE.nick} />
          <div className="avatar-glitch" />
          <span className="avatar-corner tl" />
          <span className="avatar-corner tr" />
          <span className="avatar-corner bl" />
          <span className="avatar-corner br" />
        </motion.div>

        <div className="profile-id">
          <motion.div className="profile-kicker" variants={rise}>
            // личное дело
          </motion.div>
          <motion.h1 className="profile-nick" variants={rise}>
            {PROFILE.nick}
          </motion.h1>
        </div>
      </div>

      <motion.div className="socials" variants={rise}>
        {SOCIALS.map((s) => (
          <a
            key={s.id}
            className="social"
            href={s.href}
            target="_blank"
            rel="noreferrer"
            style={{ '--social-tint': s.tint }}
          >
            <span className="social-ico">
              <img src={s.icon} alt="" />
            </span>
            <span className="social-txt">
              <span className="social-label">{s.label}</span>
              <span className="social-handle">{s.handle}</span>
            </span>
            <span className="social-arrow">↗</span>
          </a>
        ))}
      </motion.div>
    </motion.div>
  );
}
