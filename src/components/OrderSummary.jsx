import React from 'react';

export default function OrderSummary({ cartItems, onCheckout }) {
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section className="order-summary">
      <h3>Order Summary</h3>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          <ul>
            {cartItems.map(({ id, name, price, quantity, image }) => (
              <li key={id}>
                <img 
                  src={image} 
                  alt={name} 
                />
                <span>{name} x {quantity} = ₱{(price * quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <h4>Total: ₱{total.toFixed(2)}</h4>
          <button 
            className="checkout-btn"
            onClick={onCheckout} 
            disabled={cartItems.length === 0}
          >
            Checkout
          </button>
        </>
      )}
    </section>
  );
}