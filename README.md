# ResumeForge

AI-powered resume builder for Android (Expo + React Native + TypeScript).
A 4-step wizard collects contact info, experience, and education, then uses Google Gemini to generate an ATS-optimized professional profile and exports a clean PDF.

## Tech stack

- Expo SDK 51 + Expo Router (file-based navigation)
- TypeScript throughout
- Zustand + AsyncStorage for persisted draft state
- React Native Paper UI, DM Sans + DM Serif Display fonts
- `expo-print` + `expo-sharing` for PDF export
- Express + Axios proxy (`server/`) for Google Gemini API

## Repo layout

```
app/                  expo-router routes (4 wizard steps)
src/                  store, services, components, models
server/               Node/Express proxy that calls Gemini
```

## Getting started

### 1. Install client deps

```bash
npm install
```

### 2. Install + start the proxy server

The Gemini API key is **never** shipped to the client. It lives only in `server/.env`.

```bash
cd server
npm install
cp .env.example .env
# edit .env and set GEMINI_API_KEY=...
npm run dev
```

Server listens on `http://localhost:8787` by default (override with `PORT`).

### 3. Configure the client

```bash
cp .env.example .env
```

`EXPO_PUBLIC_API_BASE_URL` should point to the proxy:

| Target           | Value                                |
| ---------------- | ------------------------------------ |
| Android emulator | `http://10.0.2.2:8787`               |
| iOS simulator    | `http://localhost:8787`              |
| Physical device  | `http://<your-LAN-IP>:8787`          |

### 4. Run the app

```bash
npm run android   # or: npm start, then press 'a'
```

## Wizard flow

1. **Contact** — first/last name, email, phone, location, portfolio URL, target job title
2. **Experience** — add multiple jobs (title, company, dates, responsibilities)
3. **Education** — add multiple degrees (degree, institution, year, grade)
4. **Preview** — generates a professional profile via the proxy, shows a styled resume, exports to PDF and opens the share sheet

Drafts persist across app restarts via AsyncStorage.

## Security note

The Gemini key is held server-side. The client only sees `EXPO_PUBLIC_API_BASE_URL`, which is safe to ship.

## Scripts

| Script            | What it does                          |
| ----------------- | ------------------------------------- |
| `npm start`       | Start Expo dev server                 |
| `npm run android` | Start and open in Android emulator    |
| `npm run typecheck` | Run TypeScript without emitting    |
