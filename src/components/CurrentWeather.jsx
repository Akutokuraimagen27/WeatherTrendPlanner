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
      <h2>{city}</h2>
      <p className="temp-large">{temp}°C</p>
      <p className="condition">{condition} - {description}</p>
      <p>Feels like: {Math.round(current.main.feels_like)}°C</p>
      <p>Humidity: {current.main.humidity}%</p>
    </div>
  );
};

export default CurrentWeather;
