import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar({ value, onChange }) {
  return (
    <motion.div
      className="field"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      style={{ position: 'relative' }}
    >
      <label className="label" htmlFor="search">
        Search Books
      </label>
      <div style={{ position: 'relative' }}>
        <motion.input
          id="search"
          className="input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by title or author..."
          style={{
            paddingLeft: '2.75rem',
          }}
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        />
        <FiSearch
          style={{
            position: 'absolute',
            left: '1rem',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-secondary)',
            pointerEvents: 'none',
            fontSize: '1.1rem',
          }}
        />
      </div>
    </motion.div>
  );
}

