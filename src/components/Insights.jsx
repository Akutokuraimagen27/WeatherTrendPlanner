const Insights = ({ dailyData, forecastData }) => {
  if (!dailyData || dailyData.length === 0) return <div>No insights available</div>;

  // Find best day: highest avg temp
  const bestDay = dailyData.reduce((prev, curr) => curr.temp > prev.temp ? curr : prev);
  
  // Check for warnings
  const warnings = [];
  dailyData.forEach(day => {
    if (day.temp > 35) warnings.push(`Heat warning on ${day.date}: ${day.temp}°C`);
    if (day.temp < 5) warnings.push(`Cold warning on ${day.date}: ${day.temp}°C`);
  });

  // Rain check
  const rainyCount = forecastData.list.filter(item => item.weather[0].main.toLowerCase().includes('rain')).length;
  const rainyDays = rainyCount > 10;

  return (
    <div className="insights">
      <h3>Insights & Recommendations</h3>
      <div className="insight">
        <strong>Best day for outdoor activities:</strong> {bestDay.date} ({Math.round(bestDay.temp)}°C)
      </div>
      {rainyDays && <div className="warning">Rain expected in forecast</div>}
      {warnings.length > 0 && (
        <div>
          {warnings.map((w, i) => <div key={i} className="warning">{w}</div>)}
        </div>
      )}
    </div>
  );
};

export default Insights;
