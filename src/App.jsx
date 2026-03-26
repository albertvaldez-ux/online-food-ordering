
import React, { useState } from 'react';


import PizzaImg from './assets/Pizza.jpg.avif'
import PastaImg from './assets/Pasta.jpg.jpg'
import FriesImg from './assets/Fries.jpg.jpg'
import BurgerImg from './assets/Burger.jpg.jpg'

import './index.css';

import Navbar from './components/Navbar';
import MenuList from './components/MenuList';
import Cart from './components/Cart';
import AddItemForm from './components/AddItemForm';
import OrderSummary from './components/OrderSummary.jsx';

export default function App() {
  const [menu, setMenu] = useState([
  { id: 1, name: "Pizza", price: 400, image: PizzaImg },
  { id: 2, name: "Burger", price: 185, image: BurgerImg },
  { id: 3, name: "Pasta", price: 150, image: PastaImg },
  { id: 4, name: "Fries", price: 50, image: FriesImg },
]);

  const [cart, setCart] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [checkoutMessage, setCheckoutMessage] = useState('');

  function handleAddToCart(item) {
    setCart(prev => {
      const quantity = prev[item.id]?.quantity || 0;
      return {
        ...prev,
        [item.id]: { ...item, quantity: quantity + 1 }
      };
    });
    setCheckoutMessage('');
  }

  function handleRemoveItem(itemId) {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[itemId];
      return newCart;
    });
  }

  function handleUpdateQuantity(itemId, quantity) {
    if (quantity < 1) return;
    setCart(prev => ({
      ...prev,
      [itemId]: { ...prev[itemId], quantity }
    }));
  }

  function handleSearchChange(e) {
    setSearchTerm(e.target.value);
  }

  function handleAddMenuItem(newItem) {
    const newId = menu.length ? Math.max(...menu.map(i => i.id)) + 1 : 1;
    const itemToAdd = {
      id: newId,
      name: newItem.name,
      price: newItem.price,
      image: newItem.image || "https://via.placeholder.com/80?text=No+Image"
    };
    setMenu(prev => [...prev, itemToAdd]);
  }

  function handleCheckout() {
    setCheckoutMessage("Thank you for your order! Your food is being prepared.");
    setCart({});
  }

  const filteredMenu = menu.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const cartItems = Object.values(cart);

  return (
    <>
      <Navbar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
      <main>
        <MenuList menu={filteredMenu} onAddToCart={handleAddToCart} />
        <Cart cartItems={cartItems} onRemoveItem={handleRemoveItem} onUpdateQuantity={handleUpdateQuantity} />
      </main>
      <AddItemForm onAddMenuItem={handleAddMenuItem} />
      <OrderSummary cartItems={cartItems} onCheckout={handleCheckout} />
      {checkoutMessage && (
        <div className="message">
          {checkoutMessage}
        </div>
      )}
    </>
  );
}
