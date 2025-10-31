import { Router } from 'express';
import { notifySlack } from '../services/slackService.js';

const router = Router();

router.post('/slack', async (req, res) => {
  try {
    const { subject } = req.body;
    if (!subject) return res.status(400).send({ message: 'subject is required' });

    await notifySlack({ subject });
    res.send({ message: 'Slack notification sent' });
  } catch (error) {
  const errorMessage = (error as Error).message || String(error);
  res.status(500).send({ error: errorMessage });
}
});

export default router;
