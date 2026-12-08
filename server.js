import 'dotenv/config';
import express from 'express';
import agentRouter from './routes/agent.js';

const app = express();
app.use(express.json());
app.use('/api/agent', agentRouter);
app.get('/health', (_, res) => res.send('OK'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
