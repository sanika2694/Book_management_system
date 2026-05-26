import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import BookCard from './components/BookCard';
import BookForm from './components/BookForm';
import SearchBar from './components/SearchBar';
import Filter from './components/Filter';
import Loader from './components/Loader';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import EmptyState from './components/EmptyState';
import { ToastContainer, useToast } from './components/Toast';

import { createBook, deleteBook, getBooks, updateBook } from './services/api';

import './styles/app.css';

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');

  const [editingBook, setEditingBook] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const { toasts, addToast, removeToast } = useToast();

  // Fetch books from JSON Server
  useEffect(() => {
  let isMounted = true;

  async function fetchAll() {
    setLoading(true);
    setError('');

    try {
      const res = await getBooks();

      if (!isMounted) return;

      setBooks(res.data);

      // Show toast only once
      if (res.data.length > 0) {
        addToast('Books loaded successfully!', 'success', 2000);
      }
    } catch {
      if (!isMounted) return;

      const errorMsg =
        'Failed to load books. Make sure JSON Server is running.';

      setError(errorMsg);
      addToast(errorMsg, 'error', 4000);
    } finally {
      if (isMounted) {
        setLoading(false);
      }
    }
  }

  fetchAll();

  return () => {
    isMounted = false;
  };
}, []);
  const genres = useMemo(() => {
    const set = new Set(books.map((b) => b.genre).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [books]);

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();

    return books.filter((b) => {
      const matchesQuery = !q
        ? true
        : b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);

      const matchesGenre = !genre ? true : b.genre === genre;

      return matchesQuery && matchesGenre;
    });
  }, [books, query, genre]);

  const startEdit = (book) => {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingBook(null);
  };

  const handleDeleteClick = (book) => {
    setDeleteTarget(book);
    setIsConfirmingDelete(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setError('');
    setSaving(true);

    try {
      await deleteBook(deleteTarget.id);
      setBooks((prev) => prev.filter((b) => b.id !== deleteTarget.id));
      setEditingBook((prev) => (prev?.id === deleteTarget.id ? null : prev));
      addToast(`"${deleteTarget.title}" deleted successfully`, 'success', 3000);
    } catch {
      const errorMsg = 'Failed to delete book. Please try again.';
      setError(errorMsg);
      addToast(errorMsg, 'error', 4000);
    } finally {
      setSaving(false);
      setIsConfirmingDelete(false);
      setDeleteTarget(null);
    }
  };

  const handleCancelDelete = () => {
    setIsConfirmingDelete(false);
    setDeleteTarget(null);
  };

  const handleSubmit = async (payload) => {
    setError('');
    setSaving(true);

    try {
      if (editingBook) {
        const res = await updateBook(editingBook.id, payload);
        setBooks((prev) => prev.map((b) => (b.id === editingBook.id ? res.data : b)));
        setEditingBook(null);
        addToast(`"${payload.title}" updated successfully`, 'success', 3000);
      } else {
        const res = await createBook(payload);
        setBooks((prev) => [res.data, ...prev]);
        addToast(`"${payload.title}" added successfully`, 'success', 3000);
      }
    } catch {
      const errorMsg = 'Failed to save book. Please check your API and try again.';
      setError(errorMsg);
      addToast(errorMsg, 'error', 4000);
    } finally {
      setSaving(false);
    }
  };

  const pageVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div>
      <Navbar />

      <motion.main
        className="page"
        variants={pageVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="container heroGrid">
          {/* Left side: Form */}
          <motion.section className="panel" variants={sectionVariants}>
            <h2 className="panelTitle">{editingBook ? '✏️ Edit Book' : '➕ Add New Book'}</h2>

            <BookForm
              initialBook={editingBook}
              onSubmit={handleSubmit}
              onCancel={editingBook ? cancelEdit : undefined}
              loading={saving}
            />

            <AnimatePresence>
              {error && (
                <motion.div
                  className="alert"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  ⚠️ {error}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>

          {/* Right side: Toolbar + list */}
          <motion.section className="panel" variants={sectionVariants}>
            <h2 className="panelTitle">📚 Your Library</h2>

            <div className="toolbar">
              <SearchBar value={query} onChange={setQuery} />
              <Filter genres={genres} value={genre} onChange={setGenre} />
            </div>

            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loader"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Loader text="Loading your books..." />
                </motion.div>
              ) : filteredBooks.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <EmptyState query={query} genre={genre} />
                </motion.div>
              ) : (
                <motion.div
                  key="grid"
                  className="grid"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ marginTop: '1.5rem' }}
                >
                  <AnimatePresence mode="popLayout">
                    {filteredBooks.map((b) => (
                      <BookCard
                        key={b.id}
                        book={b}
                        onEdit={startEdit}
                        onDelete={handleDeleteClick}
                      />
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        </div>
      </motion.main>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
  book={deleteTarget}
  isOpen={isConfirmingDelete}
  isDeleting={saving}
  onCancel={handleCancelDelete}
  onConfirm={async () => {
    try {
      await handleConfirmDelete();

      setIsConfirmingDelete(false);

      setDeleteTarget(null);
    } catch (error) {
      console.error(error);
    }
  }}
/>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

