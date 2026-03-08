# Build & Deployment Guide

## Project Build Information

This is a full-stack crypto wallet tracker application built with:
- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express + SQLite
- **APIs**: Etherscan, BlockCypher, Solana RPC, CoinGecko

## Pre-Build Checklist

### System Requirements
- Node.js v16.0.0 or higher
- npm v7.0.0 or higher (or yarn/pnpm)
- Minimum 100MB free disk space
- Linux/macOS/Windows with bash shell

### Verify Installation
```bash
node --version    # Should be v16+
npm --version     # Should be v7+
```

## Build Steps

### 1. Install All Dependencies

```bash
# Install frontend dependencies (from root)
npm install

# Install backend dependencies
cd backend && npm install && cd ..
```

### 2. Build Frontend

```bash
npm run build
```

This creates:
- `/dist` directory with optimized production build
- Minified JavaScript and CSS
- Source maps for debugging

### 3. Build Verification

```bash
# Check frontend build
ls -la dist/
# Should see: index.html, assets/, and other files

# Check backend structure
ls -la backend/
# Should see: server.js, database.js, blockchainApis.js, routes/, package.json
```

## Running the Application

### Development Mode

```bash
# Terminal 1: Start Backend
cd backend && npm start
# Output: Server running on http://0.0.0.0:3000

# Terminal 2: Start Frontend
npm run dev
# Output: Local: http://localhost:5173/
```

Access frontend at: `http://localhost:5173`

### Production Mode

```bash
# Build production version
npm run build

# Run backend (same as always)
cd backend && npm start

# Serve frontend from dist (using simple HTTP server)
npx http-server dist/ -p 8080
```

Access frontend at: `http://localhost:8080`

## CreateOS Deployment

### Automatic Deployment

The application is ready for CreateOS deployment:

1. **Frontend** will be automatically served by CreateOS
2. **Backend** runs on `0.0.0.0:3000` as configured
3. **Database** is persisted in `/backend/database.db`

### Environment Configuration

Create `.env` file in root for frontend:
```env
VITE_API_URL=http://0.0.0.0:3000/api
```

Create `.env` in backend directory:
```env
PORT=3000
ETHERSCAN_API_KEY=your_key
BLOCKCYPHER_API_KEY=your_key
```

### Deployment Structure

```
Application Root
├── package.json           # Frontend scripts
├── vite.config.js        # Build config
├── dist/                 # Built frontend (generated)
└── backend/
    ├── package.json      # Backend scripts
    ├── server.js         # Start here
    └── database.db       # Auto-created
```

## Docker Build (Optional)

### Dockerfile for Backend

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy backend
COPY backend/package.json backend/package-lock.json ./
RUN npm install

# Copy app files
COPY backend/ ./

EXPOSE 3000

CMD ["npm", "start"]
```

### Build Docker Image

```bash
docker build -t crypto-wallet-tracker-backend .
docker run -p 3000:3000 crypto-wallet-tracker-backend
```

## Build Artifacts

### Frontend Build Output

```
dist/
├── index.html           # Entry point
├── assets/
│   ├── index-[hash].js  # Minified JavaScript
│   ├── index-[hash].css # Minified CSS
│   └── ...
└── favicon.svg          # Icon
```

**Characteristics**:
- All code minified and bundled
- Vendor code separated for caching
- Source maps available for debugging
- Ready for CDN deployment

### Backend Runtime

**Database**: `/backend/database.db`
- SQLite3 file-based database
- Auto-created on first run
- Contains: wallets, transactions, balances tables
- Persists between restarts

## Performance Metrics

### Frontend Bundle Size
- Core app: ~500KB
- With dependencies: ~2.5MB (gzipped: ~700KB)
- Loads in <2 seconds on fast connection

### Backend Startup
- Initialization time: <1 second
- Database load time: <500ms
- First API response: <100ms

### Response Times
- Get wallets: 10-50ms
- Get portfolio: 100-500ms (depends on API calls)
- Add wallet: 20-100ms
- Balance fetch: 500-2000ms (API dependent)

## Production Checklist

### Before Deployment
- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] API keys obtained and added
- [ ] Frontend built successfully
- [ ] Backend tested locally
- [ ] Database permissions verified
- [ ] Port 3000 available
- [ ] SSL/TLS configured (if public)

### Post-Deployment
- [ ] Frontend loads without errors
- [ ] Backend API responding
- [ ] Database persisting data
- [ ] Charts rendering correctly
- [ ] API integrations working
- [ ] Real-time updates functioning
- [ ] Error handling working

## Optimization Flags

### Build Optimization

```bash
# Production build with analysis
npm run build -- --analyze

# Development build with source maps
npm run dev

# Preview production build
npm run preview
```

### Environment Variables

```env
# Frontend (root .env)
VITE_API_URL=http://0.0.0.0:3000/api
VITE_ENV=production

# Backend (.env in /backend)
PORT=3000
NODE_ENV=production
ETHERSCAN_API_KEY=xxx
BLOCKCYPHER_API_KEY=xxx
```

## Build Output Validation

### Frontend Validation

```bash
# Check build output
test -f dist/index.html && echo "✓ Build successful"

# Verify all assets present
ls dist/assets/ | grep -q ".js" && echo "✓ JS bundled"
ls dist/assets/ | grep -q ".css" && echo "✓ CSS bundled"
```

### Backend Validation

```bash
# Check backend startup
cd backend && timeout 5 npm start && echo "✓ Backend starts"

# Verify database creation
test -f backend/database.db && echo "✓ Database created"
```

## Troubleshooting Build Issues

### Issue: Build fails with memory error
```bash
# Increase Node memory
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

### Issue: Port 3000 already in use
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>

# Or use different port
PORT=3001 npm start
```

### Issue: Dependencies conflict
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Repeat for backend
cd backend && rm -rf node_modules package-lock.json && npm install
```

### Issue: Build hangs
```bash
# Add timeout and verbose output
npm run build -- --timeout 120000 --verbose
```

## Size Optimization

### Frontend Size Reduction

Current sizes:
- Main JS: ~150KB (minified)
- CSS: ~30KB (minified)
- Charts.js: ~400KB (gzipped)
- Total: ~2.5MB (gzipped: ~700KB)

Options to reduce:
- Use CDN for Chart.js
- Remove unused Tailwind classes
- Lazy load chart components
- Code splitting for routes

### Backend Size Reduction

Current size: ~50MB with node_modules

Options to reduce:
- Use production flag: `npm install --production`
- Remove unused packages
- Use Alpine Linux base image
- Compress with UPX

## Monitoring Build Quality

### Frontend Quality

```bash
# Check for performance issues
npm run build -- --analyze

# Validate HTML
npm run build && html5validator dist/index.html

# Check accessibility
npm install -D axe-core
```

### Backend Quality

```bash
# Check code
npm run lint

# Test endpoints
npm test

# Check coverage
npm run coverage
```

## Scaling Considerations

### For 10-50 Users
- Current setup sufficient
- SQLite handles concurrent reads
- API rate limits may be hit frequently

### For 50-200 Users
- Consider PostgreSQL instead of SQLite
- Add caching layer (Redis)
- Implement request throttling
- Move to managed database

### For 200+ Users
- Multi-instance backend setup
- Load balancer (nginx/HAProxy)
- Dedicated database server
- CDN for frontend
- Microservices architecture

## Backup & Recovery

### Backup Database

```bash
# Copy database file
cp backend/database.db backend/database.db.backup

# Or with timestamp
cp backend/database.db "backend/database.db.backup.$(date +%Y%m%d)"
```

### Restore Database

```bash
# Restore from backup
cp backend/database.db.backup backend/database.db

# Restart backend
cd backend && npm start
```

## Version Control

### .gitignore

Ensure these are ignored:
```
node_modules/
dist/
*.db
.env
.env.local
```

### Recommended Structure

```bash
git clone <repo>
npm install
cd backend && npm install
npm run dev  # For development
npm run build  # For production
```

## Support & Diagnostics

### System Information

```bash
# Get system info for bug reports
node --version
npm --version
uname -a
ls -la dist/ backend/
```

### Log Collection

```bash
# Frontend errors (browser console)
# F12 → Console tab

# Backend errors (terminal output)
# Look for ERROR, ERR, or error messages

# Database errors
# Check backend/database.db file size and permissions
```

## Final Verification

Before considering deployment complete:

1. ✅ Frontend accessible at specified URL
2. ✅ Backend API responding to requests
3. ✅ Database persisting wallet data
4. ✅ All charts rendering correctly
5. ✅ Real-time updates working (30s refresh)
6. ✅ Add/edit/delete wallet operations working
7. ✅ Transaction history displaying
8. ✅ Portfolio calculations correct
9. ✅ No console errors in browser
10. ✅ No errors in backend terminal

---

For detailed information, see:
- QUICKSTART.md - Quick setup guide
- DEPLOYMENT.md - Deployment configuration
- ARCHITECTURE.md - Technical architecture
- FEATURES.md - Feature documentation