import { Router } from 'express';
import { fetchEmailsFromIMAP } from '../services/imapService.js';
import { searchEmailsInElasticsearch } from '../services/elasticsearchService.js';

const router = Router();

// IMAP fetch endpoint
router.get('/fetch', async (req, res) => {
  try {
    console.log('📨 /emails/fetch endpoint called');
    await fetchEmailsFromIMAP();
    res.status(200).json({ message: 'IMAP fetch triggered successfully' });
  } catch (error) {
    const errorMessage = (error as Error).message || String(error);
    console.error('❌ Route error:', errorMessage);
    res.status(500).json({ error: errorMessage });
  }
});

// Search emails endpoint
router.get('/search', async (req, res) => {
  try {
    const { q, folder, account } = req.query;
    if (!q || typeof q !== 'string') {
      return res.status(400).json({ message: 'Query parameter "q" is required' });
    }
    const results = await searchEmailsInElasticsearch({
      query: q,
      folder: folder as string,
      account: account as string,
    });
    res.status(200).json(results);
  } catch (error) {
    const errorMessage = (error as Error).message || String(error);
    console.error('❌ Search route error:', errorMessage);
    res.status(500).json({ error: errorMessage });
  }
});

export default router;
