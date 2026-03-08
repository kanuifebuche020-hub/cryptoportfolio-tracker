import { useState } from 'react';
import WalletCard from './WalletCard';

export default function WalletList({ wallets, onWalletRemoved }) {
  const [expandedWallet, setExpandedWallet] = useState(null);

  const blockchainIcons = {
    ethereum: '⟠',
    bitcoin: '₿',
    solana: '◎',
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold mb-6">Your Wallets</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {wallets.map((wallet) => (
            <WalletCard
              key={wallet.id}
              wallet={wallet}
              icon={blockchainIcons[wallet.blockchain] || '💰'}
              isExpanded={expandedWallet === wallet.id}
              onToggleExpand={() =>
                setExpandedWallet(expandedWallet === wallet.id ? null : wallet.id)
              }
              onWalletRemoved={onWalletRemoved}
            />
          ))}
        </div>
      </div>
    </div>
  );
}