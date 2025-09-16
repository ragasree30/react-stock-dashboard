// stock-dashboard/src/api.ts
// d3481h1r01qqt8snuacgd3481h1r01qqt8snuad0
import axios from "axios";

const API_KEY = "d3481h1r01qqt8snuacgd3481h1r01qqt8snuad0"; // Sign up free at Finnhub.io
const BASE_URL = "https://finnhub.io/api/v1";

export interface StockData {
  symbol: string;
  c: number; // current price
  d: number; // change
  dp: number; // change %
}

export const fetchStockData = async (symbols: string[]): Promise<StockData[]> => {
  const requests = symbols.map(symbol =>
    axios
      .get(`${BASE_URL}/quote?symbol=${symbol}&token=${API_KEY}`)
      .then(res => ({ symbol, ...res.data }))
  );
  return Promise.all(requests);
};
