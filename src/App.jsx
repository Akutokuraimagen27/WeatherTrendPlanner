import { useState } from 'react';
import CurrentWeather from './components/CurrentWeather';
import TrendChart from './components/TrendChart';
import Insights from './components/Insights';

function App() {
  const API_KEY = import.meta.env.VITE_API_KEY;
  if (!API_KEY) {
    return (
      <div className="weather-app" style={{padding: '2rem', textAlign: 'center'}}>
        <h1>🌤️ WeatherTrendPlanner</h1>
        <div className="error" style={{color: 'red', fontSize: '1.2rem'}}>
          ⚠️ Missing API Key! Add VITE_API_KEY to your .env file or Vercel environment variables.
          <br />
          Get free key: <a href="https://openweathermap.org/api" target="_blank" rel="noopener noreferrer">openweathermap.org/api</a>
        </div>
      </div>
    );
  }

  const [city, setCity] = useState('London');
  const [forecastData, setForecastData] = useState(null);
  const [dailyData, setDailyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchWeather = async (cityName) => {
    setLoading(true);
    setError('');
    try {
      const encodedCity = encodeURIComponent(cityName.trim());
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodedCity}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      if (!response.ok || data.cod !== '200') {
        throw new Error(data.message || 'City not found or API error. Try \"London\" or \"New York\"');
      }
      setForecastData(data);

      // Process daily averages (next 7 days)
      const dailyTemps = {};
      data.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0];
        if (!dailyTemps[date]) dailyTemps[date] = [];
        dailyTemps[date].push(item.main.temp);
      });

      const sortedDates = Object.keys(dailyTemps).sort();
      const daily = sortedDates
        .slice(0, 7)
        .map(date => ({
          date: new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
          temp: parseFloat((dailyTemps[date].reduce((a, b) => a + b, 0) / dailyTemps[date].length).toFixed(1))
        }));
      setDailyData(daily);
    } catch (err) {
      console.error('API Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <div className="weather-app">
      <h1>🌤️ WeatherTrendPlanner</h1>
      
      <form onSubmit={handleSubmit} className="search-form">
        <label htmlFor="city-input" style={{marginRight: '0.5rem', fontWeight: 'bold', color: '#333333'}}>Enter city:</label>
        <input
          id="city-input"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="e.g. London"
          className="search-input"
        />
        <button type="submit" className="search-btn" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {error && <div className="error" style={{color: 'red'}}>{error}</div>}

      {loading ? (
        <div className="loading">Loading weather data...</div>
      ) : forecastData ? (
        <>
          <CurrentWeather forecastData={forecastData} />
          <div className="content-grid">
            <TrendChart dailyData={dailyData} />
            <Insights dailyData={dailyData} forecastData={forecastData} />
          </div>
        </>
      ) : null}
    </div>
  );
}

export default App;

