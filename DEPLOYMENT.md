# Crypto Wallet Tracker - Deployment Guide

## Project Structure

```
/workspace
├── backend/
│   ├── server.js (Express server entry point)
│   ├── database.js (SQLite initialization)
│   ├── blockchainApis.js (API integrations)
│   ├── routes/
│   │   └── wallets.js (API endpoints)
│   ├── database.db (SQLite database - auto-created)
│   └── package.json
├── src/
│   ├── main.jsx (React entry point)
│   ├── App.jsx (Main React component)
│   ├── api.js (Frontend API client)
│   ├── index.css (Tailwind styles)
│   └── components/
│       ├── Dashboard.jsx
│       ├── WalletList.jsx
│       ├── WalletCard.jsx
│       ├── AddWalletForm.jsx
│       └── TransactionList.jsx
├── index.html (HTML template)
├── vite.config.js (Vite configuration)
├── tailwind.config.js (Tailwind CSS configuration)
├── postcss.config.js (PostCSS configuration)
└── package.json (Frontend dependencies)
```

## Environment Configuration

### Backend Environment Variables

Create a `.env` file in the `/backend` directory:

```env
PORT=3000
ETHERSCAN_API_KEY=your_etherscan_key_here
BLOCKCYPHER_API_KEY=your_blockcypher_key_here
```

### Frontend Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000/api
```

For production (CreateOS deployment):
```env
VITE_API_URL=http://0.0.0.0:3000/api
```

## API Keys Setup

### Etherscan API Key
1. Visit: https://etherscan.io/apis
2. Create a free account
3. Generate an API key
4. Add to `/backend/.env` as `ETHERSCAN_API_KEY`

### BlockCypher API Key
1. Visit: https://www.blockcypher.com/
2. Sign up for free
3. Get your token
4. Add to `/backend/.env` as `BLOCKCYPHER_API_KEY`

Note: Solana uses public RPC endpoints (no key needed)
Note: Price data from CoinGecko (no key needed for free tier)

## Database

The application uses SQLite with three main tables:

### Initialization
- Database file: `/backend/database.db`
- Auto-creates on first run
- Tables created: `wallets`, `transactions`, `balances`

### Schema Overview

**Wallets Table**
- Stores user wallet information
- Unique constraint on address per blockchain
- Tracks creation date

**Transactions Table**
- Linked to wallets via wallet_id
- Stores transaction hashes and details
- Includes timestamp and transaction type

**Balances Table**
- Caches balance information
- Updates when wallet data is fetched
- Stores USD values for calculations

## Running the Application

### Start Backend Server

From `/backend` directory:
```bash
npm start
```

Backend will run on: `http://0.0.0.0:3000`

### Start Frontend Development Server

From root directory:
```bash
npm run dev
```

Frontend will run on: `http://localhost:5173`

### Production Build

Build frontend for production:
```bash
npm run build
```

Output: `/dist` directory

Preview production build:
```bash
npm run preview
```

## Port Configuration

- **Backend API**: 3000 (configured in `server.js`)
- **Frontend Dev**: 5173 (configured in `vite.config.js`)
- **Backend CORS**: Allows all origins by default (line 9 in `server.js`)

## API Endpoints

### Wallet Management
- `GET /api/wallets` - List all wallets
- `POST /api/wallets` - Create wallet
- `PUT /api/wallets/:id` - Update wallet label
- `DELETE /api/wallets/:id` - Delete wallet

### Wallet Data
- `GET /api/wallets/:id/balance` - Get balance and tokens
- `GET /api/wallets/:id/transactions` - Get transaction history

### Portfolio
- `GET /api/portfolio` - Get portfolio summary

## Troubleshooting

### Backend Won't Start
- Check if port 3000 is already in use
- Verify Node.js is installed: `node --version`
- Check dependencies: `npm install` in `/backend`

### Frontend Can't Connect to Backend
- Ensure backend is running on port 3000
- Check `VITE_API_URL` in `.env`
- Check browser console for CORS errors
- Verify no firewall blocking localhost:3000

### API Key Issues
- Etherscan: Verify key is correct and rate limit not exceeded
- BlockCypher: Check token validity
- Free tiers have rate limits (see API docs)

### Database Errors
- Delete `/backend/database.db` to reset database
- Check disk space for SQLite file
- Verify write permissions in `/backend` directory

### Slow Response Times
- API rate limits being hit (wait a moment)
- Wallet has many transactions (limits to 50)
- Network connectivity issue
- Free tier API limits (consider upgrading)

## Performance Optimization

### Frontend Optimization
- Lazy load wallet data on card expansion
- Auto-refresh portfolio every 30 seconds
- Chart.js handles rendering efficiently
- Tailwind CSS with minimal bundle size

### Backend Optimization
- Database queries use indexing
- Caches balance data temporarily
- Rate limits API calls to public APIs
- Returns limited transaction history (50 max)

### Scaling Considerations
- For many wallets: Implement pagination
- For frequent updates: Add WebSocket support
- For heavy load: Cache API responses
- For multi-user: Add user authentication

## Security Notes

- SQLite database contains only addresses (no private keys)
- API keys stored in environment variables
- CORS enabled for development (restrict in production)
- Wallet addresses are read-only
- No sensitive data transmitted unencrypted

## Production Deployment

### CreateOS Deployment
1. Push code to repository
2. Create deployment configuration
3. Set environment variables in CreateOS dashboard
4. Backend will run on `0.0.0.0:3000`
5. Frontend served by Vite production build

### Environment Setup for Production
```env
VITE_API_URL=http://0.0.0.0:3000/api
NODE_ENV=production
ETHERSCAN_API_KEY=xxx
BLOCKCYPHER_API_KEY=xxx
```

### Build Process
1. Frontend: `npm run build` → `/dist`
2. Backend: Run directly with `npm start`
3. Serve frontend static files separately or through proxy

## Monitoring

### Logs to Check
- Backend: Console output for API calls
- Frontend: Browser DevTools console
- Database: Check `/backend/database.db` file size

### Common Issues to Monitor
- API rate limit hits
- Wallet deletion errors
- Balance fetch failures
- Transaction fetch timeouts

## Maintenance

### Regular Tasks
- Monitor API rate limits
- Clean up old transactions (optional)
- Backup database periodically
- Update API keys if rotated

### Database Cleanup
To clear all data and start fresh:
```bash
rm /backend/database.db
```

Database will recreate on next backend start.

## Support Resources

- Etherscan API Docs: https://docs.etherscan.io/
- BlockCypher API Docs: https://www.blockcypher.com/dev/bitcoin/
- Solana RPC Docs: https://docs.solana.com/api/http
- CoinGecko API: https://www.coingecko.com/en/api
- React Docs: https://react.dev/
- Vite Docs: https://vitejs.dev/