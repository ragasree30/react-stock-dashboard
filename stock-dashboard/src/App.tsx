import { useEffect, useState } from "react";
import { fetchStockData } from "./api";
import type { StockData } from "./api";

const symbols = ["AAPL", "GOOGL", "MSFT", "AMZN"];

export default function App() {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetchStockData(symbols)
      .then(setStocks)
      .catch(() => setError("Failed to fetch stock data"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Stock Dashboard</h1>
      <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="py-2 px-4 border">Symbol</th>
            <th className="py-2 px-4 border">Price</th>
            <th className="py-2 px-4 border">Change %</th>
          </tr>
        </thead>
        <tbody>
          {stocks.map(stock => (
            <tr key={stock.symbol}>
              <td className="py-2 px-4 border">{stock.symbol}</td>
              <td className="py-2 px-4 border">{stock.c.toFixed(2)}</td>
              <td
                className={`py-2 px-4 border ${
                  stock.dp >= 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {stock.dp.toFixed(2)}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
