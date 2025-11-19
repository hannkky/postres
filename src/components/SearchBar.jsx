import React from 'react';

export function SearchBar({ value, onChange }) {
  return (
    <label className="search-bar">
      <span role="img" aria-hidden="true">
        🔍
      </span>
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Buscar postres o bebidas dulces"
      />
    </label>
  );
}

