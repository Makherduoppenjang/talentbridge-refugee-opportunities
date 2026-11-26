import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface CandidateContext {
  fullName?: string;
  professionalField?: string;
  yearsExperience?: number;
  educationLevel?: string;
  countryOfOrigin?: string;
  currentCountry?: string;
  skills?: string[];
  softSkills?: string[];
  bio?: string;
  cvSummary?: string;
}

const MODE_GUIDANCE: Record<string, string> = {
  cv: 'Focus on improving CV structure, writing impact-driven bullet points with measurable outcomes, and translating international job titles or qualifications into globally recognized terminology.',
  skills: 'Analyze the candidate profile to identify core technical strengths, transferable skills across industries, and 3-5 high-leverage adjacent skills or micro-credentials to prioritize.',
  interview: 'Act as a supportive hiring manager. Provide structured STAR-method interview preparation, realistic role-specific questions, and constructive framing tips for career gaps caused by displacement.',
  cover_letter: 'Draft a tailored, concise, and confident professional cover letter based on the user prompt and candidate profile, emphasizing verifiable competence and readiness.',
  career_paths: 'Suggest realistic short-term bridge roles and long-term career pathways aligned with the candidate background, including remote and local options.',
  portfolio: 'Guide the candidate on structuring portfolio case studies (Problem, Approach, Tools, Outcome) even when prior work documents or employer records were lost during displacement.',
  general: 'Provide practical, empathetic, and structured career guidance tailored to displaced professionals seeking dignified employment.'
};

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    geminiConfigured: Boolean(process.env.GEMINI_API_KEY?.trim()),
  });
});

app.post('/api/assistant', async (req, res) => {
  try {
    const body = req.body as {
      message?: unknown;
      mode?: unknown;
      candidateProfile?: CandidateContext;
      history?: ChatTurn[];
    };

    if (typeof body.message !== 'string' || body.message.trim().length === 0) {
      res.status(400).json({ error: 'Please enter a valid career question or prompt.' });
      return;
    }

    if (body.message.length > 4000) {
      res.status(400).json({ error: 'Message exceeds maximum allowed length (4,000 characters).' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }

    const modeKey = typeof body.mode === 'string' && body.mode in MODE_GUIDANCE ? body.mode : 'general';
    const profile = body.candidateProfile;

    const profileSummary = profile
      ? [
          profile.fullName ? `Name: ${profile.fullName}` : null,
          profile.professionalField ? `Field: ${profile.professionalField}` : null,
          typeof profile.yearsExperience === 'number' ? `Experience: ${profile.yearsExperience} years` : null,
          profile.educationLevel ? `Education: ${profile.educationLevel}` : null,
          profile.currentCountry ? `Current Residence: ${profile.currentCountry}` : null,
          Array.isArray(profile.skills) && profile.skills.length > 0
            ? `Technical Skills: ${profile.skills.slice(0, 20).join(', ')}`
            : null,
          Array.isArray(profile.softSkills) && profile.softSkills.length > 0
            ? `Soft Skills: ${profile.softSkills.slice(0, 12).join(', ')}`
            : null,
          profile.cvSummary ? `CV Summary: ${profile.cvSummary.slice(0, 1200)}` : null,
        ]
          .filter(Boolean)
          .join('\n')
      : 'No candidate profile attached yet.';

    const systemInstruction = [
      'You are the TalentBridge AI Career Assistant, supporting skilled refugees and displaced professionals in rebuilding their careers.',
      'Your tone is respectful, practical, clear, and encouraging—never condescending.',
      'Use clear headings, concise bullet points, and actionable next steps.',
      'Never give formal legal immigration or financial advice; if asked about work permits or taxes, provide educational framing and direct the user to the Legal & Financial Guidance section and accredited legal aid.',
      `Focus Mode: ${MODE_GUIDANCE[modeKey]}`,
      `Candidate Profile Context:\n${profileSummary}`,
    ].join('\n\n');

    const safeHistory = Array.isArray(body.history)
      ? body.history
          .slice(-8)
          .filter(
            (turn): turn is ChatTurn =>
              Boolean(turn) &&
              (turn.role === 'user' || turn.role === 'assistant') &&
              typeof turn.content === 'string' &&
              turn.content.trim().length > 0
          )
      : [];

    const conversationTranscript = safeHistory
      .map((turn) => `${turn.role === 'user' ? 'Candidate' : 'Career Assistant'}: ${turn.content.slice(0, 1500)}`)
      .join('\n\n');

    const prompt = conversationTranscript
      ? `Previous conversation:\n${conversationTranscript}\n\nCandidate's new request:\n${body.message.trim()}`
      : body.message.trim();

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const replyText = response.text;
    if (!replyText) {
      res.status(502).json({ error: 'The assistant returned an empty response. Please try again.' });
      return;
    }

    res.json({ reply: replyText });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unexpected server error';
    console.error('Gemini assistant error:', message);

    if (message.includes('PERMISSION_DENIED') || message.includes('API_KEY_INVALID') || message.includes('403') || message.includes('400')) {
      res.status(401).json({
        error: 'The server Gemini API key appears invalid or lacks permission. Please verify GEMINI_API_KEY in Settings > Secrets.',
      });
      return;
    }
    if (message.includes('RESOURCE_EXHAUSTED') || message.includes('429')) {
      res.status(429).json({
        error: 'AI assistant rate limit reached. Please wait a moment and try again.',
      });
      return;
    }
    res.status(500).json({
      error: 'Unable to reach the AI Career Assistant right now. Please try again shortly.',
    });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TalentBridge server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
