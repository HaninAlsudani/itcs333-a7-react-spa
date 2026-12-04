import React, { useCallback, useEffect, useState } from 'react';
import ItemList from './components/ItemList.jsx';
import ItemDetail from './components/ItemDetail.jsx';
import AddItemForm from './components/AddItemForm.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchItems = useCallback(async function () {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('/api/items');
      if (!response.ok) {
        throw new Error('Failed to load items.');
      }
      const data = await response.json();
      setItems(Array.isArray(data) ? data : data.items || []);
    } catch (err) {
      setError(err && err.message ? err.message : 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(
    function () {
      fetchItems();
    },
    [fetchItems]
  );

  async function handleAddItem(itemData) {
    const response = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(itemData),
    });
    if (!response.ok) {
      throw new Error('Failed to save item.');
    }
    const createdItem = await response.json();
    setItems(function (prevItems) {
      return [...prevItems, createdItem];
    });
  }

  function handleSelectItem(item) {
    setSelectedItem(item);
  }

  function handleCloseDetail() {
    setSelectedItem(null);
  }

  return (
    <div>
      <h1>Items</h1>

      <AddItemForm onAdd={handleAddItem} />

      {loading && <p role="status">Loading items...</p>}
      {!loading && error && <p role="alert">Error: {error}</p>}

      {!loading && !error && (
        <>
          <ItemList
            items={items}
            selectedId={selectedItem ? selectedItem.id : null}
            onSelect={handleSelectItem}
          />
          <ItemDetail item={selectedItem} onClose={handleCloseDetail} />
        </>
      )}
    </div>
  );
}