import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import NavigationBar from './components/NavigationBar';
import HomePage from './pages/HomePage';
import AuthorsPage from './pages/AuthorsPage';
import GenresPage from './pages/GenresPage';
import BooksPage from './pages/BooksPage';
import { Container } from 'react-bootstrap';

function App() {
  return (
    <Router>
      <NavigationBar />
      <Container fluid>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/authors" element={<AuthorsPage />} />
          <Route path="/genres" element={<GenresPage />} />
          <Route path="/books" element={<BooksPage />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
