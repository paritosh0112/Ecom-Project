import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Homme from './Homme.jsx';
import Middle from './Middle';
import About from './About.jsx';
import Counter from './Counter.jsx';
import Login from './Login.jsx';
import Signup from './Signup.jsx';
import NotFound from './NotFound.jsx';
import Footer from './Footer.jsx';
import FetchMethod from './FetchMethod.jsx';
import MyCart from './Mycart.jsx';

const App = () => {
  const [cart, setCart] = useState([]);

  // Toggle Add/Remove Cart Item
  const toggleCartItem = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        // Remove from cart
        return prev.filter((item) => item.id !== product.id);
      } else {
        // Add to cart
        return [...prev, product];
      }
    });
  };

  return (
    <BrowserRouter>
      {/* Pass cartCount to Header so it can show number of items */}
      <Header cartCount={cart.length} />

      <Routes>
        <Route path="/" element={<Homme />} />
        <Route path="/middle-main" element={<Middle />} />
        <Route path="/about" element={<About />} />
        <Route path="/counter" element={<Counter />} />
        <Route
          path="/fetch"
          element={<FetchMethod cart={cart} toggleCartItem={toggleCartItem} />}
        />
        <Route
          path="/cart"
          element={<MyCart cart={cart} toggleCartItem={toggleCartItem} />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;
