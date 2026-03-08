# Crypto Wallet Tracker - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React)                          │
│                      (Port 5173 - Vite)                         │
├─────────────────────────────────────────────────────────────────┤
│  App.jsx (Main Component)                                        │
│  ├── Dashboard.jsx (Portfolio Overview & Charts)                │
│  ├── WalletList.jsx (Wallet Collection)                         │
│  │   └── WalletCard.jsx (Individual Wallet)                     │
│  │       ├── Balance Display                                    │
│  │       ├── Token Holdings                                     │
│  │       └── TransactionList.jsx (Recent Transactions)          │
│  └── AddWalletForm.jsx (Create New Wallet)                      │
├─────────────────────────────────────────────────────────────────┤
│ API Client (api.js)                                              │
│ - Axios instance with baseURL configuration                     │
│ - All HTTP requests to backend                                  │
└─────────────────────────────────────────────────────────────────┘
                            │ HTTP
                            │ Port 3000
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Backend (Express.js)                          │
│                    (Port 3000 - Node.js)                        │
├─────────────────────────────────────────────────────────────────┤
│ server.js (Main Entry Point)                                     │
│ - Express app setup                                              │
│ - CORS middleware                                                │
│ - Routes registration                                            │
│                                                                   │
│ routes/wallets.js (API Endpoints)                               │
│ ├── GET /api/wallets                                            │
│ ├── POST /api/wallets                                           │
│ ├── PUT /api/wallets/:id                                        │
│ ├── DELETE /api/wallets/:id                                     │
│ ├── GET /api/wallets/:id/balance                                │
│ ├── GET /api/wallets/:id/transactions                           │
│ └── GET /api/portfolio                                          │
│                                                                   │
│ blockchainApis.js (External API Integrations)                   │
│ ├── Ethereum (Etherscan)                                        │
│ ├── Bitcoin (BlockCypher)                                       │
│ ├── Solana (RPC Endpoint)                                       │
│ └── Prices (CoinGecko)                                          │
│                                                                   │
│ database.js (SQLite Integration)                                │
│ - Database connection                                            │
│ - Table initialization                                           │
│ - Query helpers                                                  │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────────┐
│                     SQLite Database                              │
│                 (database.db - Local File)                      │
├─────────────────────────────────────────────────────────────────┤
│ wallets TABLE           transactions TABLE      balances TABLE   │
│ ├── id (PK)            ├── id (PK)             ├── id (PK)      │
│ ├── address (UNIQUE)   ├── wallet_id (FK)      ├── wallet_id(FK)│
│ ├── label              ├── tx_hash (UNIQUE)    ├── token_symbol │
│ ├── blockchain         ├── from_address        ├── balance      │
│ └── created_at         ├── to_address          ├── usd_value    │
│                        ├── value               └── updated_at   │
│                        ├── token_symbol                         │
│                        ├── timestamp                            │
│                        ├── type                                 │
│                        └── created_at                           │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ▼
        ┌───────────────────────────────────────┐
        │   External Blockchain APIs            │
        ├───────────────────────────────────────┤
        │ • Etherscan (Ethereum)                │
        │ • BlockCypher (Bitcoin)               │
        │ • Solana RPC (Solana)                 │
        │ • CoinGecko (Prices)                  │
        └───────────────────────────────────────┘
```

## Component Breakdown

### Frontend Components

#### App.jsx
- **Purpose**: Main application component
- **State Management**:
  - `wallets`: Array of user's wallets
  - `portfolio`: Portfolio summary data
  - `loading`: Loading state
  - `showAddForm`: Modal visibility
- **Key Features**:
  - Loads wallets and portfolio on mount
  - Auto-refresh portfolio every 30s
  - Modal toggle for adding wallets
  - Error handling

#### Dashboard.jsx
- **Purpose**: Portfolio overview and visualization
- **Props**: `portfolio` object with wallets and totalValue
- **Displays**:
  - Total portfolio value card
  - Total wallets count card
  - Unique cryptocurrencies count
  - Doughnut chart (portfolio distribution by wallet)
  - Pie chart (holdings by crypto type)
  - Holdings summary table
- **Uses**: Chart.js with react-chartjs-2

#### WalletList.jsx
- **Purpose**: Container for wallet cards
- **Props**: 
  - `wallets`: Array of wallet objects
  - `onWalletRemoved`: Callback function
- **Features**:
  - Grid layout (responsive 1-3 columns)
  - Passes wallet data to WalletCard
  - Manages expanded state

#### WalletCard.jsx
- **Purpose**: Individual wallet display and management
- **Props**:
  - `wallet`: Wallet object with address, label, blockchain, id
  - `icon`: Blockchain icon character
  - `isExpanded`: Boolean for expansion state
  - `onToggleExpand`: Callback for expansion
  - `onWalletRemoved`: Callback for deletion
- **Features**:
  - Expandable card with detailed view
  - Edit wallet label functionality
  - Delete wallet with confirmation
  - Lazy load balance and transactions
  - Display holdings and token information

#### TransactionList.jsx
- **Purpose**: Display recent transactions
- **Props**: `transactions` array
- **Features**:
  - Shows up to 5 most recent transactions
  - Color-coded transaction type (in/out)
  - Links to blockchain explorer
  - Formatted timestamps
  - Truncated transaction hashes

#### AddWalletForm.jsx
- **Purpose**: Form for adding new wallets
- **Props**: `onWalletAdded` callback
- **Features**:
  - Blockchain selection dropdown
  - Address input field
  - Label input field
  - Form validation
  - Error message display
  - Loading state during submission

### Backend Components

#### server.js
- **Purpose**: Express application setup
- **Middleware**:
  - CORS enabled
  - JSON body parser
- **Features**:
  - Initializes database
  - Registers routes
  - Listens on port 3000

#### database.js
- **Purpose**: SQLite database management
- **Exports**:
  - `db`: Database instance
  - `initializeDatabase()`: Creates tables
  - `runQuery()`: Execute SELECT queries
  - `runInsert()`: Execute INSERT/UPDATE/DELETE
- **Tables Created**:
  - wallets (user's tracked wallets)
  - transactions (transaction history)
  - balances (cached balance data)

#### blockchainApis.js
- **Purpose**: External API integrations
- **Functions**:
  - `fetchEthereumBalance()`: Gets ETH balance from Etherscan
  - `fetchEthereumTokens()`: Gets ERC-20 tokens held
  - `fetchEthereumTransactions()`: Gets recent transactions
  - `fetchBitcoinBalance()`: Gets BTC balance from BlockCypher
  - `fetchBitcoinTransactions()`: Gets recent transactions
  - `fetchSolanaBalance()`: Gets SOL balance from RPC
  - `fetchSolanaTransactions()`: Gets recent transactions
  - `fetchCryptoPrices()`: Gets current prices from CoinGecko

#### routes/wallets.js
- **Purpose**: API endpoint definitions
- **Endpoints**:
  - `GET /wallets`: Retrieve all wallets
  - `POST /wallets`: Create new wallet
  - `DELETE /wallets/:id`: Delete wallet and related data
  - `PUT /wallets/:id`: Update wallet label
  - `GET /wallets/:id/balance`: Fetch current balance and tokens
  - `GET /wallets/:id/transactions`: Fetch transaction history
  - `GET /portfolio`: Get portfolio summary with all wallets

#### api.js (Frontend)
- **Purpose**: Axios HTTP client
- **Exports**: Functions for all API calls
- **Configuration**:
  - Base URL: Environment variable `VITE_API_URL`
  - Fallback: `http://localhost:3000/api`

## Data Flow

### Adding a Wallet
```
User Input (AddWalletForm)
    ↓
POST /api/wallets
    ↓
Backend validates address & blockchain
    ↓
Insert into wallets table
    ↓
Return wallet ID
    ↓
Frontend callback → reload wallets & portfolio
    ↓
UI updates with new wallet
```

### Viewing Wallet Details
```
User clicks wallet card (WalletCard)
    ↓
GET /api/wallets/:id/balance
    ↓
Backend fetches from blockchain API
    ↓
Returns balance & token data
    ↓
Display in expanded card view
```

### Portfolio Updates
```
App component on mount
    ↓
GET /api/portfolio
    ↓
Backend queries wallets table
    ↓
Fetches balance for each wallet
    ↓
Calculates USD values using CoinGecko prices
    ↓
Returns aggregated portfolio
    ↓
Dashboard displays charts & summary
    ↓
Auto-refresh every 30 seconds
```

## Technology Stack Details

### Frontend Stack
- **React 18**: UI component library
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework
- **Chart.js**: Data visualization
- **react-chartjs-2**: React wrapper for Chart.js
- **Axios**: HTTP client library
- **PostCSS**: CSS processing
- **Autoprefixer**: CSS vendor prefixes

### Backend Stack
- **Node.js**: JavaScript runtime
- **Express.js**: Web framework
- **SQLite3**: Embedded database
- **Axios**: HTTP client for external APIs
- **CORS**: Cross-Origin Resource Sharing middleware

### External APIs
- **Etherscan**: Ethereum blockchain data
- **BlockCypher**: Bitcoin blockchain data
- **Solana RPC**: Solana blockchain data
- **CoinGecko**: Cryptocurrency price data

## State Management

### Frontend State (App.jsx)
```javascript
{
  wallets: [],           // User's tracked wallets
  portfolio: null,       // Aggregated portfolio data
  loading: false,        // Loading indicator
  showAddForm: false     // Modal visibility
}
```

### Wallet Object
```javascript
{
  id: number,
  address: string,       // Blockchain address
  label: string,         // User-defined name
  blockchain: string     // 'ethereum' | 'bitcoin' | 'solana'
}
```

### Portfolio Object
```javascript
{
  totalValue: string,    // USD value
  wallets: [
    {
      id: number,
      label: string,
      address: string,
      blockchain: string,
      balance: string,
      symbol: string,    // 'ETH' | 'BTC' | 'SOL'
      usdValue: string,
      price: number
    }
  ]
}
```

## Error Handling

### Frontend Error Handling
- Try-catch blocks in async functions
- User-friendly error messages
- Error state display in forms
- Console logging for debugging

### Backend Error Handling
- HTTP status codes (400, 404, 500)
- JSON error responses
- Database error catches
- API timeout handling

## Performance Considerations

### Optimization Techniques
- Lazy loading wallet data on card expansion
- Chart.js efficient rendering
- Tailwind CSS minimal bundle size
- SQLite local queries are fast
- Auto-refresh interval (30s) prevents excessive updates

### Caching Strategy
- Portfolio data refreshes every 30 seconds
- Balance data cached until user-initiated refresh
- No long-term cache (always fresh data available)

### API Rate Limiting
- Limits to 50 transactions per fetch
- Limits to 20 ERC-20 tokens shown
- Respects free-tier API limits
- Consider upgrading for higher usage

## Security Considerations

### Data Protection
- No private keys stored anywhere
- Addresses stored only (read-only access)
- Environment variables for API keys
- CORS configured for development

### Best Practices
- Input validation on forms
- SQL prepared statements (via sqlite3)
- HTTPS recommended for production
- Regular backups of database

## Scalability

### Current Limitations
- Single SQLite database (file-based)
- No authentication/multi-user support
- Limited to local network access
- No caching layer

### Future Enhancements
- Add user authentication
- Implement Redis caching
- Switch to PostgreSQL for multi-user
- Add WebSocket for real-time updates
- Implement pagination for many wallets
- Add transaction filtering/search