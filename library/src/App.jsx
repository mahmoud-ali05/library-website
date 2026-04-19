import './app.css';
import Navbar from './components/navbar/navbar.jsx';
import Footer from './components/footer/footer.jsx';
import Card from './components/cards/card.jsx';
import BookDetails from './components/book details/book.jsx';
import Cart from './components/cart/cart.jsx';
import Login from './components/login/login.jsx';
import Register from './components/login/register.jsx';
import About from './components/About us/about.jsx';
import { Routes, Route } from 'react-router-dom';
import { useState } from 'react';

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="App">
      <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <Routes>
        {/* Home route: show cards and footer */}
        <Route
          path="/"
          element={
            <>
              <Card searchTerm={searchTerm} />
              <Footer />
            </>
          }
        />

        {/* Book details route - matches the links in Card ("/book/:id") */}
        <Route path="/book/:id" element={<BookDetails />} />

        {/* Cart route */}
        <Route path="/cart" element={<Cart />} />

        {/* Login route */}
        <Route path="/login" element={<Login />} />

        {/* Register route */}
        <Route path="/register" element={<Register />} />

        {/* About Us route */}
        <Route path="/about" element={<About />} />

        {/* Contact Us route - using About for now as per instructions or placeholder */}
        <Route path="/contact" element={<About />} />

        {/* Fallback - show home */}
        <Route
          path="*"
          element={
            <>
              <Card searchTerm={searchTerm} />
              <Footer />
            </>
          }
        />
      </Routes>
    </div>
  );
}

export default App;