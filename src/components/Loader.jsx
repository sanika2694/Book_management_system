import { motion } from 'framer-motion';

export default function Loader({ text = 'Loading your books...' }) {
  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  return (
    <motion.div
      className="loader"
      role="status"
      aria-live="polite"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        className="spinner"
        aria-hidden="true"
        variants={spinnerVariants}
        animate="animate"
      />
      <motion.div
        className="loaderText"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {text}
      </motion.div>
    </motion.div>
  );
}

