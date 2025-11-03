/**
 * Standalone Image Server for Invoices
 * 
 * This server serves invoice images from the invoices/images folder.
 * Run with: node image-server.js
 * 
 * IMPORTANT: You'll need to:
 * 1. Set INVOICE_SERVER_URL environment variable in your main API
 * 2. Install dependencies: npm install express cors
 * 3. Start this server: node image-server.js
 */

const express = require('express');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express(); 
const PORT = 3004; // Use a different port

// CORS configuration - allow requests from your main API and frontend
app.use(cors({
  origin: [
    'http://localhost:3000', // Main API
    'http://localhost:3001', // Frontend
    'http://localhost:3003', // Autopayout
    'http://localhost:3004', // Image Server
    'https://autopayout.yuvanapi.com',
    'https://yuvanapi.com'
  ],
  credentials: true
}));    

// Get invoice directory - since we're running from invoices folder, use images subdirectory
function getInvoiceDir() {
  // When running from invoices folder, process.cwd() is the invoices folder itself
  // Return the images subdirectory
  return path.join(process.cwd(), 'images');
}

// Serve invoice PNG files
app.get('/invoice/:merchant_reference_number.png', (req, res) => {
  try {
    const { merchant_reference_number } = req.params;
    
    if (!merchant_reference_number) {
      return res.status(400).json({
        success: false,
        message: 'Merchant reference number is required'
      });
    }

    const invoicePath = path.join(getInvoiceDir(), `${merchant_reference_number}.png`);
    
    // Check if file exists
    if (!fs.existsSync(invoicePath)) {
      return res.status(404).json({
        success: false,
        message: 'Invoice not found'
      });
    }

    // Serve the PNG file
    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=31536000'); // Cache for 1 year
    res.sendFile(path.resolve(invoicePath));
  } catch (error) {
    console.error('❌ Error serving invoice PNG:', error);
    res.status(500).json({
      success: false,
      message: 'Error serving invoice',
      error: error.message
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    service: 'Image Server',
    invoiceDir: getInvoiceDir(),
    invoiceDirExists: fs.existsSync(getInvoiceDir()),
    timestamp: new Date().toISOString()
  });
});

app.listen(PORT, () => {
  console.log(`🖼️  Image Server running on port ${PORT}`);
  console.log(`📁 Invoice directory: ${getInvoiceDir()}`);
  console.log(`🔗 Invoice URL format: http://localhost:${PORT}/invoice/:merchant_reference_number.png`);
  console.log(`💡 Set INVOICE_SERVER_URL=http://localhost:${PORT} in your main API environment`);
});

