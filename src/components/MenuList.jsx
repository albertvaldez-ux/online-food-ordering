import React from 'react';

export default function MenuList({ menu, onAddToCart }) {
  return (
    <section className="menu-list">
      <h2>Menu</h2>
      {menu.length === 0 ? (
        <p>No items found.</p>
      ) : (
        <ul>
          {menu.map(item => (
            <li key={item.id}>
              <img 
                src={item.image} 
                alt={item.name} 
              />
              <div style={{ flexGrow: 1 }}>
                <strong>{item.name}</strong> - ₱{item.price.toFixed(2)}
              </div>
              <button 
                className="add-btn" 
                onClick={() => onAddToCart(item)}
              >
                Add to Cart
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}