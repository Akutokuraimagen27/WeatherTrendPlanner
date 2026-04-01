import { useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

const TrendChart = ({ dailyData }) => {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef.current && dailyData && dailyData.length > 0) {
      console.log('Rendering chart with data:', dailyData);
      const ctx = chartRef.current.getContext('2d');
      
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const temps = dailyData.map(d => d.temp);
      console.log('Temps:', temps);

      chartInstance.current = new Chart(ctx, {
        type: 'line',
        data: {
          labels: dailyData.map(d => d.date),
          datasets: [{
            label: 'Temperature (°C)',
            data: temps,
            borderColor: '#ff4444',
            backgroundColor: 'rgba(255, 68, 68, 0.2)',
            borderWidth: 5,
            tension: 0,
            fill: true,
            pointBackgroundColor: '#ff4444',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 3,
            pointRadius: 8,
            pointHoverRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: {
            intersect: false,
            mode: 'index'
          },
          scales: {
            y: {
              type: 'linear',
              min: 5,
              max: 30,
              ticks: {
                stepSize: 5,
                callback: function(value) {
                  if ([5, 15, 20, 25, 30].includes(value)) {
                    return value;
                  }
                  return null;
                },
                color: '#333'
              },
              grid: {
                drawBorder: true,
                color: '#ddd'
              }
            },
            x: {
              ticks: {
                color: '#333'
              },
              grid: {
                drawBorder: true,
                color: '#ddd'
              }
            }
          },
          plugins: {
            legend: {
              display: true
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
    <div style={{ height: '400px', position: 'relative' }}>
      <h3 style={{ marginBottom: '10px' }}>Temperature Trend (Next 7 Days)</h3>
      <div style={{height: '350px', position: 'relative'}}>
        <canvas ref={chartRef}></canvas>
      </div>
    </div>
  );
};

export default TrendChart;

