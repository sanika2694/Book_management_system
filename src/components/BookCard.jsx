import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function BookCard({ book, onEdit, onDelete }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  const badgeVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.1 },
    },
  };

  return (
    <motion.div
      className="card"
      role="article"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      layout
    >
      <div className="cardHeader">
        <h3 className="cardTitle">{book.title}</h3>
        <motion.span
          className="badge"
          variants={badgeVariants}
          initial="hidden"
          animate="visible"
        >
          {book.genre}
        </motion.span>
      </div>

      <div className="cardBody">
        <div className="meta">
          <span className="metaLabel">Author:</span>
          <span className="metaValue">{book.author}</span>
        </div>
        <div className="meta">
          <span className="metaLabel">Year:</span>
          <span className="metaValue">{book.publicationYear}</span>
        </div>
      </div>

      <div className="cardActions">
        <motion.button
          className="btn btnSecondary"
          onClick={() => onEdit(book)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <FiEdit2 />
          Edit
        </motion.button>
        <motion.button
          className="btn btnDanger"
          onClick={() => onDelete(book)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <FiTrash2 />
          Delete
        </motion.button>
      </div>
    </motion.div>
  );
}

