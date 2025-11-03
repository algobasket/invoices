/**
 * PM2 Ecosystem Configuration for Invoice Image Server
 * 
 * Start: pm2 start ecosystem.config.js
 * Stop: pm2 stop invoice-image-server
 * Restart: pm2 restart invoice-image-server
 * Delete: pm2 delete invoice-image-server
 * Logs: pm2 logs invoice-image-server
 * Monitor: pm2 monit
 */

module.exports = {
  apps: [{
    name: 'invoice-image-server',
    script: 'image-server.js',
    instances: 1, // Single instance (can increase for load balancing)
    exec_mode: 'fork', // 'fork' for single instance, 'cluster' for multiple
    autorestart: true,
    watch: false, // Set to true for development auto-reload
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      IMAGE_SERVER_PORT: 3004
    },
    env_development: {
      NODE_ENV: 'development',
      IMAGE_SERVER_PORT: 3004
    },
    error_file: './logs/pm2-error.log',
    out_file: './logs/pm2-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    time: true
  }]
};


