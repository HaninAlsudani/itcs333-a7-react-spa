import React from 'react';

export default function ItemList({ items, selectedId, onSelect }) {
  function handleItemClick(item) {
    onSelect(item);
  }

  return (
    <section aria-label="Items list">
      <h2>Items</h2>
      <ul>
        {items.map(function (item) {
          const isSelected = item.id === selectedId;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={function () {
                  handleItemClick(item);
                }}
                aria-pressed={isSelected}
              >
                {item.name}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}