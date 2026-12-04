import React, { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function validateFormData(rawName, rawPrice) {
    const cleanName = rawName.trim();
    if (cleanName === '' || cleanName.length === 0) {
      return { isValid: false, message: 'Name is required.' };
    }

    const cleanPrice = rawPrice.trim();
    if (cleanPrice !== '') {
      const numericPrice = Number(cleanPrice);
      if (isNaN(numericPrice) || !isFinite(numericPrice)) {
        return { isValid: false, message: 'Cost must be a valid number.' };
      }
    }

    return { isValid: true, cleanName: cleanName, cleanPrice: cleanPrice };
  }

  function handleNameChange(e) {
    setName(e.target.value);
  }

  function handlePriceChange(e) {
    setPrice(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const result = validateFormData(name, price);
    if (!result.isValid) {
      setError(result.message);
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      const newItem = {
        name: result.cleanName,
        ...(result.cleanPrice !== '' ? { price: Number(result.cleanPrice) } : {}),
      };
      await onAdd(newItem);
      setName('');
      setPrice('');
    } catch (err) {
      setError(err && err.message ? err.message : 'Failed to add item.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>Add Item</h2>
      <div>
        <label htmlFor="item-name">Name</label>
        <input
          id="item-name"
          name="name"
          type="text"
          value={name}
          onChange={handleNameChange}
        />
      </div>
      <div>
        <label htmlFor="item-price">Cost</label>
        <input
          id="item-price"
          name="price"
          type="number"
          step="any"
          value={price}
          onChange={handlePriceChange}
        />
      </div>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Item'}
      </button>
    </form>
  );
}