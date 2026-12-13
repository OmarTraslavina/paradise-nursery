import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import plantCategories from './plants';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [showCart, setShowCart] = useState(false);

  // Número total de artículos para el ícono del carrito
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  // Una planta está "agregada" si ya está en el carrito
  const isInCart = (name) => cartItems.some((item) => item.name === name);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand">
          <span className="navbar-logo" aria-hidden="true">🌿</span>
          <div>
            <h3>Paradise Nursery</h3>
            <i>Donde la naturaleza se encuentra con la serenidad</i>
          </div>
        </div>
        <div className="navbar-links">
          <button
            className="nav-link"
            onClick={() => {
              setShowCart(false);
              onHomeClick();
            }}
          >
            Inicio
          </button>
          <button className="nav-link" onClick={() => setShowCart(false)}>
            Plantas
          </button>
          <button
            className="nav-link cart-link"
            onClick={() => setShowCart(true)}
            aria-label={`Carrito, ${totalItems} artículos`}
          >
            <svg
              className="cart-icon"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              width="38"
              height="38"
              aria-hidden="true"
            >
              <rect width="156" height="156" fill="none"></rect>
              <circle cx="80" cy="216" r="12"></circle>
              <circle cx="184" cy="216" r="12"></circle>
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              ></path>
            </svg>
            <span className="cart-count">{totalItems}</span>
          </button>
        </div>
      </nav>

      {!showCart ? (
        <div className="product-grid">
          {plantCategories.map((group) => (
            <section key={group.category}>
              <h2 className="category-title">{group.category}</h2>
              <div className="product-list">
                {group.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img
                      className="product-image"
                      src={plant.image}
                      alt={plant.name}
                    />
                    <h3 className="product-title">{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <div className="product-price">${plant.cost}</div>
                    <button
                      className="product-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.name)}
                    >
                      {isInCart(plant.name) ? 'Agregada' : 'Agregar al carrito'}
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      )}
    </div>
  );
}

export default ProductList;
