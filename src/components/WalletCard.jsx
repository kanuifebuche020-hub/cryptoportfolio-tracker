import { useState, useEffect } from 'react';
import { getWalletBalance, getWalletTransactions, deleteWallet } from '../api';
import TransactionList from './TransactionList';

export default function WalletCard({
  wallet,
  icon,
  isExpanded,
  onToggleExpand,
  onWalletRemoved,
}) {
  const [balance, setBalance] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (isExpanded) {
      loadWalletData();
    }
  }, [isExpanded]);

  const loadWalletData = async () => {
    try {
      setLoading(true);
      const [balanceRes, txRes] = await Promise.all([
        getWalletBalance(wallet.id),
        getWalletTransactions(wallet.id),
      ]);
      setBalance(balanceRes.data);
      setTransactions(txRes.data);
    } catch (error) {
      console.error('Error loading wallet data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm(`Delete wallet "${wallet.label}"?`)) {
      try {
        setDeleting(true);
        await deleteWallet(wallet.id);
        onWalletRemoved();
      } catch (error) {
        console.error('Error deleting wallet:', error);
        alert('Failed to delete wallet');
      } finally {
        setDeleting(false);
      }
    }
  };

  const blockchainColors = {
    ethereum: 'from-indigo-500 to-indigo-600',
    bitcoin: 'from-orange-500 to-orange-600',
    solana: 'from-purple-500 to-pink-600',
  };

  const blockchainLabels = {
    ethereum: 'Ethereum',
    bitcoin: 'Bitcoin',
    solana: 'Solana',
  };

  return (
    <div
      className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden hover:border-slate-600 transition cursor-pointer"
      onClick={onToggleExpand}
    >
      <div
        className={`bg-gradient-to-r ${blockchainColors[wallet.blockchain]} p-4 flex items-start justify-between`}
      >
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">{icon}</span>
            <div>
              <p className="font-semibold">{wallet.label}</p>
              <p className="text-sm opacity-75">{blockchainLabels[wallet.blockchain]}</p>
            </div>
          </div>
          <p className="text-xs opacity-70 font-mono">
            {wallet.address.slice(0, 10)}...{wallet.address.slice(-8)}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleDelete();
          }}
          disabled={deleting}
          className="px-3 py-1 bg-red-500 hover:bg-red-600 disabled:opacity-50 rounded text-sm font-medium transition"
        >
          {deleting ? 'Deleting...' : '✕'}
        </button>
      </div>

      <div className="p-4">
        {isExpanded ? (
          <>
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin">
                  <div className="w-6 h-6 border-2 border-indigo-500 border-t-purple-500 rounded-full"></div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {balance && (
                  <div className="bg-slate-700 rounded p-4">
                    <p className="text-slate-400 text-sm">Balance</p>
                    <p className="text-2xl font-bold text-indigo-400">
                      {balance.balance} {wallet.blockchain === 'ethereum' ? 'ETH' : wallet.blockchain === 'bitcoin' ? 'BTC' : 'SOL'}
                    </p>
                    {balance.tokens && Object.keys(balance.tokens).length > 0 && (
                      <div className="mt-3 space-y-2">
                        <p className="text-slate-400 text-xs font-semibold">Tokens</p>
                        {Object.entries(balance.tokens).map(([symbol, data]) => (
                          <div key={symbol} className="text-sm text-slate-300">
                            {data.balance.toFixed(4)} {symbol}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {transactions.length > 0 && (
                  <div className="border-t border-slate-700 pt-4">
                    <p className="font-semibold mb-3 text-sm">Recent Transactions</p>
                    <TransactionList transactions={transactions} />
                  </div>
                )}

                {transactions.length === 0 && !loading && (
                  <p className="text-slate-400 text-sm text-center py-4">No transactions found</p>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="text-slate-400 text-sm">Click to expand</div>
        )}
      </div>
    </div>
  );
}