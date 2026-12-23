import React from 'react';
import Product from './Product.js';
import DetailPage from './DetailPage.js';
import Rendering from './Rendering.js';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/home" element={<Product />} />
        <Route path='/detail-page' element={<DetailPage />} />
          <Route path='/render' element={<Rendering />} />
      </Routes>
    </BrowserRouter>
  );
}
