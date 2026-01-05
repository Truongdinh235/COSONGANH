import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookProvider } from './context/BookContext';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Admin from './pages/Admin';
import BookNews from './pages/BookNews';
import Library from './pages/Library';
import Support from './pages/Support';
import './App.css';

function App() {
  return (
    <AuthProvider>
      <BookProvider>
        <Router>
          <div className="App">
            <Header />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/book/:id" element={<BookDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/login" element={<Login />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/order" element={<Home />} />
                <Route path="/promotions" element={<Home />} />
                <Route path="/support" element={<Support />} />
                <Route path="/news" element={<BookNews />} />
                <Route path="/library" element={<Library />} />
                <Route path="/about" element={<Home />} />
              </Routes>
            </main>
          </div>
        </Router>
      </BookProvider>
    </AuthProvider>
  );
}

export default App;

