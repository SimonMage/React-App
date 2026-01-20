import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Table, Button, Modal, Form, Alert, Spinner } from 'react-bootstrap';
import { bookService, authorService, genreService } from '../services/api';

/**
 * Books management page component.
 * Provides CRUD operations for books with search functionality.
 */
const BooksPage = () => {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    isbn: '',
    publicationYear: '',
    authorId: '',
    genreId: '',
  });

  useEffect(() => {
    loadBooks();
    loadAuthors();
    loadGenres();
  }, []);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const response = await bookService.getAllBooks();
      setBooks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to load books: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const loadAuthors = async () => {
    try {
      const response = await authorService.getAllAuthors();
      setAuthors(response.data);
    } catch (err) {
      console.error('Failed to load authors:', err);
    }
  };

  const loadGenres = async () => {
    try {
      const response = await genreService.getAllGenres();
      setGenres(response.data);
    } catch (err) {
      console.error('Failed to load genres:', err);
    }
  };

  const handleShowModal = (book = null) => {
    if (book) {
      setEditingBook(book);
      setFormData({
        title: book.title,
        isbn: book.isbn,
        publicationYear: book.publicationYear || '',
        authorId: book.authorId || '',
        genreId: book.genreId || '',
      });
    } else {
      setEditingBook(null);
      setFormData({ title: '', isbn: '', publicationYear: '', authorId: '', genreId: '' });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingBook(null);
    setFormData({ title: '', isbn: '', publicationYear: '', authorId: '', genreId: '' });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const bookData = {
        ...formData,
        publicationYear: formData.publicationYear ? parseInt(formData.publicationYear) : null,
        authorId: formData.authorId ? parseInt(formData.authorId) : null,
        genreId: formData.genreId ? parseInt(formData.genreId) : null,
      };

      if (editingBook) {
        await bookService.updateBook(editingBook.id, bookData);
      } else {
        await bookService.createBook(bookData);
      }
      handleCloseModal();
      loadBooks();
    } catch (err) {
      setError('Failed to save book: ' + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.deleteBook(id);
        loadBooks();
      } catch (err) {
        setError('Failed to delete book: ' + err.message);
      }
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadBooks();
      return;
    }

    try {
      setLoading(true);
      const response = await bookService.searchByTitle(searchTerm);
      setBooks(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to search books: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading books...</p>
      </Container>
    );
  }

  return (
    <Container>
      <Row className="mb-4">
        <Col>
          <h2>Books Management</h2>
        </Col>
        <Col className="text-end">
          <Button variant="primary" onClick={() => handleShowModal()}>
            Add New Book
          </Button>
        </Col>
      </Row>

      {/* Search Bar */}
      <Row className="mb-3">
        <Col md={8}>
          <Form.Control
            type="text"
            placeholder="Search books by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          />
        </Col>
        <Col md={2}>
          <Button variant="secondary" onClick={handleSearch} className="w-100">
            Search
          </Button>
        </Col>
        <Col md={2}>
          <Button variant="outline-secondary" onClick={loadBooks} className="w-100">
            Clear
          </Button>
        </Col>
      </Row>

      {error && <Alert variant="danger" dismissible onClose={() => setError(null)}>{error}</Alert>}

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>ISBN</th>
            <th>Year</th>
            <th>Author</th>
            <th>Genre</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">No books found</td>
            </tr>
          ) : (
            books.map((book) => (
              <tr key={book.id}>
                <td>{book.id}</td>
                <td>{book.title}</td>
                <td>{book.isbn}</td>
                <td>{book.publicationYear || 'N/A'}</td>
                <td>{book.authorName || 'N/A'}</td>
                <td>{book.genreName || 'N/A'}</td>
                <td>
                  <Button
                    variant="warning"
                    size="sm"
                    className="me-1"
                    onClick={() => handleShowModal(book)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(book.id)}
                  >
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={handleCloseModal}>
        <Modal.Header closeButton>
          <Modal.Title>{editingBook ? 'Edit Book' : 'Add New Book'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Title *</Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>ISBN *</Form.Label>
              <Form.Control
                type="text"
                name="isbn"
                value={formData.isbn}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Publication Year</Form.Label>
              <Form.Control
                type="number"
                name="publicationYear"
                value={formData.publicationYear}
                onChange={handleInputChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Author *</Form.Label>
              <Form.Select
                name="authorId"
                value={formData.authorId}
                onChange={handleInputChange}
                required
              >
                <option value="">Select an author</option>
                {authors.map((author) => (
                  <option key={author.id} value={author.id}>
                    {author.firstName} {author.lastName}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Genre *</Form.Label>
              <Form.Select
                name="genreId"
                value={formData.genreId}
                onChange={handleInputChange}
                required
              >
                <option value="">Select a genre</option>
                {genres.map((genre) => (
                  <option key={genre.id} value={genre.id}>
                    {genre.name}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            <div className="text-end">
              <Button variant="secondary" onClick={handleCloseModal} className="me-2">
                Cancel
              </Button>
              <Button variant="primary" type="submit">
                {editingBook ? 'Update' : 'Create'}
              </Button>
            </div>
          </Form>
        </Modal.Body>
      </Modal>


    </Container>
  );
};

export default BooksPage;
