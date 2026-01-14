import React, { useState } from 'react';

const NFTCard = ({ nft, onViewDetails, delay = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    // Add a subtle animation
    const likeBtn = e.currentTarget;
    likeBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
      likeBtn.style.transform = 'scale(1)';
    }, 300);
  };

  return (
    <div 
      className="nft-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="nft-image-container">
        <img 
          src={nft.imageUrl} 
          alt={nft.name}
          className="nft-image"
          loading="lazy"
        />
        <div className="nft-badge">{nft.category}</div>
        
        <div className="nft-artist-badge">
          <img 
            src={nft.artistAvatar} 
            alt={nft.artist}
            className="artist-avatar"
          />
          <span>{nft.artist}</span>
        </div>
        
        {/* Hover overlay */}
        {isHovered && (
          <div className="image-overlay">
            <button 
              className={`overlay-like-btn ${isLiked ? 'liked' : ''}`}
              onClick={handleLike}
              aria-label={isLiked ? 'Unlike' : 'Like'}
            >
              {isLiked ? '❤️' : '🤍'}
            </button>
          </div>
        )}
      </div>

      <div className="nft-content">
        <div className="nft-header">
          <div>
            <h3 className="nft-title">{nft.name}</h3>
            <p className="nft-collection">
              {nft.collection}
            </p>
          </div>
          <div className="nft-likes" onClick={handleLike}>
            <span className="like-icon">{isLiked ? '❤️' : '🤍'}</span>
            <span>{isLiked ? nft.likes + 1 : nft.likes}</span>
          </div>
        </div>

        <p className="nft-description">
          {nft.description}
        </p>

        <div className="nft-footer">
          <div className="price-container">
            <div className="nft-price">{nft.price} ETH</div>
            <div className="nft-usd-price">≈ ${(nft.price * 1800).toLocaleString()}</div>
          </div>
          <button 
            onClick={() => onViewDetails(nft)}
            className="view-details-btn"
          >
            <span>View Details</span>
            <span className="arrow-icon">→</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;