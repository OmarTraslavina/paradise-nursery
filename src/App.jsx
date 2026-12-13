import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  return (
    <div className="app-container">
      <div className={`landing-page ${showProductList ? 'fade-out' : ''}`}>
        <div className="background-overlay">
          <div className="landing-content">
            <h1>Bienvenido a Paradise Nursery</h1>
            <div className="divider"></div>
            <p>Donde la naturaleza se encuentra con la serenidad</p>
            <button
              className="get-started-button"
              onClick={() => setShowProductList(true)}
            >
              Comenzar
            </button>
          </div>
          <div className="aboutus-container">
            <AboutUs />
          </div>
        </div>
      </div>

      {showProductList && (
        <div className="product-list-container visible">
          <ProductList onHomeClick={() => setShowProductList(false)} />
        </div>
      )}
    </div>
  );
}

export default App;
