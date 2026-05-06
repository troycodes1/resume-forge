import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';

import {
  ContactInfo,
  EducationEntry,
  ExperienceEntry,
} from '@/models/types';

interface ExportArgs {
  contact: ContactInfo;
  experiences: ExperienceEntry[];
  educations: EducationEntry[];
  generatedProfile: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function nl2br(value: string): string {
  return escapeHtml(value).replace(/\n/g, '<br />');
}

function formatDateRange(start: string, end: string): string {
  const s = start.trim();
  const e = end.trim();
  if (s && e) return `${s} – ${e}`;
  if (s) return `${s} – Present`;
  if (e) return e;
  return '';
}

function buildHtml(args: ExportArgs): string {
  const { contact, experiences, educations, generatedProfile } = args;

  const fullName =
    `${contact.firstName} ${contact.lastName}`.trim() || 'Your Name';

  const contactLine = [
    contact.email,
    contact.phone,
    contact.location,
    contact.portfolioUrl,
  ]
    .map((v) => v.trim())
    .filter(Boolean)
    .map(escapeHtml)
    .join(' &nbsp;·&nbsp; ');

  const experienceHtml = experiences
    .map((exp) => {
      const dates = escapeHtml(formatDateRange(exp.startDate, exp.endDate));
      return `
        <div class="entry">
          <div class="entry-row">
            <span class="entry-title">${escapeHtml(exp.jobTitle)}</span>
            <span class="entry-meta">${escapeHtml(exp.company)}${dates ? ` · ${dates}` : ''}</span>
          </div>
          ${exp.responsibilities ? `<p class="entry-body">${nl2br(exp.responsibilities)}</p>` : ''}
        </div>
      `;
    })
    .join('');

  const educationHtml = educations
    .map((edu) => {
      const meta = [edu.institution, edu.yearCompleted, edu.grade]
        .map((v) => v.trim())
        .filter(Boolean)
        .map(escapeHtml)
        .join(' · ');
      return `
        <div class="entry">
          <div class="entry-row">
            <span class="entry-title">${escapeHtml(edu.degree)}</span>
            <span class="entry-meta">${meta}</span>
          </div>
        </div>
      `;
    })
    .join('');

  return `<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${escapeHtml(fullName)} — Resume</title>
    <style>
      @page { size: A4; margin: 24mm 18mm; }
      * { box-sizing: border-box; }
      body {
        font-family: 'Helvetica', 'Arial', sans-serif;
        color: #1A1A1A;
        margin: 0;
        padding: 0;
        font-size: 11px;
        line-height: 1.5;
      }
      h1 {
        font-family: 'Georgia', 'Times New Roman', serif;
        font-size: 32px;
        font-weight: 400;
        margin: 0 0 6px 0;
        letter-spacing: -0.5px;
      }
      .target {
        color: #6B6B6B;
        font-size: 12px;
        margin-bottom: 8px;
      }
      .contact {
        color: #6B6B6B;
        font-size: 11px;
        margin-bottom: 24px;
      }
      .section { margin-bottom: 18px; }
      .section-label {
        text-transform: uppercase;
        letter-spacing: 1.2px;
        font-size: 10px;
        color: #1A1A1A;
        font-weight: 700;
        border-bottom: 1px solid #E0E0E0;
        padding-bottom: 4px;
        margin-bottom: 10px;
      }
      .profile { font-size: 12px; line-height: 1.55; color: #1A1A1A; }
      .entry { margin-bottom: 10px; }
      .entry-row {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 12px;
      }
      .entry-title { font-weight: 700; font-size: 12px; }
      .entry-meta { color: #6B6B6B; font-size: 11px; }
      .entry-body { margin: 4px 0 0 0; color: #1A1A1A; font-size: 11px; }
    </style>
  </head>
  <body>
    <h1>${escapeHtml(fullName)}</h1>
    ${contact.targetJobTitle ? `<div class="target">${escapeHtml(contact.targetJobTitle)}</div>` : ''}
    ${contactLine ? `<div class="contact">${contactLine}</div>` : ''}

    ${
      generatedProfile
        ? `<div class="section">
            <div class="section-label">Professional Profile</div>
            <p class="profile">${nl2br(generatedProfile)}</p>
          </div>`
        : ''
    }

    ${
      experiences.length > 0
        ? `<div class="section">
            <div class="section-label">Experience</div>
            ${experienceHtml}
          </div>`
        : ''
    }

    ${
      educations.length > 0
        ? `<div class="section">
            <div class="section-label">Education</div>
            ${educationHtml}
          </div>`
        : ''
    }
  </body>
</html>`;
}

/**
 * Renders the resume to a PDF on disk via expo-print and then opens
 * the OS share sheet via expo-sharing. Returns the file URI.
 */
async function exportPdf(args: ExportArgs): Promise<string> {
  const html = buildHtml(args);

  const { uri } = await Print.printToFileAsync({
    html,
    base64: false,
  });

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(uri, {
      mimeType: 'application/pdf',
      dialogTitle: 'Share your resume',
      UTI: 'com.adobe.pdf',
    });
  }

  return uri;
}

export const pdfService = {
  export: exportPdf,
};
