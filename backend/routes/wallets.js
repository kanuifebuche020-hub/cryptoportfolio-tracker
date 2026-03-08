import express from 'express';
import { runQuery, runInsert } from '../database.js';
import {
  fetchEthereumBalance,
  fetchEthereumTokens,
  fetchEthereumTransactions,
  fetchBitcoinBalance,
  fetchBitcoinTransactions,
  fetchSolanaBalance,
  fetchSolanaTransactions,
  fetchCryptoPrices,
} from '../blockchainApis.js';

const router = express.Router();

router.get('/wallets', async (req, res) => {
  try {
    const wallets = await runQuery('SELECT * FROM wallets ORDER BY created_at DESC');
    res.json(wallets);
  } catch (error) {
    console.error('Error fetching wallets:', error);
    res.status(500).json({ error: 'Failed to fetch wallets' });
  }
});

router.post('/wallets', async (req, res) => {
  const { address, label, blockchain } = req.body;

  if (!address || !label || !blockchain) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const walletId = await runInsert(
      'INSERT INTO wallets (address, label, blockchain) VALUES (?, ?, ?)',
      [address, label, blockchain]
    );
    res.status(201).json({ id: walletId, address, label, blockchain });
  } catch (error) {
    if (error.message.includes('UNIQUE')) {
      res.status(400).json({ error: 'Wallet address already exists' });
    } else {
      console.error('Error adding wallet:', error);
      res.status(500).json({ error: 'Failed to add wallet' });
    }
  }
});

router.delete('/wallets/:id', async (req, res) => {
  try {
    await runInsert('DELETE FROM wallets WHERE id = ?', [req.params.id]);
    await runInsert('DELETE FROM transactions WHERE wallet_id = ?', [req.params.id]);
    await runInsert('DELETE FROM balances WHERE wallet_id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting wallet:', error);
    res.status(500).json({ error: 'Failed to delete wallet' });
  }
});

router.put('/wallets/:id', async (req, res) => {
  const { label } = req.body;
  try {
    await runInsert('UPDATE wallets SET label = ? WHERE id = ?', [label, req.params.id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating wallet:', error);
    res.status(500).json({ error: 'Failed to update wallet' });
  }
});

router.get('/wallets/:id/balance', async (req, res) => {
  try {
    const wallet = await runQuery('SELECT * FROM wallets WHERE id = ?', [req.params.id]);
    if (!wallet.length) {
      return res.status(404).json({ error: 'Wallet not found' });
    }

    const { address, blockchain } = wallet[0];
    let balance = '0';
    let tokens = {};

    if (blockchain === 'ethereum') {
      balance = await fetchEthereumBalance(address);
      tokens = await fetchEthereumTokens(address);
    } else if (blockchain === 'bitcoin') {
      balance = await fetchBitcoinBalance(address);
    } else if (blockchain === 'solana') {
      balance = await fetchSolanaBalance(address);
    }

    res.json({ balance, tokens });
  } catch (error) {
    console.error('Error fetching balance:', error);
    res.status(500).json({ error: 'Failed to fetch balance' });
  }
});

router.get('/wallets/:id/transactions', async (req, res) => {
  try {
    const wallet = await runQuery('SELECT * FROM wallets WHERE id = ?', [req.params.id]);
    if (!wallet.length) {
      return res.status(404).json({ error: 'Wallet not found' });
    }

    const { address, blockchain } = wallet[0];
    let transactions = [];

    if (blockchain === 'ethereum') {
      transactions = await fetchEthereumTransactions(address);
    } else if (blockchain === 'bitcoin') {
      transactions = await fetchBitcoinTransactions(address);
    } else if (blockchain === 'solana') {
      transactions = await fetchSolanaTransactions(address);
    }

    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

router.get('/portfolio', async (req, res) => {
  try {
    const wallets = await runQuery('SELECT id, address, label, blockchain FROM wallets');
    const prices = await fetchCryptoPrices();
    let totalValue = 0;
    const portfolioData = [];

    for (const wallet of wallets) {
      let balance = 0;
      let symbol = '';

      if (wallet.blockchain === 'ethereum') {
        const balanceStr = await fetchEthereumBalance(wallet.address);
        balance = parseFloat(balanceStr);
        symbol = 'ETH';
      } else if (wallet.blockchain === 'bitcoin') {
        const balanceStr = await fetchBitcoinBalance(wallet.address);
        balance = parseFloat(balanceStr);
        symbol = 'BTC';
      } else if (wallet.blockchain === 'solana') {
        const balanceStr = await fetchSolanaBalance(wallet.address);
        balance = parseFloat(balanceStr);
        symbol = 'SOL';
      }

      const usdValue = balance * (prices[symbol] || 0);
      totalValue += usdValue;

      portfolioData.push({
        id: wallet.id,
        label: wallet.label,
        address: wallet.address,
        blockchain: wallet.blockchain,
        balance: balance.toFixed(6),
        symbol,
        usdValue: usdValue.toFixed(2),
        price: prices[symbol] || 0,
      });
    }

    res.json({ totalValue: totalValue.toFixed(2), wallets: portfolioData });
  } catch (error) {
    console.error('Error fetching portfolio:', error);
    res.status(500).json({ error: 'Failed to fetch portfolio' });
  }
});

export default router;