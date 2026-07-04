import { motion } from 'framer-motion';
import './SideNav.css';

export default function SideNav({ pages, active, onChange }) {
  return (
    <nav className="nav">
      <ul className="nav-list">
        {pages.map((p) => {
          const isActive = p.id === active;
          return (
            <li key={p.id}>
              <button
                className={`nav-item ${isActive ? 'is-active' : ''}`}
                onClick={() => onChange(p.id)}
                aria-current={isActive ? 'page' : undefined}
              >
                {isActive && (
                  <motion.span
                    className="nav-marker"
                    layoutId="nav-marker"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="nav-idx">{p.index}</span>
                <span className="nav-title">{p.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
