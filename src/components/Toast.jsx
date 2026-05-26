import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheck, FiAlertCircle, FiX, FiAlertTriangle } from 'react-icons/fi';

let toastId = 0;

function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', duration = 3000) => {
    const id = toastId++;
    setToasts((prev) => [...prev, { id, message, type }]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }

    return id;
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return { toasts, addToast, removeToast };
}

export { useToast };

function Toast({ message, type, onClose }) {
  const icons = {
    success: <FiCheck className="toastIcon" style={{ color: '#00d084' }} />,
    error: <FiAlertCircle className="toastIcon" style={{ color: '#ff4f6d' }} />,
    warning: <FiAlertTriangle className="toastIcon" style={{ color: '#ffa726' }} />,
    info: <FiCheck className="toastIcon" />,
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      transition={{ duration: 0.3 }}
      className={`toast toast${type.charAt(0).toUpperCase() + type.slice(1)}`}
    >
      {icons[type]}
      <span className="toastMessage">{message}</span>
      <button className="toastClose" onClick={onClose}>
        <FiX />
      </button>
    </motion.div>
  );
}

export function ToastContainer({ toasts, onRemove }) {
  return (
    <div className="toastContainer">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => onRemove(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
