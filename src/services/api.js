import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Author Service
export const authorService = {
  getAllAuthors: () => api.get('/api/authors'),
  getAuthorById: (id) => api.get(`/authors/${id}`),
  createAuthor: (author) => api.post('/api/authors', author),
  updateAuthor: (id, author) => api.put(`/authors/${id}`, author),
  deleteAuthor: (id) => api.delete(`/authors/${id}`),
  searchByName: (firstName, lastName) =>
    api.get(`/authors/search`, { params: { firstName, lastName } }),
};

// Genre Service
export const genreService = {
  getAllGenres: () => api.get('/api/genres'),
  getGenreById: (id) => api.get(`/genres/${id}`),
  createGenre: (genre) => api.post('/api/genres', genre),
  updateGenre: (id, genre) => api.put(`/genres/${id}`, genre),
  deleteGenre: (id) => api.delete(`/genres/${id}`),
  searchByName: (name) => api.get(`/genres/search`, { params: { name } }),
};

// Book Service
export const bookService = {
  getAllBooks: () => api.get('/api/books'),
  getBookById: (id) => api.get(`/books/${id}`),
  getBookByIsbn: (isbn) => api.get(`/books/isbn/${isbn}`),
  getBookDetails: (isbn) => api.get(`/books/${isbn}/details`),
  createBook: (book) => api.post('/api/books', book),
  updateBook: (id, book) => api.put(`/books/${id}`, book),
  deleteBook: (id) => api.delete(`/books/${id}`),
  searchByTitle: (title) => api.get(`/books/search/title`, { params: { title } }),
  searchByAuthor: (lastName) => api.get(`/books/search/author`, { params: { lastName } }),
};

export default api;
