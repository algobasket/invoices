# Invoice Image Server

Standalone Express server for serving invoice PNG files.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install PM2 globally (if not already installed):
```bash
npm install -g pm2
```

3. Start the server:

### Option 1: Direct Node (Development)
```bash
npm start
```

### Option 2: With Nodemon (Development with auto-reload)
```bash
npm run dev
```

### Option 3: With PM2 (Production - Recommended)
```bash
# Start with PM2
npm run pm2:start

# Or use PM2 directly
pm2 start ecosystem.config.js
```

## PM2 Commands

```bash
# Start the server
npm run pm2:start
# or: pm2 start ecosystem.config.js

# Stop the server
npm run pm2:stop
# or: pm2 stop invoice-image-server

# Restart the server
npm run pm2:restart
# or: pm2 restart invoice-image-server

# Delete from PM2
npm run pm2:delete
# or: pm2 delete invoice-image-server

# View logs
npm run pm2:logs
# or: pm2 logs invoice-image-server

# Monitor processes
npm run pm2:monit
# or: pm2 monit

# Save PM2 process list (to restore on restart)
npm run pm2:save
# or: pm2 save

# Generate startup script (for auto-start on system boot)
npm run pm2:startup
# or: pm2 startup
# Follow the instructions shown to enable auto-start
```

## PM2 Auto-Start on System Boot

1. Generate startup script:
```bash
npm run pm2:startup
```

2. Follow the command shown (usually something like):
```bash
sudo env PATH=$PATH:/usr/bin pm2 startup systemd -u your-username --hp /home/your-username
```

3. Save current PM2 process list:
```bash
npm run pm2:save
```

Now the image server will automatically start when your system boots!

## Configuration

- **Port**: Set in `ecosystem.config.js` or via `IMAGE_SERVER_PORT` environment variable (default: 3004)
- **Invoice Directory**: Automatically uses images subdirectory (invoices/images folder)
- **PM2 Config**: See `ecosystem.config.js` for PM2 settings

## Environment Variables

```bash
IMAGE_SERVER_PORT=3004  # Optional: Custom port
NODE_ENV=production     # Set environment
```

## Usage

After starting, the server will be available at:
- `http://localhost:3004/invoice/:merchant_reference_number.png`
- Health check: `http://localhost:3004/health`

## Integration

In your main API server, set the environment variable:
```bash
INVOICE_SERVER_URL=http://localhost:3004
```

This will make all invoice links point to this image server.

## PM2 Logs Location

Logs are stored in:
- Error logs: `./logs/pm2-error.log`
- Output logs: `./logs/pm2-out.log`

Make sure the `logs` directory exists, or PM2 will create it automatically.

