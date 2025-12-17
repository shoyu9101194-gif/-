import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function CurrencyConverter() {
  const [rates, setRates] = useState({});
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("TWD");
  const [to, setTo] = useState("USD");
  const [result, setResult] = useState(null);

  useEffect(() => {
    // 示意用：實務上可改成 exchangerate.host 或台灣銀行 API
    fetch("https://api.exchangerate.host/latest?base=TWD")
      .then((res) => res.json())
      .then((data) => setRates(data.rates || {}));
  }, []);

  const convert = () => {
    if (!rates[to]) return;
    setResult((amount * rates[to]).toFixed(2));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardContent className="space-y-4">
          <h1 className="text-xl font-bold">💱 新台幣匯率換算</h1>

          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full border p-2 rounded"
            placeholder="輸入金額"
          />

          <div className="flex gap-2">
            <select value={from} onChange={(e) => setFrom(e.target.value)} className="flex-1 border p-2 rounded">
              <option value="TWD">TWD 新台幣</option>
            </select>

            <select value={to} onChange={(e) => setTo(e.target.value)} className="flex-1 border p-2 rounded">
              {Object.keys(rates).map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <Button className="w-full" onClick={convert}>換算</Button>

          {result && (
            <div className="text-center text-lg font-semibold">
              結果：{result} {to}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
