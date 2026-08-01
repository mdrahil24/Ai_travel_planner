"use client";

import { useState, useMemo } from "react";
import { PieChart, Plus, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/utils";

interface BudgetItem {
  id: string;
  category: string;
  label: string;
  amount: number;
}

interface BudgetCalculatorProps {
  totalBudget: number;
  currency?: string;
}

export function BudgetCalculator({ totalBudget, currency = "USD" }: BudgetCalculatorProps) {
  const [items, setItems] = useState<BudgetItem[]>([
    { id: "1", category: "Accommodation", label: "Hotel (5 nights)", amount: 600 },
    { id: "2", category: "Food", label: "Dining & Groceries", amount: 350 },
    { id: "3", category: "Transport", label: "Flights & Local Transit", amount: 400 },
    { id: "4", category: "Activities", label: "Tours & Attractions", amount: 200 },
  ]);

  const [newLabel, setNewLabel] = useState("");
  const [newAmount, setNewAmount] = useState("");

  const totalSpent = useMemo(() => items.reduce((acc, item) => acc + item.amount, 0), [items]);
  const remaining = totalBudget - totalSpent;
  const percentUsed = Math.round((totalSpent / totalBudget) * 100);

  const addItem = () => {
    if (!newLabel.trim() || !newAmount) return;
    setItems([
      ...items,
      { id: `item-${Date.now()}`, category: "Custom", label: newLabel, amount: Number(newAmount) },
    ]);
    setNewLabel("");
    setNewAmount("");
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return (
    <Card className="border-gray-200/70 dark:border-gray-800">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <PieChart className="h-5 w-5 text-emerald-500" />
          Budget Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Budget Progress Bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">
              {formatCurrency(totalSpent, currency)} of {formatCurrency(totalBudget, currency)}
            </span>
            <span className={`font-bold ${remaining >= 0 ? "text-emerald-600" : "text-red-600"}`}>
              {remaining >= 0 ? formatCurrency(remaining, currency) + " left" : formatCurrency(Math.abs(remaining), currency) + " over"}
            </span>
          </div>
          <div className="h-3 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${percentUsed > 100 ? "bg-red-500" : percentUsed > 80 ? "bg-amber-500" : "bg-emerald-500"}`}
              style={{ width: `${Math.min(percentUsed, 100)}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 text-right">{percentUsed}% used</p>
        </div>

        {/* Expense Items */}
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
              <div>
                <p className="text-sm font-semibold text-gray-800 dark:text-gray-200">{item.label}</p>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">{item.category}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-gray-900 dark:text-white">{formatCurrency(item.amount, currency)}</span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="h-6 w-6 rounded-md hover:bg-red-50 dark:hover:bg-red-900/30 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Custom Expense */}
        <div className="flex gap-2 pt-2">
          <Input
            placeholder="Expense label"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            className="flex-1 h-9 text-sm"
          />
          <Input
            type="number"
            placeholder="Amount"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            className="w-24 h-9 text-sm"
          />
          <Button variant="outline" size="sm" className="h-9" onClick={addItem}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
