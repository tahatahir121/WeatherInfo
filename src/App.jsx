import React, { useState, useEffect } from 'react';
import Gallery from './pages/Gallery';
import NFTDetails from './pages/NFTDetails';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('gallery');
  const [selectedNFT, setSelectedNFT] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Create elegant background pattern
  useEffect(() => {
    const bg = document.createElement('div');
    bg.className = 'elegant-bg';
    const grid = document.createElement('div');
    grid.className = 'bg-grid';
    bg.appendChild(grid);
    document.querySelector('.app')?.insertAdjacentElement('afterbegin', bg);
    
    return () => bg.remove();
  }, []);

  const handleViewDetails = (nft) => {
    setSelectedNFT(nft);
    setShowDetailsModal(true);
    // Prevent body scrolling when modal is open
    document.body.style.overflow = 'hidden';
  };

  const handleCloseDetails = () => {
    setShowDetailsModal(false);
    setSelectedNFT(null);
    // Re-enable body scrolling
    document.body.style.overflow = 'auto';
  };

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        handleCloseDetails();
      }
    };

    if (showDetailsModal) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [showDetailsModal]);

  return (
    <div className="app">
      {currentPage === 'gallery' && (
        <Gallery onViewDetails={handleViewDetails} />
      )}
      
      {/* NFT Details Modal */}
      <div className={`details-modal ${showDetailsModal ? 'active' : ''}`}>
        <div className="details-modal-content">
          <button 
            className="modal-close-btn"
            onClick={handleCloseDetails}
            aria-label="Close"
          >
            ×
          </button>
          {selectedNFT && (
            <NFTDetails 
              nft={selectedNFT} 
              onBack={handleCloseDetails}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;