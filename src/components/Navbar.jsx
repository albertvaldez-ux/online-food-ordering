import React from 'react';

export default function Navbar({ searchTerm, onSearchChange }) {
  return (
    <nav>
      <h1>Online Food Ordering</h1>
      <input
        type="text"
        placeholder="Search menu..."
        value={searchTerm}
        onChange={onSearchChange}
      />
    </nav>
  );
}