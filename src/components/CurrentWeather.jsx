import { useEffect, useState } from 'react';

const CurrentWeather = ({ forecastData }) => {
  if (!forecastData || !forecastData.list || forecastData.list.length === 0) {
    return <div className="current-weather">No current weather data available</div>;
  }

  const current = forecastData.list[0];
  const temp = Math.round(current.main.temp);
  const condition = current.weather[0].main;
  const description = current.weather[0].description;
  const city = forecastData.city ? forecastData.city.name : 'Unknown';

  return (
    <div className="current-weather">
      <div className="card-title">{city}</div>
      <div className="card-content">
        <p className="temp-large">{temp}°C</p>
        <p>{condition} - {description}</p>
        <p>Feels like: {Math.round(current.main.feels_like)}°C</p>
        <p>Humidity: {current.main.humidity}%</p>
      </div>
    </div>
  );
};

export default CurrentWeather;

