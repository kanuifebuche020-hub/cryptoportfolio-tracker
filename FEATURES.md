# Crypto Wallet Tracker - Features & Usage Guide

## Dashboard Features

### 1. Portfolio Overview
- **Total Portfolio Value**: Displays the combined USD value of all tracked wallets
- **Total Wallets**: Shows the count of all tracked wallets
- **Cryptocurrencies**: Displays the number of unique cryptocurrency types held

### 2. Portfolio Visualization
- **Portfolio Distribution Chart**: Doughnut chart showing the percentage distribution of value across different wallets
- **Crypto Holdings Chart**: Pie chart showing the distribution of holdings by cryptocurrency type (BTC, ETH, SOL)

### 3. Holdings Summary
- Lists all wallets with their current balance and USD value
- Shows abbreviated wallet addresses
- Quick view of each wallet's contribution to the portfolio

## Wallet Management

### Adding a Wallet
1. Click the "Add Wallet" button in the top-right navigation
2. Select the blockchain type:
   - **Ethereum (⟠)**: For Ethereum addresses (0x...)
   - **Bitcoin (₿)**: For Bitcoin addresses
   - **Solana (◎)**: For Solana addresses
3. Enter a descriptive label (e.g., "Trading Wallet", "Cold Storage")
4. Enter the wallet address
5. Click "Add Wallet" to save

### Wallet Card Expansion
- Click on any wallet card to expand and view detailed information
- Expanded view shows:
  - Native coin balance (ETH, BTC, SOL)
  - Token holdings (for Ethereum and Solana)
  - Recent transaction history
- Click the expand arrow or anywhere on the card to collapse

### Editing Wallet Labels
1. Click the edit icon (✎) on any wallet card
2. Modify the label text
3. Click the checkmark (✓) to save or X to cancel

### Deleting a Wallet
1. Expand the wallet card
2. Click "Delete Wallet" button at the bottom
3. Confirm the deletion when prompted

## Transaction History

- Each wallet displays up to 5 most recent transactions
- Transactions show:
  - **Type**: Received (green) or Sent (red)
  - **Token**: The cryptocurrency symbol
  - **Amount**: The transaction value
  - **Hash**: Link to the transaction on the blockchain explorer
  - **Date/Time**: When the transaction occurred

## Real-Time Updates

- Portfolio data refreshes automatically every 30 seconds
- Manual refresh: The data updates when you add or remove wallets
- All prices are pulled from CoinGecko in USD

## Supported Blockchains

### Ethereum
- Uses Etherscan API for balance and transaction data
- Supports ERC-20 token tracking
- Real-time ETH balance

### Bitcoin
- Uses BlockCypher API for balance and transaction data
- Displays BTC balance
- Recent transaction history

### Solana
- Uses Solana RPC endpoint for balance data
- Supports SPL token tracking
- Transaction history from Solana chain

## API Response Data

### Wallet Balance Response
```json
{
  "balance": 1.5,
  "tokens": {
    "USDC": { "balance": 500 },
    "DAI": { "balance": 1000 }
  }
}
```

### Portfolio Response
```json
{
  "totalValue": "15234.50",
  "wallets": [
    {
      "id": 1,
      "label": "Trading Wallet",
      "address": "0x123...",
      "blockchain": "ethereum",
      "balance": "1.5",
      "symbol": "ETH",
      "usdValue": "2500.00",
      "price": 1666.67
    }
  ]
}
```

### Transaction Response
```json
[
  {
    "tx_hash": "0xabc...",
    "from_address": "0x123...",
    "to_address": "0x456...",
    "value": "0.5",
    "token_symbol": "ETH",
    "timestamp": "2024-03-08T10:30:00Z",
    "type": "out"
  }
]
```

## UI Components

### Navigation Bar
- App logo and title
- Add Wallet button
- Shows when loading

### Dashboard Section
- Summary cards at the top
- Charts and visualizations
- Holdings summary table

### Wallet Cards
- Blockchain indicator
- Wallet label (editable)
- Abbreviated address
- Expand/collapse functionality
- Delete option

## Error Handling

- Invalid wallet addresses are rejected by the API
- Duplicate wallet addresses show an error message
- Failed API calls display user-friendly error messages
- Network errors are logged to the browser console

## Performance Notes

- Charts use Chart.js for optimal performance
- Data is fetched only when needed (lazy loading on card expansion)
- Portfolio summary caches and updates every 30 seconds
- API calls are rate-limited to respect free tier limits

## Testing Example Wallets

### Ethereum Mainnet
- Address: `0x1234567890123456789012345678901234567890`
- Status: Check Etherscan for active addresses with balance

### Bitcoin Mainnet
- Address: `1A1z7agoat2YbSrXBUc4pwRedFNSEBjTgm`
- Note: Many Bitcoin addresses are empty; use ones with known balances

### Solana Mainnet
- Address: `FxVLW5kKTg9kYcXJivDdXVEJZ2KxChcxsmVkriMZcPAJ`
- Note: Check Solana Explorer for addresses with SOL balance

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Requires JavaScript enabled
- Minimum viewport width: 320px (mobile responsive)

## Data Privacy

- No private keys are stored
- Wallet addresses are read-only
- All data is stored locally in SQLite
- API calls are made directly from frontend/backend (no proxy)