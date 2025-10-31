import { Router } from 'express';
import { categorizeEmail } from '../services/aiService.js'; 

const router = Router();

router.post('/categorize', async (req, res) => {
  try {
    const { emailBody } = req.body;
    if (!emailBody) {
      return res.status(400).send({ message: 'emailBody is required' });
    }
    const category = await categorizeEmail(emailBody);
    res.json({ category });
  } catch (error) {
  const errorMessage = (error as Error).message || String(error);
  res.status(500).send({ error: errorMessage });
}
});

export default router;
