import express from 'express';
import { searchEmails } from '../services/elasticsearch';

const router = express.Router();

/**
 * GET /emails?query=...
 * Returns emails from Elasticsearch
 */
router.get('/', async (req, res) => {
  try {
    const { query, account, folder } = req.query;

    const emails = await searchEmails(
      String(query || ''),
      String(account || ''),
      String(folder || '')
    );

    res.json(emails);
  } catch (err) {
    console.error('Error fetching emails:', err);
    res.status(500).send('Server error');
  }
});

export default router;
