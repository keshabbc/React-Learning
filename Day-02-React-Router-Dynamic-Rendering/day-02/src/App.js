import React from 'react';
import Product from './Product.js';
import DetailPage from './DetailPage.js';
import Rendering from './Rendering.js';
import Header from './Components/Header.js';
import Footer from './Components/Footer.js';
import './css/Footer.css';
import './css/Header.css';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

export default function App() {
  return (
    
    <BrowserRouter>
    <Header/>
      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/home" element={<Product />} />
        <Route path='/detail-page' element={<DetailPage />} />
          <Route path='/render' element={<Rendering />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}
