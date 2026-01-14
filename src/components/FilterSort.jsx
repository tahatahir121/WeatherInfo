import React, { useState } from 'react';

const FilterSort = ({ 
  categories, 
  sortOptions, 
  onCategoryChange, 
  onSortChange, 
  onSearchChange 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('Newest');

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearchChange(value);
  };

  const handleCategoryChange = (e) => {
    const value = e.target.value;
    setSelectedCategory(value);
    onCategoryChange(value);
  };

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSelectedSort(value);
    onSortChange(value);
  };

  return (
    <div className="filter-sort-container">
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search NFTs, artists, collections..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
        <span className="search-icon">🔍</span>
      </div>

      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="category" className="filter-label">
            <span className="filter-icon">🗂️</span> Category
          </label>
          <select 
            id="category"
            value={selectedCategory}
            onChange={handleCategoryChange}
            className="filter-select"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="sort" className="filter-label">
            <span className="filter-icon">📊</span> Sort By
          </label>
          <select 
            id="sort"
            value={selectedSort}
            onChange={handleSortChange}
            className="filter-select"
          >
            {sortOptions.map(option => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="stats">
          <div className="stat-item">
            <span className="stat-value">1,248</span>
            <span className="stat-label">NFTs</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">89</span>
            <span className="stat-label">Artists</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterSort;