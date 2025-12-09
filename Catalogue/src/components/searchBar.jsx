import React from "react";

export default function SearchBar({ searchQuery }) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search Products..."
        onChange={(e) => searchQuery(e.target.value)}
      />
    </div>
  );
}
