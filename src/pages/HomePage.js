import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';

/**
 * Home page component showing an overview of the library system.
 */
const HomePage = () => {
  return (
    <Container className="mt-5">
      <Row className="mb-4">
        <Col>
          <h1 className="text-center">Welcome to Library Management System</h1>
          <p className="text-center text-muted">
            Manage your library's books, authors, and genres efficiently
          </p>
        </Col>
      </Row>

      <Row className="g-4">
        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div style={{ fontSize: '3rem' }}>📖</div>
              <Card.Title className="mt-3">Books</Card.Title>
              <Card.Text>
                Browse, add, edit, and delete books from your library catalog.
                Search by title, ISBN, or author.
              </Card.Text>
              <Link to="/books" className="btn btn-primary">
                Manage Books
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div style={{ fontSize: '3rem' }}>✍️</div>
              <Card.Title className="mt-3">Authors</Card.Title>
              <Card.Text>
                Manage author information including names and birth dates.
                Track all books by each author.
              </Card.Text>
              <Link to="/authors" className="btn btn-success">
                Manage Authors
              </Link>
            </Card.Body>
          </Card>
        </Col>

        <Col md={4}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div style={{ fontSize: '3rem' }}>🏷️</div>
              <Card.Title className="mt-3">Genres</Card.Title>
              <Card.Text>
                Organize books into categories like Fantasy, Sci-Fi, History,
                and more. Create custom genres.
              </Card.Text>
              <Link to="/genres" className="btn btn-info">
                Manage Genres
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="bg-light">
            <Card.Body>
              <h5>System Features:</h5>
              <ul>
                <li>Complete CRUD operations for Books, Authors, and Genres</li>
                <li>Advanced search and filtering capabilities</li>
                <li>ISBN-based book identification</li>
                <li>Integration with external book review service</li>
                <li>RESTful API backend with Spring Boot</li>
                <li>PostgreSQL database for data persistence</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default HomePage;
