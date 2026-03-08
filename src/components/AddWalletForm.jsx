import { useState } from 'react';
import { addWallet } from '../api';

export default function AddWalletForm({ onWalletAdded }) {
  const [formData, setFormData] = useState({
    address: '',
    label: '',
    blockchain: 'ethereum',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const blockchains = [
    { value: 'ethereum', label: 'Ethereum', icon: '⟠' },
    { value: 'bitcoin', label: 'Bitcoin', icon: '₿' },
    { value: 'solana', label: 'Solana', icon: '◎' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.address.trim()) {
      setError('Please enter a wallet address');
      return;
    }
    if (!formData.label.trim()) {
      setError('Please enter a wallet label');
      return;
    }

    setLoading(true);
    try {
      await addWallet(formData.address, formData.label, formData.blockchain);
      setFormData({ address: '', label: '', blockchain: 'ethereum' });
      setError('');
      onWalletAdded();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to add wallet');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-lg border border-indigo-500/50 p-8 mb-8 shadow-xl">
      <h2 className="text-2xl font-bold mb-6">Add New Wallet</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Blockchain</label>
            <select
              name="blockchain"
              value={formData.blockchain}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            >
              {blockchains.map(bc => (
                <option key={bc.value} value={bc.value}>
                  {bc.icon} {bc.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Wallet Label</label>
            <input
              type="text"
              name="label"
              value={formData.label}
              onChange={handleChange}
              placeholder="e.g., Trading Wallet, Cold Storage"
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Wallet Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter wallet address..."
              className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono text-sm"
            />
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg text-red-300 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition duration-200"
        >
          {loading ? 'Adding Wallet...' : 'Add Wallet'}
        </button>
      </form>
    </div>
  );
}