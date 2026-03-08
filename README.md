# Crypto Wallet Tracker

A modern web application to monitor and track multiple cryptocurrency wallets across different blockchains from a single dashboard.

## Features

- **Multi-Blockchain Support**: Track Ethereum, Bitcoin, and Solana wallets
- **Real-Time Balances**: Fetch live wallet balances and token holdings
- **Portfolio Dashboard**: View total portfolio value and distribution charts
- **Transaction History**: Display recent transactions for each wallet
- **Wallet Management**: Add, label, and remove wallets easily
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Portfolio Visualization**: Charts and graphs for portfolio distribution

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Chart.js with react-chartjs-2
- Axios

**Backend:**
- Node.js with Express
- SQLite database
- Etherscan API
- BlockCypher API
- Solana RPC
- CoinGecko API

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
cd backend && npm install
```

3. Create `.env` file in the root directory:

```bash
cp .env.example .env
```

4. Update API keys in `/backend/blockchainApis.js`:
   - Get Etherscan API key: https://etherscan.io/apis
   - Get BlockCypher API key: https://www.blockcypher.com/

### Running the Application

Start the backend server:

```bash
cd backend && npm start
```

In another terminal, start the frontend:

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## API Endpoints

- `GET /api/wallets` - Get all wallets
- `POST /api/wallets` - Add a new wallet
- `DELETE /api/wallets/:id` - Delete a wallet
- `PUT /api/wallets/:id` - Update wallet label
- `GET /api/wallets/:id/balance` - Get wallet balance
- `GET /api/wallets/:id/transactions` - Get wallet transactions
- `GET /api/portfolio` - Get portfolio summary

## Database Schema

**Wallets Table:**
- id (INTEGER, PRIMARY KEY)
- address (TEXT, UNIQUE)
- label (TEXT)
- blockchain (TEXT)
- created_at (DATETIME)

**Transactions Table:**
- id (INTEGER, PRIMARY KEY)
- wallet_id (INTEGER)
- tx_hash (TEXT, UNIQUE)
- from_address (TEXT)
- to_address (TEXT)
- value (TEXT)
- token_symbol (TEXT)
- timestamp (DATETIME)
- type (TEXT)
- created_at (DATETIME)

**Balances Table:**
- id (INTEGER, PRIMARY KEY)
- wallet_id (INTEGER)
- token_symbol (TEXT)
- balance (TEXT)
- usd_value (TEXT)
- updated_at (DATETIME)

## Usage

1. Click "Add Wallet" to add a new wallet
2. Select blockchain type and enter wallet address
3. Give it a label (e.g., "Trading Wallet", "Cold Storage")
4. View your portfolio dashboard with total value
5. Click on any wallet card to expand and see balance details and transactions
6. The portfolio updates every 30 seconds automatically

## Public APIs Used

- **Etherscan**: Free tier for Ethereum data
- **BlockCypher**: Free tier for Bitcoin data
- **Solana RPC**: Public endpoint for Solana data
- **CoinGecko**: Free cryptocurrency price data

## Notes

- For production use, consider rate limiting and caching
- Store API keys securely (use environment variables)
- The app uses free tiers of blockchain APIs; consider upgrading for higher limits
- Wallet addresses are read-only; no private keys are stored

## License

MIT