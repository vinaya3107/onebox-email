import express from 'express';
import dotenv from 'dotenv';

import emailRoutes from './routes/emailRoutes.js';
import aiRoutes from './routes/aiRoutes.js';
import slackRoutes from './routes/slackRoutes.js';
import webhookRoutes from './routes/webhookRoutes.js';

dotenv.config();

const app = express();
app.use(express.json());

// Set request timeout globally (20 seconds)
app.use((req, res, next) => {
  req.setTimeout(20000);
  res.setTimeout(20000);
  next();
});

// Root route
app.get('/', (req, res) => {
  res.json({ message: 'Backend server is running.' });
});

// Register all routes
app.use('/emails', emailRoutes);
app.use('/ai', aiRoutes);
app.use('/notify', slackRoutes);
app.use('/trigger', webhookRoutes);

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`✅ Server successfully listening on http://localhost:${PORT}`);
});

// Handle server errors
server.on('error', (err: any) => {
  console.error('❌ Server error:', err);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason: any) => {
  console.error('❌ Unhandled Rejection:', reason);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err: any) => {
  console.error('❌ Uncaught Exception:', err);
  process.exit(1);
});
