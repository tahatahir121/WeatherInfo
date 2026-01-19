import React from 'react';
import './WeatherDisplay.css';

const WeatherDisplay = ({ data }) => {
  if (!data) return null;

  const getWeatherIcon = (condition) => {
    const icons = {
      'Clear': '☀️',
      'Clouds': '☁️',
      'Rain': '🌧️',
      'Snow': '❄️',
      'Thunderstorm': '⛈️',
      'Drizzle': '🌦️',
      'Mist': '🌫️',
      'Smoke': '💨',
      'Haze': '🌫️',
      'Dust': '💨',
      'Fog': '🌫️',
      'Sand': '💨',
      'Ash': '💨',
      'Squall': '💨',
      'Tornado': '🌪️'
    };
    return icons[condition] || '🌤️';
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="weather-card">
      <div className="weather-header">
        <h2 className="city-name">{data.name}, {data.sys.country}</h2>
        <p className="weather-date">{formatDate(data.dt)}</p>
      </div>
      
      <div className="weather-main">
        <div className="temperature-section">
          <div className="temperature-icon">
            {getWeatherIcon(data.weather[0].main)}
          </div>
          <div className="temperature-value">
            <span className="temp">{Math.round(data.main.temp)}</span>
            <span className="temp-unit">°C</span>
          </div>
        </div>
        
        <div className="weather-condition">
          <h3>{data.weather[0].main}</h3>
          <p>{data.weather[0].description}</p>
        </div>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Feels Like</span>
          <span className="detail-value">{Math.round(data.main.feels_like)}°C</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{data.main.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{data.wind.speed} m/s</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{data.main.pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Visibility</span>
          <span className="detail-value">{(data.visibility / 1000).toFixed(1)} km</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Min/Max Temp</span>
          <span className="detail-value">
            {Math.round(data.main.temp_min)}°/{Math.round(data.main.temp_max)}°
          </span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;