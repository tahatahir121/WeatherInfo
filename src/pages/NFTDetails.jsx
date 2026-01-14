import React, { useState, useEffect } from 'react';
import { nftData } from '../data/nftData';

const NFTDetails = ({ nft, onBack }) => {
  const [liked, setLiked] = useState(false);
  const [relatedNFTs, setRelatedNFTs] = useState([]);

  useEffect(() => {
    if (nft) {
      // Get related NFTs from the same collection
      const related = nftData
        .filter(item => item.collection === nft.collection && item.id !== nft.id)
        .slice(0, 4);
      setRelatedNFTs(related);
    }
  }, [nft]);

  if (!nft) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading NFT details...</p>
      </div>
    );
  }

  const handleLike = () => {
    setLiked(!liked);
  };

  const handleBuy = () => {
    // Create elegant purchase confirmation
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.9);
      backdrop-filter: blur(20px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2000;
      animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
      <div style="
        background: white;
        padding: 3rem;
        border-radius: 20px;
        border: 1px solid #E5E5E5;
        max-width: 500px;
        text-align: center;
        animation: slideUp 0.4s ease;
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.25);
      ">
        <div style="font-size: 3rem; margin-bottom: 1rem;">✨</div>
        <h3 style="color: #000000; margin-bottom: 1rem; font-size: 1.8rem; font-family: 'Playfair Display', serif;">
          Purchase Confirmation
        </h3>
        <p style="color: #666666; margin-bottom: 2rem; line-height: 1.6;">
          You are about to purchase <strong>${nft.name}</strong> by <strong>${nft.artist}</strong> for <strong>${nft.price} ETH</strong>.
        </p>
        <div style="display: flex; gap: 1rem; justify-content: center;">
          <button id="confirm-purchase" style="
            background: linear-gradient(135deg, #5a5a5a, #000000);
            color: white;
            border: none;
            padding: 1rem 2rem;
            border-radius: 12px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          ">Confirm Purchase</button>
          <button id="cancel-purchase" style="
            background: white;
            color: #000000;
            border: 2px solid #000000;
            padding: 1rem 2rem;
            border-radius: 12px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
            text-transform: uppercase;
            letter-spacing: 0.5px;
          ">Cancel</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelector('#confirm-purchase').onclick = () => {
      modal.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => {
        modal.remove();
        alert(`🎉 Successfully purchased "${nft.name}"!`);
      }, 300);
    };
    
    modal.querySelector('#cancel-purchase').onclick = () => {
      modal.style.animation = 'fadeOut 0.3s ease';
      setTimeout(() => modal.remove(), 300);
    };
    
    modal.onclick = (e) => {
      if (e.target === modal) {
        modal.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => modal.remove(), 300);
      }
    };
  };

  return (
    <div className="nft-details-content">
      <div className="details-content">
        <div className="image-section">
          <div className="main-image">
            <img 
              src={nft.imageUrl} 
              alt={nft.name} 
              className="nft-detail-image" 
            />
            <button 
              className={`like-btn ${liked ? 'liked' : ''}`}
              onClick={handleLike}
            >
              {liked ? '❤️' : '🤍'} {liked ? nft.likes + 1 : nft.likes}
            </button>
          </div>
          
          <div className="image-actions">
            <button className="action-btn" onClick={() => window.open(nft.imageUrl, '_blank')}>
              <span>🔍</span> Full Size
            </button>
            <button className="action-btn" onClick={() => navigator.clipboard.writeText(window.location.href)}>
              <span>🔗</span> Share
            </button>
            <button className="action-btn" onClick={() => alert('Added to favorites!')}>
              <span>⭐</span> Favorite
            </button>
          </div>
        </div>

        <div className="info-section">
          <div className="nft-header">
            <div>
              <h1 className="nft-name">{nft.name}</h1>
              <p className="nft-collection-detail">
                {nft.collection} • {nft.category}
              </p>
            </div>
            <div className="price-display">
              <span className="current-price">{nft.price} ETH</span>
              <span className="usd-price">≈ ${(nft.price * 1800).toLocaleString()}</span>
            </div>
          </div>

          <div className="artist-info">
            <img src={nft.artistAvatar} alt={nft.artist} className="artist-avatar-large" />
            <div>
              <h3>ARTIST</h3>
              <p className="artist-name">{nft.artist}</p>
              <p style={{ color: '#666666', fontSize: '0.95rem' }}>Digital Creator</p>
            </div>
          </div>

          <div className="description-section">
            <h2>About This Artwork</h2>
            <p className="description-text">{nft.description}</p>
          </div>

          <div className="attributes-section">
            <h2>Attributes</h2>
            <div className="attributes-grid">
              {nft.attributes.map((attr, index) => (
                <div key={index} className="attribute-card">
                  <span className="attribute-type">{attr.trait_type}</span>
                  <span className="attribute-value">{attr.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="owner-section">
            <h2>Ownership Details</h2>
            <div className="owner-info">
              <div>
                <p className="owner-label">OWNER</p>
                <p className="owner-address">{nft.ownerName}</p>
                <p className="owner-wallet">{nft.owner}</p>
              </div>
              <div>
                <p className="owner-label">TOKEN ID</p>
                <p className="token-id">{nft.tokenId}</p>
              </div>
            </div>
          </div>

          <div className="history-section">
            <h2>Price History</h2>
            <div className="history-timeline">
              {nft.history.map((event, index) => (
                <div key={index} className="history-event">
                  <div className="event-dot"></div>
                  <div className="event-content">
                    <span className="event-type">{event.event}</span>
                    <span className="event-date">{event.date}</span>
                    <span className="event-price">{event.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="action-buttons">
            <button className="buy-btn" onClick={handleBuy}>
              <span>🛒</span> Buy Now
            </button>
            <button className="offer-btn" onClick={() => alert('Make offer feature coming soon!')}>
              <span>💎</span> Make Offer
            </button>
            <button className="favorite-btn" onClick={() => alert('Added to favorites!')}>
              <span>⭐</span> Add to Collection
            </button>
          </div>
        </div>
      </div>

      {relatedNFTs.length > 0 && (
        <div className="related-nfts">
          <h2>More from This Collection</h2>
          <div className="related-grid">
            {relatedNFTs.map(relatedNFT => (
              <button 
                key={relatedNFT.id} 
                onClick={() => alert(`Viewing ${relatedNFT.name}`)}
                className="related-card"
              >
                <img src={relatedNFT.imageUrl} alt={relatedNFT.name} />
                <div className="related-info">
                  <h4>{relatedNFT.name}</h4>
                  <p>{relatedNFT.price} ETH</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NFTDetails;