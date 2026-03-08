# Quick Start Guide - Crypto Wallet Tracker

## 5-Minute Setup

### Prerequisites
- Node.js v16+ installed
- npm or yarn package manager

### Step 1: Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend && npm install && cd ..
```

### Step 2: Start the Backend

```bash
cd backend && npm start
```

You should see:
```
Connected to SQLite database
Database tables initialized
Server running on http://0.0.0.0:3000
```

### Step 3: Start the Frontend (in a new terminal)

```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 4: Open in Browser

Navigate to: `http://localhost:5173`

You'll see the Crypto Wallet Tracker dashboard!

## Adding Your First Wallet

1. Click the **"+ Add Wallet"** button (top-right)
2. Select a blockchain:
   - Ethereum (⟠)
   - Bitcoin (₿)
   - Solana (◎)
3. Enter a wallet label (e.g., "My Trading Wallet")
4. Paste the wallet address
5. Click **"Add Wallet"**

### Example Test Addresses

**Ethereum**: `0x1234567890123456789012345678901234567890`
(Check Etherscan to confirm it has a balance)

**Bitcoin**: `1A1z7agoat2YbSrXBUc4pwRedFNSEBjTgm`
(Many addresses are empty; use one with known balance)

**Solana**: `FxVLW5kKTg9kYcXJivDdXVEJZ2KxChcxsmVkriMZcPAJ`

## Features Overview

### Dashboard
- **Total Portfolio Value**: Combined USD value of all wallets
- **Portfolio Distribution Charts**: Visual breakdown of holdings
- **Holdings Summary**: List of all wallets with balances

### Wallet Management
- **View Balances**: Click wallet card to expand and see balance
- **See Transactions**: Recent transactions for each wallet
- **Edit Labels**: Click edit icon (✎) to rename wallet
- **Delete Wallet**: Click delete button in expanded view

### Auto-Updates
- Portfolio refreshes every 30 seconds
- Real-time prices from CoinGecko

## Troubleshooting

### Backend won't start
```bash
# Check if port 3000 is free
lsof -i :3000

# Try a different port
cd backend && PORT=3001 npm start
```

### Frontend can't connect to backend
- Make sure backend is running first
- Check browser console (F12) for CORS errors
- Try clearing browser cache and reloading

### Wallet won't add
- Make sure address is valid for selected blockchain
- Ensure address hasn't been added already
- Check browser console for error messages

### No balance shows
- API calls might be rate limited (free tier limits)
- Wait 30 seconds and refresh portfolio
- Verify wallet address has a balance on actual blockchain

## Common Issues

### Port Already in Use
```bash
# Kill process on port 3000
kill -9 $(lsof -t -i :3000)

# Or use different port
PORT=3001 npm start
```

### Database Error
```bash
# Reset database (deletes all wallets)
rm backend/database.db

# Restart backend
cd backend && npm start
```

### Slow Performance
- Too many wallets (app designed for 5-20)
- API rate limits hit (wait a moment)
- Low internet speed

## File Structure

```
/workspace
├── backend/           # Node.js Express server
│  ├── server.js      # Main entry point
│  ├── database.js    # SQLite setup
│  ├── blockchainApis.js
│  ├── routes/
│  └── package.json
├── src/              # React frontend
│  ├── App.jsx
│  ├── main.jsx
│  ├── api.js
│  ├── index.css
│  └── components/
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Next Steps

1. **Add Multiple Wallets**: Track different wallets and see portfolio composition
2. **Monitor Transactions**: Click wallets to see recent activity
3. **Export Data**: Consider adding export functionality
4. **Deploy**: Follow DEPLOYMENT.md for production setup
5. **Customize**: Modify colors/styling in `src/index.css`

## API Keys (Optional for Better Results)

To get higher API rate limits:

1. **Etherscan Key**: https://etherscan.io/apis
   - Free tier: 5 calls/sec, 5M calls/day
   
2. **BlockCypher Key**: https://www.blockcypher.com/
   - Free tier: 200 requests/hour

Add keys to `/backend/blockchainApis.js`:
```javascript
const ETHERSCAN_API_KEY = 'your_key_here';
const BLOCKCYPHER_API_KEY = 'your_key_here';
```

## Commands Reference

```bash
# Development
npm run dev              # Start frontend dev server
cd backend && npm start  # Start backend

# Production
npm run build           # Build for production
npm run preview         # Preview production build

# Backend
cd backend && npm start # Run backend server
cd backend && npm install # Install backend deps

# Cleanup
rm backend/database.db  # Reset database
```

## Support Resources

- **React Docs**: https://react.dev
- **Etherscan API**: https://docs.etherscan.io
- **BlockCypher API**: https://www.blockcypher.com/dev/bitcoin/
- **Solana Docs**: https://docs.solana.com/
- **Vite Docs**: https://vitejs.dev/
- **Tailwind CSS**: https://tailwindcss.com

## Performance Tips

- Keep wallets count under 20 for best performance
- Use desktop for full feature experience
- Mobile works but optimized for larger screens
- Update portfolio rarely (not every second)

## Data Privacy

- ✓ No private keys stored
- ✓ No authentication (local only)
- ✓ No cloud sync
- ✓ All data local in SQLite
- ✓ Safe for personal use

## What's Next?

- Explore the dashboard features
- Add real wallet addresses
- Check ARCHITECTURE.md for technical details
- See FEATURES.md for all capabilities
- Read DEPLOYMENT.md for production setup

Happy tracking! 🚀