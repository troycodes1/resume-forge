import 'dotenv/config';

import axios, { AxiosError } from 'axios';
import cors from 'cors';
import express, { Request, Response } from 'express';

interface ContactInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  portfolioUrl: string;
  targetJobTitle: string;
}

interface ExperienceEntry {
  id: string;
  jobTitle: string;
  company: string;
  startDate: string;
  endDate: string;
  responsibilities: string;
}

interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  yearCompleted: string;
  grade: string;
}

interface GenerateProfileBody {
  contact: ContactInfo;
  experiences: ExperienceEntry[];
  educations: EducationEntry[];
}

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const PORT = Number(process.env.PORT ?? 8787);
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? '*';
const GEMINI_MODEL = process.env.GEMINI_MODEL ?? 'gemini-2.5-flash';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
  GEMINI_MODEL,
)}:generateContent`;

if (!GEMINI_API_KEY) {
  console.warn(
    '[resume-forge-server] WARNING: GEMINI_API_KEY is not set. /api/generate-profile will return 500 until you set it in server/.env.',
  );
}

const app = express();
app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', (_req: Request, res: Response) => {
  res.json({ ok: true });
});

function buildPrompt(body: GenerateProfileBody): string {
  const { contact, experiences, educations } = body;

  const targetJobTitle = contact.targetJobTitle?.trim() || 'a professional role';

  const experienceLines =
    experiences.length > 0
      ? experiences
          .map(
            (e) =>
              `${e.jobTitle} at ${e.company}: ${e.responsibilities}`.trim(),
          )
          .join('; ')
      : 'no prior roles listed';

  const educationLines =
    educations.length > 0
      ? educations
          .map((e) => `${e.degree}, ${e.institution}, ${e.yearCompleted}`.trim())
          .join('; ')
      : 'no formal education listed';

  return [
    'You are a professional resume writer.',
    'Write a compelling 3-4 sentence professional profile for a resume.',
    `The candidate is applying for: ${targetJobTitle}.`,
    `Work experience: ${experienceLines}.`,
    `Education: ${educationLines}.`,
    'Requirements: ATS-optimized, third person, no "I", achievement-oriented, keyword-rich for the target role.',
    'Return ONLY the profile paragraph.',
  ].join(' ');
}

function isValidBody(body: unknown): body is GenerateProfileBody {
  if (!body || typeof body !== 'object') return false;
  const b = body as Partial<GenerateProfileBody>;
  return (
    !!b.contact &&
    typeof b.contact === 'object' &&
    Array.isArray(b.experiences) &&
    Array.isArray(b.educations)
  );
}

app.post('/api/generate-profile', async (req: Request, res: Response) => {
  if (!GEMINI_API_KEY) {
    return res.status(500).json({
      error: 'Server is missing GEMINI_API_KEY. Set it in server/.env.',
    });
  }

  if (!isValidBody(req.body)) {
    return res.status(400).json({
      error:
        'Request body must include `contact`, `experiences`, and `educations`.',
    });
  }

  const prompt = buildPrompt(req.body);

  try {
    const response = await axios.post(
      GEMINI_URL,
      {
        contents: [
          {
            role: 'user',
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          maxOutputTokens: 1000,
        },
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': GEMINI_API_KEY,
        },
        timeout: 30_000,
      },
    );

    const parts = response.data?.candidates?.[0]?.content?.parts;
    const profile: string =
      (Array.isArray(parts)
        ? parts
            .map((p: unknown) =>
              typeof (p as { text?: unknown })?.text === 'string'
                ? ((p as { text: string }).text ?? '')
                : '',
            )
            .join('')
        : '')?.toString().trim() ?? '';

    if (!profile) {
      return res
        .status(502)
        .json({ error: 'Gemini returned an empty response.' });
    }

    return res.json({ profile });
  } catch (err) {
    const axiosErr = err as AxiosError;
    const status = axiosErr.response?.status ?? 502;
    const data = axiosErr.response?.data;
    console.error(
      '[resume-forge-server] Gemini error:',
      status,
      data ?? axiosErr.message,
    );
    return res.status(502).json({
      error: 'Failed to generate profile from Gemini.',
      details:
        typeof data === 'object' && data !== null
          ? data
          : { message: axiosErr.message },
    });
  }
});

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`[resume-forge-server] Listening on http://localhost:${PORT}`);
});
