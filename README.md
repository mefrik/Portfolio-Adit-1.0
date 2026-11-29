# Aditya Portfolio 2.0

A clean, responsive React portfolio starter with Apple-inspired scroll storytelling and a cloud AI portfolio assistant.

## Requirements
- Node.js 20 or newer (recommended)
- npm
- For cloud AI deployment: Firebase project, Firebase CLI, billing-enabled Firebase plan, and a Gemini API key.

## Run locally
1. Extract the ZIP.
2. Open the extracted `aditya-portfolio-2` folder in VS Code.
3. Open a terminal in that folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL printed by Vite (usually http://localhost:5173).

The website runs without Firebase credentials. The AI chat will use a local demo response and indicate that it is in demo mode.

## Personalize content
Edit:
- `src/data/portfolio.js` — profile, skills, experience, projects and contact links.
- `index.html` — page title and SEO description.
- `public/` — add your own CV and project images.

Important: sample project descriptions are marked as examples/placeholders. Replace them with verified details before publishing.

## Enable cloud AI (Gemini + Firebase)
1. Create a Firebase project at https://console.firebase.google.com.
2. Enable Firestore and create a database.
3. Enable Firebase Functions and Hosting. Cloud Functions deployment generally requires the Blaze pay-as-you-go plan.
4. Install Firebase CLI: `npm install -g firebase-tools`
5. Run `firebase login`, then `firebase use --add`.
6. In `functions/`, install dependencies: `npm install`.
7. Set the Gemini key as a Functions secret:

```bash
firebase functions:secrets:set GEMINI_API_KEY
```

Paste the key when prompted. Do not put the key in `.env`, `VITE_` variables, frontend source code, or Git.
8. Deploy:

```bash
firebase deploy --only firestore:rules,functions,hosting
```

9. Copy the deployed function URL into `.env` as `VITE_AI_ENDPOINT`, and set `VITE_USE_CLOUD_AI=true`.
10. Rebuild and deploy hosting:

```bash
npm run build
firebase deploy --only hosting
```

The Hosting rewrite `/api/**` is configured to route to the `portfolioChat` function in `asia-southeast1`. If you change the function region, update `firebase.json`.

## AI knowledge
The initial server-side knowledge is in `functions/src/knowledge.js`. It contains a few grounded high-level facts and clearly marked placeholders. Replace or expand it with verified professional details. The first version uses simple keyword-based retrieval to keep deployment lightweight; it is not a vector database implementation.

## Security notes
- Gemini credentials are stored in Firebase Secret Manager.
- Firestore client rules deny all direct access by default.
- The function validates message length and uses basic per-IP throttling. This in-memory throttle is best-effort and is not a distributed production rate limiter.
- Add Firebase App Check / a stronger distributed rate limiter before promoting the endpoint publicly.
- Do not add private personal data to public AI knowledge.
- Monitor Gemini usage and configure billing budgets/alerts.

## Build check
```bash
npm run build
```
