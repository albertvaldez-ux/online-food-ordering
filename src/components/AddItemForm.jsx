import React, { useState } from 'react';

export default function AddItemForm({ onAddMenuItem }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = e => {
    e.preventDefault();
    if(!name.trim() || !price || Number(price) <= 0 || isNaN(price)) {
      alert('Please input valid name and price.');
      return;
    }
    onAddMenuItem({
      name: name.trim(),
      price: Number(price),
      image: image.trim() || "https://via.placeholder.com/80?text=No+Image"
    });
    setName('');
    setPrice('');
    setImage('');
  };

  const handleReset = () => {
    setName('');
    setPrice('');
    setImage('');
  };

  return (
    <form className="add-item-form" onSubmit={handleSubmit}>
      <h3>Add New Menu Item</h3>
      <label>
        Name:
        <input 
          type="text" 
          value={name} 
          onChange={e => setName(e.target.value)} 
          required 
        />
      </label>
      <label>
        Price:
        <input 
          type="number" 
          min="0.01" 
          step="0.01" 
          value={price} 
          onChange={e => setPrice(e.target.value)} 
          required 
        />
      </label>
      <label>
        Image URL:
        <input 
          type="url" 
          placeholder="Optional image URL"
          value={image} 
          onChange={e => setImage(e.target.value)} 
        />
      </label>
      <button type="submit">Add Item</button>
      <button type="button" onClick={handleReset}>Reset</button>
    </form>
  );
}