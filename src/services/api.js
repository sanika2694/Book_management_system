import axios from "axios";

// Axios instance + shared configuration.
export const api = axios.create({
  baseURL: "https://book-management-system-97cm.onrender.com",
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch all books
export const getBooks = () => api.get("/books");

// Create a new book
export const createBook = (book) => api.post("/books", book);

// Update an existing book by id
export const updateBook = (id, book) => api.put(`/books/${id}`, book);

// Delete a book by id
export const deleteBook = (id) => api.delete(`/books/${id}`);