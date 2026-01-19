import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import SearchBar from './components/SearchBar';
import WeatherDisplay from './components/WeatherDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorMessage from './components/ErrorMessage';

const API_KEY = 'b728c4feb080ddc01b446114991fcda8'; // Get one from openweathermap.org
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

function App() {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastSearchedCity, setLastSearchedCity] = useState('');

  const fetchWeatherData = async (cityName) => {
    if (!cityName.trim()) return;

    setLoading(true);
    setError(null);
    setWeatherData(null);
    setLastSearchedCity(cityName);

    try {
      const response = await axios.get(BASE_URL, {
        params: {
          q: cityName,
          appid: API_KEY,
          units: 'metric' // For Celsius, use 'imperial' for Fahrenheit
        }
      });

      setWeatherData(response.data);
      setCity('');
    } catch (err) {
      handleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  const handleApiError = (error) => {
    if (error.response) {
      switch (error.response.data.cod) {
        case '404':
          setError(`City "${lastSearchedCity}" not found. Please check the spelling and try again.`);
          break;
        case '401':
          setError('Invalid API key. Please check your API configuration.');
          break;
        case '429':
          setError('API rate limit exceeded. Please try again in a few minutes.');
          break;
        default:
          setError(`Error: ${error.response.data.message || 'Unknown error occurred'}`);
      }
    } else if (error.request) {
      setError('Network error. Please check your internet connection and try again.');
    } else {
      setError('An unexpected error occurred. Please try again.');
    }
  };

  const handleRetry = () => {
    if (lastSearchedCity) {
      fetchWeatherData(lastSearchedCity);
    }
  };

  const handleSearch = (cityName) => {
    fetchWeatherData(cityName);
  };

  // Optional: Fetch weather for a default city on initial load
  useEffect(() => {
    fetchWeatherData('London');
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">🌤️ Weather Info Dashboard</h1>
        <p className="app-subtitle">Get real-time weather information for any city</p>
      </header>

      <main className="app-main">
        <SearchBar
          city={city}
          setCity={setCity}
          onSearch={handleSearch}
          loading={loading}
        />

        <div className="content-area">
          {loading && <LoadingSpinner />}
          
          {error && !loading && (
            <ErrorMessage 
              message={error} 
              onRetry={handleRetry}
            />
          )}
          
          {weatherData && !loading && !error && (
            <WeatherDisplay data={weatherData} />
          )}
        </div>

        {weatherData && !loading && !error && (
          <div className="last-updated">
            <p>Last updated: {new Date(weatherData.dt * 1000).toLocaleTimeString()}</p>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by OpenWeatherMap API</p>
        <p className="footer-note">
          Note: Free tier API has rate limits. Please use responsibly.
        </p>
      </footer>
    </div>
  );
}

export default App;