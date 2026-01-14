import React, { useState, useEffect } from 'react';
import NFTCard from '../components/NFTCard';
import FilterSort from '../components/FilterSort';
import { nftData, categories, sortOptions } from '../data/nftData';

const Gallery = ({ onViewDetails }) => {
  const [nfts, setNfts] = useState(nftData);
  const [filteredNfts, setFilteredNfts] = useState(nftData);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Simulate loading with a more elegant delay
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const handleCategoryChange = (category) => {
    if (category === 'All') {
      setFilteredNfts(nfts);
    } else {
      const filtered = nfts.filter(nft => 
        nft.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredNfts(filtered);
    }
  };

  const handleSortChange = (sortOption) => {
    let sorted = [...filteredNfts];
    
    switch(sortOption) {
      case 'Newest':
        sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'Price: Low to High':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'Price: High to Low':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'Most Liked':
        sorted.sort((a, b) => b.likes - a.likes);
        break;
      case 'Most Viewed':
        sorted.sort((a, b) => b.views - a.views);
        break;
      default:
        break;
    }
    
    setFilteredNfts(sorted);
  };

  const handleSearchChange = (searchTerm) => {
    if (!searchTerm.trim()) {
      setFilteredNfts(nfts);
      return;
    }
    
    const filtered = nfts.filter(nft => 
      nft.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nft.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nft.collection.toLowerCase().includes(searchTerm.toLowerCase()) ||
      nft.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredNfts(filtered);
  };

  return (
    <div className="gallery-container">
      <header className="gallery-header">
        <div className="logo">
          <h1>ArtVerse Gallery</h1>
          <p className="tagline">Curated Digital Art Collection</p>
        </div>
        <button className="connect-wallet-btn">
          <span>Connect Wallet</span>
        </button>
      </header>

      <FilterSort
        categories={categories}
        sortOptions={sortOptions}
        onCategoryChange={handleCategoryChange}
        onSortChange={handleSortChange}
        onSearchChange={handleSearchChange}
      />

      {isLoading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading Digital Artworks...</p>
        </div>
      ) : (
        <>
          <div className="results-info">
            <span className="results-count">
              Showing <span>{filteredNfts.length}</span> of {nfts.length} Artworks
            </span>
          </div>
          
          {filteredNfts.length === 0 ? (
            <div className="no-results">
              <div className="no-results-icon">🎨</div>
              <h3>No Artworks Found</h3>
              <p>Try adjusting your search terms or explore different categories</p>
            </div>
          ) : (
            <div className="nft-grid">
              {filteredNfts.map((nft, index) => (
                <NFTCard 
                  key={nft.id} 
                  nft={nft} 
                  onViewDetails={onViewDetails}
                  delay={index * 100}
                />
              ))}
            </div>
          )}
        </>
      )}

      <footer className="gallery-footer">
        <p>
          ArtVerse Gallery showcases premium digital artworks from visionary artists worldwide. 
          Each piece is a unique NFT authenticated on the blockchain, ensuring provenance and ownership.
        </p>
        <div className="footer-links">
          <a href="#">About</a>
          <a href="#">Artists</a>
          <a href="#">Collections</a>
          <a href="#">Support</a>
          <a href="#">Contact</a>
        </div>
      </footer>
    </div>
  );
};

export default Gallery;