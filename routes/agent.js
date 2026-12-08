import { Router } from 'express';
import { findCompanies } from '../agent.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = Router();

router.post('/find-companies', async (req, res) => {
  // Use resume from project directory by default, or accept custom path
  const resumePath = req.body.resumePath || path.join(__dirname, '..', 'mimoh_shukla.pdf');

  try {
    const companies = await findCompanies(resumePath);
    res.json({ 
      resumeUsed: resumePath,
      totalCompanies: companies.length,
      companies 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
