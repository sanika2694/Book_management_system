import { motion } from 'framer-motion';

export default function Filter({ genres, value, onChange }) {
  return (
    <motion.div
      className="field"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <label className="label" htmlFor="genre">
        Filter by Genre
      </label>

      <div className="selectWrapper">
        <motion.select
          id="genre"
          className="select"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          whileFocus={{ scale: 1.01 }}
          transition={{ duration: 0.2 }}
        >
          <option value="">All Genres</option>

          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </motion.select>
      </div>
    </motion.div>
  );
}