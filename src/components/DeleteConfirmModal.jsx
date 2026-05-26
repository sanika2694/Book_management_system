import { motion, AnimatePresence } from 'framer-motion';
import { FiTrash2, FiAlertTriangle, FiX } from 'react-icons/fi';

export default function DeleteConfirmModal({
  book,
  isOpen,
  onConfirm,
  onCancel,
  isDeleting,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="modalOverlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="modalContainer"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <button
              className="modalClose"
              onClick={onCancel}
            >
              <FiX />
            </button>

            <div className="modalIcon">
              <FiAlertTriangle />
            </div>

            <h2 className="modalTitle">
              Delete Book?
            </h2>

            <p className="modalDescription">
              Are you sure you want to permanently delete
              <br />
              <strong>"{book?.title}"</strong>?
            </p>

            <div className="modalActions">
              <button
                className="btn btnSecondary"
                onClick={onCancel}
              >
                Cancel
              </button>

              <button
                className="btn btnDanger"
                onClick={onConfirm}
                disabled={isDeleting}
              >
                <FiTrash2 />

                {isDeleting
                  ? 'Deleting...'
                  : 'Delete'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}