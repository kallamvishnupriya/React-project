import React, { useState } from 'react';
import { MENU } from '../data/menu';

export function Menu({ addToCart }) {
  const [filter, setFilter] = useState('all');
  const [vegOnly, setVegOnly] = useState(false);

  const items = MENU.filter(
    item => (filter === 'all' || item.cat === filter) &&
            (!vegOnly || item.veg)
  );

  return (
    <section id="menu">
      <h2>Menu</h2>

      <div className="menu-controls">
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['all','starters','mains','dessert','drinks'].map(cat => (
            <button
              key={cat}
              className={`chip ${filter===cat?'active':''}`}
              onClick={() => setFilter(cat)}
            >
              {cat.charAt(0).toUpperCase()+cat.slice(1)}
            </button>
          ))}
        </div>

        <label>
          Veg only
          <input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} />
        </label>
      </div>

      <div className="menu-grid">
        {items.map(item => (
          <div key={item.id} className="menu-item">
            <div style={{fontSize:'34px'}}>{item.emoji}</div>
            <div className="meta">
              <h4>{item.name} <span className="muted" style={{fontSize:'13px'}}>{item.veg?'• veg':''}</span></h4>
              <div className="muted" style={{fontSize:'13px'}}>{item.desc}</div>
            </div>
            <div style={{textAlign:'right'}}>
              <div className="price">₹{item.price}</div>
              <button className="add" onClick={()=>addToCart(item)}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}