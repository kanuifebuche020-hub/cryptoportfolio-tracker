import { useState, useEffect } from 'react';
import { getWallets, getPortfolio } from './api';
import Dashboard from './components/Dashboard';
import WalletList from './components/WalletList';
import AddWalletForm from './components/AddWalletForm';

export default function App() {
  const [wallets, setWallets] = useState([]);
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const loadWallets = async () => {
    try {
      setLoading(true);
      const response = await getWallets();
      setWallets(response.data);
    } catch (error) {
      console.error('Error loading wallets:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadPortfolio = async () => {
    try {
      const response = await getPortfolio();
      setPortfolio(response.data);
    } catch (error) {
      console.error('Error loading portfolio:', error);
    }
  };

  useEffect(() => {
    loadWallets();
    loadPortfolio();
    const interval = setInterval(() => {
      loadPortfolio();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleWalletAdded = () => {
    loadWallets();
    loadPortfolio();
    setShowAddForm(false);
  };

  const handleWalletRemoved = () => {
    loadWallets();
    loadPortfolio();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <nav className="bg-slate-950 border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center font-bold">
                ₿
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                Crypto Wallet Tracker
              </h1>
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg hover:opacity-90 transition font-semibold"
            >
              {showAddForm ? 'Cancel' : '+ Add Wallet'}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showAddForm && <AddWalletForm onWalletAdded={handleWalletAdded} />}

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin">
              <div className="w-12 h-12 border-4 border-indigo-500 border-t-purple-500 rounded-full"></div>
            </div>
            <p className="mt-4 text-slate-400">Loading wallets...</p>
          </div>
        ) : (
          <div className="space-y-8">
            {portfolio && <Dashboard portfolio={portfolio} />}
            {wallets.length > 0 ? (
              <WalletList wallets={wallets} onWalletRemoved={handleWalletRemoved} />
            ) : (
              <div className="text-center py-12 bg-slate-800 rounded-lg border border-slate-700">
                <p className="text-slate-400">No wallets yet. Add one to get started!</p>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}