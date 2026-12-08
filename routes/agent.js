import { Router } from 'express';
import { findCompanies } from '../agent.js';

const router = Router();

router.post('/find-companies', async (req, res) => {
  const { resumePath } = req.body;
  if (!resumePath) return res.status(400).json({ error: 'resumePath is required' });

  try {
    const companies = await findCompanies(resumePath);
    res.json({ companies });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
