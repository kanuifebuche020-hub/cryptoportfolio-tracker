import { useState, useMemo } from 'react';
import { Pie, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard({ portfolio }) {
  const { totalValue, wallets } = portfolio;

  const chartData = useMemo(() => {
    const labels = wallets.map((w) => w.label);
    const data = wallets.map((w) => parseFloat(w.usdValue));
    const colors = [
      '#6366f1',
      '#8b5cf6',
      '#ec4899',
      '#f43f5e',
      '#f97316',
      '#eab308',
      '#84cc16',
      '#22c55e',
    ];

    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors.slice(0, labels.length),
          borderColor: '#1e293b',
          borderWidth: 2,
        },
      ],
    };
  }, [wallets]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#cbd5e1',
          padding: 15,
          font: { size: 12 },
        },
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleColor: '#fff',
        bodyColor: '#cbd5e1',
        padding: 12,
        borderColor: '#475569',
        borderWidth: 1,
      },
    },
  };

  const cryptoDistribution = useMemo(() => {
    const distribution = {};
    wallets.forEach((w) => {
      if (!distribution[w.symbol]) {
        distribution[w.symbol] = { value: 0, balance: 0 };
      }
      distribution[w.symbol].value += parseFloat(w.usdValue);
      distribution[w.symbol].balance += parseFloat(w.balance);
    });

    const labels = Object.keys(distribution);
    const data = labels.map((l) => distribution[l].value);
    const colors = ['#3b82f6', '#f59e0b', '#10b981'];

    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors.slice(0, labels.length),
          borderColor: '#1e293b',
          borderWidth: 2,
        },
      ],
    };
  }, [wallets]);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg border border-slate-600 p-6">
          <p className="text-slate-400 text-sm font-medium">Total Portfolio Value</p>
          <p className="text-4xl font-bold mt-2 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            ${totalValue}
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg border border-slate-600 p-6">
          <p className="text-slate-400 text-sm font-medium">Total Wallets</p>
          <p className="text-4xl font-bold mt-2 text-indigo-400">{wallets.length}</p>
        </div>

        <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg border border-slate-600 p-6">
          <p className="text-slate-400 text-sm font-medium">Cryptocurrencies</p>
          <p className="text-4xl font-bold mt-2 text-purple-400">
            {new Set(wallets.map((w) => w.symbol)).size}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
          <h3 className="text-lg font-semibold mb-6">Portfolio Distribution</h3>
          <div className="h-64 flex items-center justify-center">
            <Doughnut data={chartData} options={chartOptions} />
          </div>
        </div>

        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
          <h3 className="text-lg font-semibold mb-6">Crypto Holdings</h3>
          <div className="h-64 flex items-center justify-center">
            <Pie data={cryptoDistribution} options={chartOptions} />
          </div>
        </div>
      </div>

      <div className="bg-slate-800 rounded-lg border border-slate-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Holdings Summary</h3>
        <div className="space-y-3">
          {wallets.map((wallet) => (
            <div key={wallet.id} className="flex justify-between items-center p-4 bg-slate-700 rounded-lg">
              <div>
                <p className="font-medium">{wallet.label}</p>
                <p className="text-sm text-slate-400">{wallet.address.slice(0, 10)}...{wallet.address.slice(-8)}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{wallet.balance} {wallet.symbol}</p>
                <p className="text-sm text-indigo-400">${wallet.usdValue}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}