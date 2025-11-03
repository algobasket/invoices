# NGINX Configuration for Invoice Image Server

## Overview

The invoice image server runs on port 3004 and needs to be configured in NGINX to proxy requests.

## Configuration Added

Both NGINX configuration files have been updated to proxy `/invoice/` requests to the image server:

### 1. Main NGINX Config (`NGINX.conf`)
- Domain: `yuvanapi.com` / `www.yuvanapi.com`
- Invoice requests are proxied to `http://localhost:3004/invoice/`

### 2. Autopayout NGINX Config (`autopayout/NGINX.conf`)
- Domain: `autopayout.yuvanapi.com`
- Invoice requests are proxied to `http://localhost:3004/invoice/`

## Location Block Added

```nginx
location /invoice/ {
    proxy_pass http://localhost:3004/invoice/;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
    proxy_http_version 1.1;
    
    # Cache headers for images
    proxy_cache_valid 200 1y;
    add_header Cache-Control "public, max-age=31536000, immutable";
}
```

## Deployment Steps

1. **Update NGINX Configuration**
   ```bash
   # Copy the updated NGINX config to your server
   # Usually located at: /etc/nginx/sites-available/your-site
   ```

2. **Test NGINX Configuration**
   ```bash
   sudo nginx -t
   ```

3. **Reload NGINX**
   ```bash
   sudo systemctl reload nginx
   # or
   sudo nginx -s reload
   ```

4. **Ensure Image Server is Running**
   ```bash
   cd /path/to/invoices
   pm2 start ecosystem.config.js
   pm2 save
   ```

5. **Verify Image Server is Accessible**
   ```bash
   # Check if server is running
   curl http://localhost:3004/health
   
   # Test invoice access through NGINX
   curl https://autopayout.yuvanapi.com/invoice/REJECT_1762107314444.4614.png
   ```

## Important Notes

- The `/invoice/` location block **must come before** static asset location blocks that match `.png` files
- The image server must be running on port 3004 for NGINX to successfully proxy requests
- Cache headers are set to cache images for 1 year (31536000 seconds)
- Make sure the image server is started with PM2 and set to auto-start on boot

## Troubleshooting

### Issue: 502 Bad Gateway
- **Cause**: Image server is not running on port 3004
- **Solution**: Start the image server with `pm2 start ecosystem.config.js`

### Issue: 404 Not Found
- **Cause**: Invoice file doesn't exist or wrong path
- **Solution**: Check if the invoice PNG file exists in the invoices/images folder

### Issue: NGINX configuration error
- **Cause**: Syntax error in NGINX config
- **Solution**: Run `sudo nginx -t` to check for syntax errors

### Verify Image Server
```bash
# Check PM2 status
pm2 status

# Check logs
pm2 logs invoice-image-server

# Test directly (bypass NGINX)
curl http://localhost:3004/invoice/REJECT_1762107314444.4614.png
```


