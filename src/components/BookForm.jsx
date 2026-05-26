import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FiSave, FiX } from 'react-icons/fi';

export default function BookForm({
  initialBook,
  onSubmit,
  onCancel,
  loading,
}) {
  const [title, setTitle] = useState(initialBook?.title ?? '');
  const [author, setAuthor] = useState(initialBook?.author ?? '');
  const [genre, setGenre] = useState(initialBook?.genre ?? '');
  const [publicationYear, setPublicationYear] = useState(
    initialBook?.publicationYear ?? ''
  );

  const [touched, setTouched] = useState({});

  useEffect(() => {
    setTitle(initialBook?.title ?? '');
    setAuthor(initialBook?.author ?? '');
    setGenre(initialBook?.genre ?? '');
    setPublicationYear(initialBook?.publicationYear ?? '');
    setTouched({});
  }, [initialBook]);

  const errors = useMemo(() => {
    const e = {};

    if (!title.trim()) e.title = 'Title is required.';
    if (!author.trim()) e.author = 'Author is required.';
    if (!genre.trim()) e.genre = 'Genre is required.';

    const yearNum = Number(publicationYear);
    if (!publicationYear || Number.isNaN(yearNum)) {
      e.publicationYear = 'Publication year is required.';
    } else if (yearNum < 0 || yearNum > 3000) {
      e.publicationYear = 'Enter a valid year.';
    }

    return e;
  }, [title, author, genre, publicationYear]);

  const hasErrors = Object.keys(errors).length > 0;

  const submit = (e) => {
    e.preventDefault();
    setTouched({ title: true, author: true, genre: true, publicationYear: true });

    if (hasErrors) return;

    onSubmit({
      title: title.trim(),
      author: author.trim(),
      genre: genre.trim(),
      publicationYear: Number(publicationYear),
    });
  };

  const formVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.1,
      },
    },
  };

  const fieldVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4, ease: 'easeOut' },
    },
  };

  return (
    <motion.form
      className="form"
      onSubmit={submit}
      variants={formVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="formRow" variants={fieldVariants}>
        <motion.div className="field" variants={fieldVariants}>
          <label className="label" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, title: true }))}
            placeholder="e.g. The Hobbit"
          />
          {touched.title && errors.title && (
            <motion.div
              className="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {errors.title}
            </motion.div>
          )}
        </motion.div>

        <motion.div className="field" variants={fieldVariants}>
          <label className="label" htmlFor="author">
            Author
          </label>
          <input
            id="author"
            className="input"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, author: true }))}
            placeholder="e.g. J.R.R. Tolkien"
          />
          {touched.author && errors.author && (
            <motion.div
              className="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {errors.author}
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      <motion.div className="formRow" variants={fieldVariants}>
        <motion.div className="field" variants={fieldVariants}>
          <label className="label" htmlFor="genre">
            Genre
          </label>
          <input
            id="genre"
            className="input"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, genre: true }))}
            placeholder="e.g. Fantasy"
          />
          {touched.genre && errors.genre && (
            <motion.div
              className="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {errors.genre}
            </motion.div>
          )}
        </motion.div>

        <motion.div className="field" variants={fieldVariants}>
          <label className="label" htmlFor="year">
            Publication Year
          </label>
          <input
            id="year"
            className="input"
            inputMode="numeric"
            value={publicationYear}
            onChange={(e) => setPublicationYear(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, publicationYear: true }))}
            placeholder="e.g. 1937"
          />
          {touched.publicationYear && errors.publicationYear && (
            <motion.div
              className="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              {errors.publicationYear}
            </motion.div>
          )}
        </motion.div>
      </motion.div>

      <motion.div className="formActions" variants={fieldVariants}>
        <motion.button
          className="btn btnPrimary"
          type="submit"
          disabled={loading || hasErrors}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.2 }}
        >
          <FiSave />
          {loading ? 'Saving...' : initialBook ? 'Update Book' : 'Add Book'}
        </motion.button>
        {onCancel && (
          <motion.button
            className="btn btnSecondary"
            type="button"
            onClick={onCancel}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            <FiX />
            Cancel
          </motion.button>
        )}
      </motion.div>

      <motion.p
        className="helpText"
        variants={fieldVariants}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        ✓ All fields are required before submitting
      </motion.p>
    </motion.form>
  );
}

