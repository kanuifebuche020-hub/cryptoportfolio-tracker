export default function TransactionList({ transactions }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatAddress = (address) => {
    if (!address) return 'Unknown';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <div className="space-y-2 max-h-64 overflow-y-auto">
      {transactions.slice(0, 5).map((tx, index) => (
        <div key={index} className="flex justify-between items-start text-sm bg-slate-600 rounded p-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                tx.type === 'in' ? 'bg-green-900 text-green-200' : 'bg-red-900 text-red-200'
              }`}>
                {tx.type === 'in' ? 'Received' : 'Sent'}
              </span>
              <span className="text-slate-300 font-mono text-xs">{tx.token_symbol}</span>
            </div>
            <a
              href={`https://etherscan.io/tx/${tx.tx_hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-400 hover:text-indigo-300 text-xs font-mono truncate"
            >
              {tx.tx_hash.slice(0, 16)}...
            </a>
            <p className="text-slate-400 text-xs mt-1">{formatDate(tx.timestamp)}</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-slate-100">{parseFloat(tx.value).toFixed(4)}</p>
          </div>
        </div>
      ))}
    </div>
  );
}