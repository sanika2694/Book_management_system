import { motion } from 'framer-motion';

export default function Navbar() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container navInner">
        <motion.div className="brand" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div className="brandMark" aria-hidden="true" variants={itemVariants}>
            📚
          </motion.div>
          <motion.div variants={itemVariants}>
            <h1 className="brandTitle">Book Management</h1>
            <p className="brandSubtitle">Your personal library in the cloud</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.header>
  );
}

