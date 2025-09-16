# Stock Dashboard

A simple **Stock Price Dashboard** built with **React**, **TypeScript**, **Vite**, and **Tailwind CSS**.  
Displays stock symbols, current prices, and percentage changes in a responsive table.

## Features

- Fetch stock data from [Finnhub.io](https://finnhub.io/) API (or use mock data).  
- Display stock information in a clean, responsive table.  
- Loading state while fetching data.  
- Error handling for failed API requests.  
- Built with **React + TypeScript + Vite + Tailwind CSS**.  


## Installation

1. Clone the repository:

```bash
git clone https://github.com/ragasree30/react-stock-dashboard.git
cd stock-dashboard
npm install
npm run build
npm audit fix --force
npm install -D @vitejs/plugin-react-swc
npm install -D tailwindcss postcss autoprefixer
npm run dev

Open http://localhost:5174/
in your browser.
