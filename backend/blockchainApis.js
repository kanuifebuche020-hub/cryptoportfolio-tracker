import axios from 'axios';

const ETHERSCAN_API_KEY = 'YourEtherscanAPIKey';
const BLOCKCYPHER_API_KEY = 'YourBlockcypherAPIKey';

export const fetchEthereumBalance = async (address) => {
  try {
    const response = await axios.get(
      `https://api.etherscan.io/api?module=account&action=balance&address=${address}&tag=latest&apikey=${ETHERSCAN_API_KEY}`
    );
    const balanceWei = response.data.result;
    const balanceEth = parseInt(balanceWei) / 1e18;
    return balanceEth.toFixed(6);
  } catch (error) {
    console.error('Error fetching Ethereum balance:', error);
    return '0';
  }
};

export const fetchEthereumTokens = async (address) => {
  try {
    const response = await axios.get(
      `https://api.etherscan.io/api?module=account&action=tokentx&address=${address}&sort=desc&apikey=${ETHERSCAN_API_KEY}`
    );
    const transactions = response.data.result || [];
    const tokens = {};

    transactions.forEach((tx) => {
      const symbol = tx.tokenSymbol || 'Unknown';
      const balance = parseInt(tx.value) / Math.pow(10, tx.tokenDecimal);
      if (!tokens[symbol]) {
        tokens[symbol] = { balance: 0, decimals: tx.tokenDecimal };
      }
      if (tx.to.toLowerCase() === address.toLowerCase()) {
        tokens[symbol].balance += balance;
      }
    });

    return tokens;
  } catch (error) {
    console.error('Error fetching Ethereum tokens:', error);
    return {};
  }
};

export const fetchEthereumTransactions = async (address) => {
  try {
    const response = await axios.get(
      `https://api.etherscan.io/api?module=account&action=txlist&address=${address}&sort=desc&apikey=${ETHERSCAN_API_KEY}`
    );
    const transactions = response.data.result || [];
    return transactions
      .slice(0, 10)
      .map((tx) => ({
        tx_hash: tx.hash,
        from_address: tx.from,
        to_address: tx.to,
        value: (parseInt(tx.value) / 1e18).toFixed(6),
        token_symbol: 'ETH',
        timestamp: new Date(parseInt(tx.timeStamp) * 1000),
        type: tx.to.toLowerCase() === address.toLowerCase() ? 'in' : 'out',
      }));
  } catch (error) {
    console.error('Error fetching Ethereum transactions:', error);
    return [];
  }
};

export const fetchBitcoinBalance = async (address) => {
  try {
    const response = await axios.get(`https://api.blockcypher.com/v1/btc/main/addrs/${address}/balance`);
    const balanceSatoshi = response.data.final_balance;
    const balanceBtc = balanceSatoshi / 1e8;
    return balanceBtc.toFixed(8);
  } catch (error) {
    console.error('Error fetching Bitcoin balance:', error);
    return '0';
  }
};

export const fetchBitcoinTransactions = async (address) => {
  try {
    const response = await axios.get(`https://api.blockcypher.com/v1/btc/main/addrs/${address}/full?limit=10`);
    const transactions = response.data.txs || [];
    return transactions.map((tx) => ({
      tx_hash: tx.hash,
      from_address: tx.inputs[0]?.addresses[0] || 'Unknown',
      to_address: tx.outputs[0]?.addresses[0] || 'Unknown',
      value: (tx.total / 1e8).toFixed(8),
      token_symbol: 'BTC',
      timestamp: new Date(tx.received),
      type: tx.outputs.some((out) => out.addresses.includes(address)) ? 'in' : 'out',
    }));
  } catch (error) {
    console.error('Error fetching Bitcoin transactions:', error);
    return [];
  }
};

export const fetchSolanaBalance = async (address) => {
  try {
    const response = await axios.post('https://api.mainnet-beta.solana.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'getBalance',
      params: [address],
    });
    const balanceLamports = response.data.result?.value || 0;
    const balanceSol = balanceLamports / 1e9;
    return balanceSol.toFixed(8);
  } catch (error) {
    console.error('Error fetching Solana balance:', error);
    return '0';
  }
};

export const fetchSolanaTransactions = async (address) => {
  try {
    const response = await axios.post('https://api.mainnet-beta.solana.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'getSignaturesForAddress',
      params: [address, { limit: 10 }],
    });

    const signatures = response.data.result || [];
    return signatures.map((sig) => ({
      tx_hash: sig.signature,
      from_address: address,
      to_address: address,
      value: '0',
      token_symbol: 'SOL',
      timestamp: new Date(sig.blockTime * 1000),
      type: 'transfer',
    }));
  } catch (error) {
    console.error('Error fetching Solana transactions:', error);
    return [];
  }
};

export const fetchCryptoPrices = async () => {
  try {
    const response = await axios.get(
      'https://api.coingecko.com/api/v3/simple/price?ids=ethereum,bitcoin,solana&vs_currencies=usd'
    );
    return {
      ETH: response.data.ethereum?.usd || 0,
      BTC: response.data.bitcoin?.usd || 0,
      SOL: response.data.solana?.usd || 0,
    };
  } catch (error) {
    console.error('Error fetching crypto prices:', error);
    return { ETH: 0, BTC: 0, SOL: 0 };
  }
};