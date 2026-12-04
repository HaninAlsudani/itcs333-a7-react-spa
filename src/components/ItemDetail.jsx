import React from 'react';

export default function ItemDetail({ item, onClose }) {
  if (!item) {
    return null;
  }

  return (
    <section aria-label="Item details">
      <h2>Item Details</h2>
      <p>Name: {item.name}</p>
      {item.price !== undefined && <p>Price: ${item.price}</p>}
      {item.description && <p>Description: {item.description}</p>}
      {onClose && (
        <button type="button" onClick={onClose}>
          Back to list
        </button>
      )}
    </section>
  );
}