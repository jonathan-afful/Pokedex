import React from 'react';
import pokeball from "../assets/pokeball-png-45330.png"
const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className="search-container">
      <img
        src={pokeball}
        alt="search"
        className="search-icon"
      />

      <input
        type="text"
        placeholder="Search Pokémon..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      {searchTerm && (
        <button
          className="clear-btn"
          onClick={() => setSearchTerm('')}
        >
          ✖
        </button>
      )}
    </div>
  );
};

export default Search;