# 🌤️ WeatherTrendPlanner

Modern React weather app with 7-day forecasts, trends, insights & responsive design.

## ✨ Features
- **Current Weather** for any city
- **7-Day Temperature Trends** (straight-line Chart.js graphs)
- **Smart Insights** - Best outdoor days, rain alerts, temp warnings
- **Responsive** white-theme cards with borders
- **Works Offline** after first API call (React cache)

## 🚀 Quick Start
```bash
npm install
npm run dev
```
Open http://localhost:5173

## 📱 Demo
Enter city → Current weather → Full-width trend graph → Insights below

## 🛠 Tech Stack
- React 18 + Vite
- Chart.js for graphs
- OpenWeatherMap API
- Tailwind-inspired CSS (pure CSS modules)

## 🔧 API Key
Uses free OpenWeatherMap API key (built-in). Get your own:
```
https://openweathermap.org/api
```
Replace `API_KEY` in `src/App.jsx`

## 🚀 Deploy
```
npm i -g vercel
vercel --prod
```

## 📁 Structure
```
src/
├── App.jsx          - Main app + API logic
├── components/
│   ├── CurrentWeather.jsx
│   ├── TrendChart.jsx     - Chart.js line graph
│   └── Insights.jsx       - AI-like recommendations
└── index.css        - White theme + card styles


