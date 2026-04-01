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

## ☁️ Vercel Deployment
1. Install Vercel CLI: `npm i -g vercel`
2. Get **free OpenWeather API key**: [openweathermap.org/api](https://openweathermap.org/api)
3. Copy `.env.example` to `.env` and add `VITE_API_KEY=your_key` (local test)
4. `vercel login` → `vercel` (deploys from current dir)
5. Add `VITE_API_KEY` in Vercel dashboard: Project Settings > Environment Variables (all envs)
6. `vercel --prod` or connect git repo for auto-deploys

_Note: App shows clear error if API key missing._

## 📱 Demo
Enter city → Current weather → Full-width trend graph → Insights below

## 🛠 Tech Stack
- React 18 + Vite
- Chart.js for graphs
