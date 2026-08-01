"use client";

import { useState } from "react";
import { ArrowLeftRight, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const EXCHANGE_RATES: Record<string, number> = {
  USD: 1,
  EUR: 0.92,
  GBP: 0.79,
  JPY: 149.5,
  INR: 83.2,
  AUD: 1.53,
  CAD: 1.36,
  THB: 35.1,
  SGD: 1.34,
  MXN: 17.1,
};

export function CurrencyConverter() {
  const [amount, setAmount] = useState<number>(100);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");

  const convert = (value: number, from: string, to: string): number => {
    const inUSD = value / (EXCHANGE_RATES[from] || 1);
    return Math.round(inUSD * (EXCHANGE_RATES[to] || 1) * 100) / 100;
  };

  const converted = convert(amount, fromCurrency, toCurrency);

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <Card className="border-gray-200/70 dark:border-gray-800">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <ArrowLeftRight className="h-5 w-5 text-blue-500" />
          Currency Converter
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">From</label>
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="h-10 text-sm font-semibold"
            />
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full h-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-semibold px-3 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {Object.keys(EXCHANGE_RATES).map((code) => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>
          </div>

          <button
            onClick={swapCurrencies}
            className="h-10 w-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors mt-4"
          >
            <RefreshCw className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </button>

          <div className="flex-1 space-y-1.5">
            <label className="text-xs font-bold text-gray-500 uppercase">To</label>
            <div className="h-10 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex items-center px-4 text-sm font-bold text-gray-900 dark:text-white">
              {converted.toLocaleString()}
            </div>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full h-9 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm font-semibold px-3 focus:ring-2 focus:ring-blue-500 outline-none"
            >
              {Object.keys(EXCHANGE_RATES).map((code) => (
                <option key={code} value={code}>{code}</option>
              ))}
            </select>
          </div>
        </div>

        <p className="text-[10px] text-gray-400 text-center">
          Rates are approximate. 1 {fromCurrency} ≈ {convert(1, fromCurrency, toCurrency)} {toCurrency}
        </p>
      </CardContent>
    </Card>
  );
}
