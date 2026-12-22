import React from 'react';
import Product from './products.js';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/home" element={<Product />} />
      </Routes>
    </BrowserRouter>
  );
}