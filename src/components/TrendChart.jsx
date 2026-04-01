import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

Chart.register(); // Ensure all controllers registered

const TrendChart = ({ dailyData }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef.current && dailyData && dailyData.length > 0) {
      const ctx = chartRef.current.getContext('2d');
      
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: dailyData.map(d => d.date),
          datasets: [{
            label: 'Temperature (°C)',
            data: dailyData.map(d => d.temp),
            borderColor: 'rgb(99, 102, 241)',
            backgroundColor: 'rgba(99, 102, 241, 0.2)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: {
              beginAtZero: false,
              title: { display: true, text: 'Temperature (°C)' }
            },
            x: {
              title: { display: true, text: 'Date' }
            }
          }
        }
      });
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, [dailyData]);

  return (
    <div className="chart-container">
      <h3>Temperature Trend (Next 5 Days)</h3>
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default TrendChart;

