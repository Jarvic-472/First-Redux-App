import './App.css'
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Laptops from './components/Laptops';
import Mobiles from './components/Mobiles';
import Watches from './components/Watches';
import Cart from './components/Cart';

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/laptops" element={<Laptops />} />
        <Route path="/mobiles" element={<Mobiles />} />
        <Route path="/watches" element={<Watches />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/" element={<Laptops />} />
      </Routes>
    </Router>
  );
};
export default App;

