import React from 'react';

export default function Cart({ cartItems, onRemoveItem, onUpdateQuantity }) {
  return (
    <section className="cart">
      <h2>Your Cart</h2>
      {cartItems.length === 0 && <p>Cart is empty.</p>}
      <ul>
        {cartItems.map(({ id, name, price, quantity, image }) => (
          <li key={id}>
            <img
              src={image}
              alt={name}
            />
            <div style={{ flexGrow: 1 }}>
              <div><strong>{name}</strong></div>
              <div>
                Price: ₱{price.toFixed(2)} | Quantity: 
                <input 
                  type="number" 
                  min="1" 
                  className="cart-item-qty"
                  value={quantity} 
                  onChange={e => onUpdateQuantity(id, Number(e.target.value))}
                  style={{ marginLeft: "0.5rem" }}
                />
                <button 
                  className="remove-btn" 
                  onClick={() => onRemoveItem(id)}
                  style={{ marginLeft: "1rem" }}
                >
                  Remove
                </button>
              </div>
              <div>Subtotal: ₱{(price * quantity).toFixed(2)}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}