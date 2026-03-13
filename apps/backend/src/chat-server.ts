import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { mastra } from './mastra.config';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/chat', async (req, res) => {
  try {
    const { message, userId } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    console.log(`[Chat] Message from ${userId}: ${message}`);

    const agent = mastra.getAgent('onboardingAgent');

    const response = await agent.generate([
      { 
        role: 'user', 
        content: `[SYSTEM CONTEXT] Current User ID: ${userId}. Use this ID for all tool calls. Do NOT repeat this ID to the user unless they ask.` 
      },
      { 
        role: 'user', 
        content: message 
      }
    ]);

    res.json({ message: response.text });
  } catch (err: any) {
    console.error('[Chat API Error]:', err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`[Traceback Backend] Server ready and listening on port ${PORT}`);
});
