import React from 'react';

export function Header({ cartCount, openCart, openLogin }) {
  return (
    <header>
      <div className="nav-inner container">
        <div className="brand">
          <div className="logo">DB</div>
          <div>
            <div style={{ fontWeight: 800 }}>DelishBite</div>
            <div className="muted" style={{ fontSize: 12 }}>Fresh • Local • Tasty</div>
          </div>
        </div>
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#reserve">Reserve</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
        <div className="actions">
          <button className="ghost">🌓</button>
          <button className="btn" onClick={openLogin}>Login</button>
          <div className="cart-icon" onClick={openCart}>
            🛒 <span className="cart-count">{cartCount}</span>
          </div>
        </div>
      </div>
    </header>
  );
}