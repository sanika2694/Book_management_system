import { motion } from 'framer-motion';
import { FiBook } from 'react-icons/fi';

export default function EmptyState({ query, genre }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="empty"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <FiBook style={{ fontSize: '3rem', opacity: 0.5, marginBottom: '1rem' }} />
      </motion.div>

      <h3 className="emptyTitle">No Books Found</h3>
      <p className="emptyDescription">
        {query && genre
          ? `No books match your search for "${query}" in ${genre}`
          : query
          ? `No books found for "${query}"`
          : genre
          ? `No books in ${genre} genre`
          : 'No books yet. Add one to get started!'}
      </p>
    </motion.div>
  );
}
