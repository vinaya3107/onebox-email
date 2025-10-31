import { Router } from 'express';
import { triggerWebhook } from '../services/webhookService.js';

const router = Router();

router.post('/webhook', async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).send({ message: 'email is required' });

    await triggerWebhook(email);
    res.send({ message: 'Webhook triggered' });
  }catch (error) {
  const errorMessage = (error as Error).message || String(error);
  res.status(500).send({ error: errorMessage });
}
});

export default router;
