import axios, { AxiosError } from 'axios';

import {
  ContactInfo,
  EducationEntry,
  ExperienceEntry,
} from '@/models/types';

interface GenerateProfileArgs {
  contact: ContactInfo;
  experiences: ExperienceEntry[];
  educations: EducationEntry[];
}

interface GenerateProfileResponse {
  profile: string;
}

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

/**
 * Calls the ResumeForge proxy server, which holds the Anthropic API key
 * server-side and uses it to call the Anthropic Messages API. The proxy
 * builds the prompt described in the spec and returns just the profile text.
 */
export async function generateProfile(
  args: GenerateProfileArgs,
): Promise<string> {
  if (!BASE_URL) {
    throw new Error(
      'EXPO_PUBLIC_API_BASE_URL is not set. Add it to .env (e.g. http://10.0.2.2:8787 for Android emulator).',
    );
  }

  const url = `${BASE_URL.replace(/\/$/, '')}/api/generate-profile`;

  let response;
  try {
    response = await axios.post<GenerateProfileResponse>(
      url,
      {
        contact: args.contact,
        experiences: args.experiences,
        educations: args.educations,
      },
      {
        headers: { 'Content-Type': 'application/json' },
        timeout: 30_000,
      },
    );
  } catch (e) {
    const err = e as AxiosError;

    // When the proxy is unreachable, Axios (RN) frequently returns a generic
    // "Network Error" without a response.
    const isNetworkError =
      (err.message?.toLowerCase().includes('network') ?? false) &&
      err.response == null;

    if (isNetworkError) {
      const base = BASE_URL.replace(/\/$/, '');
      const hint =
        base.includes('10.0.2.2') || base.includes('localhost')
          ? 'If you are on a physical phone, set EXPO_PUBLIC_API_BASE_URL to your computer LAN IP (e.g. http://192.168.x.x:8787). If you are on an Android emulator, keep http://10.0.2.2:8787. Also ensure `server/` is running (npm run dev).'
          : 'Ensure the proxy server is running and reachable from your device (same Wi‑Fi, firewall allows port 8787).';

      throw new Error(
        `Cannot reach the ResumeForge proxy at ${base} (Network Error). ${hint}`,
      );
    }

    throw new Error(
      err.response?.data
        ? `Profile generation failed: ${JSON.stringify(err.response.data)}`
        : `Profile generation failed: ${err.message}`,
    );
  }

  const profile = response.data?.profile?.trim() ?? '';
  if (!profile) {
    throw new Error('The proxy returned an empty profile.');
  }
  return profile;
}
