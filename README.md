# SkillSwap AU

SkillSwap AU — Peer-to-peer non-monetary skill exchange marketplace for Air University students, featuring semantic skill matching, daily coaching tips, customizable 3-month learning roadmaps, and progressive checkpoint quizzes.

**Live demo:** [Live Demo Link] — add your Vercel URL after deployment.

A credential-free demo. Profiles, exchanges, roadmaps, progress and quiz results are stored in **this browser’s localStorage**. All sample students are fictional.

## Features

- Student profiles, multiple teach/learn skills, suggestions, matching and marketplace filters.
- Requests, demo-profile switching, scheduling notes and self-reported ratings.
- Curated daily coaching, editable 12-week roadmaps and practice quizzes.
- Reciprocal matching and three-way circle discovery (not group requests).

## Local Setup

1. Install Node.js 20 or newer from <https://nodejs.org/>. Close and reopen Command Prompt after installation.
2. Extract the ZIP and open Command Prompt in the project folder.
3. Run:

```cmd
node --version
npm install
npm start

REM In another terminal, run tests:
npm test
```

4. Open <http://localhost:3000>. Stop with `Ctrl+C`. No packages or credentials are required.

## Vercel Deployment

1. Extract the project and upload the **contents of the folder** to a new GitHub repository. `package.json`, `vercel.json`, `api`, `lib`, `public`, `tests` and `server.js` must be at repository root. Include `.gitignore` and `.env.example`; never upload `.env`.
2. In Vercel, choose **Add New → Project**, import the repository, select **Other** as the framework preset, and deploy. `vercel.json` serves `public` as static files; files under `api` are Node functions. No environment variables or database setup are needed.
3. Open the Vercel URL in a fresh browser and run the demo below. This package was tested locally; a real Vercel deployment has not been verified.

Local development requires Node. Visitors to the deployed URL need only a browser.

## Judge walkthrough

1. The **Daily coach** automatically cycles tips for the active profile’s offered and desired skills. Tips rotate every eight seconds; pin or hover to pause. Swipe or focus the card and use the arrow keys to browse, including when reduced motion is enabled.
2. Select Ayesha and open **Your matches**. Bilal is a reciprocal match: Python Programming for Graphic Designing. Preview the 12-week roadmap and checkpoint questions.
3. Send a request. In **Judge mode**, switch to Bilal, open **Exchanges**, and accept. Open **12-week roadmap**, the learning track is selected automatically; choose a matching skill if several are available, and start it. To review a partner’s existing track, use its review button in Exchanges.
4. Tick a week to update the progress bar. Choose **Customize syllabus together** to edit, add, remove, or reorder modules and add a note. Save; each participant must separately click **Agree to syllabus** in Judge mode. Any later syllabus edit clears those confirmations.
5. Open **Checkpoint tests**. All tiers are inspectable; the learner must pass 3 of 5 at Easy before submitting Medium, then pass Medium before submitting Hard. Each submission explains the answers. Earned Bronze, Silver and Gold practice badges appear on the learner's profile. The mentor's profile counts unique learners who passed at least one checkpoint.
6. Switch to Sara and open **Your matches** to see the Video Editing → UI/UX Design → Digital Marketing three-person discovery circle. Group requests are not implemented; arrange separate exchanges.
7. The accepted exchange also supports a scheduling note, completion rating and self-reported hours. **Reset demo** clears the current browser's demo after confirmation.

The skill library contains 8 mentor tips, 8 learner tips, 12 weekly modules and 15 explained questions per skill for Python Programming, Graphic Designing, Web Development, Video Editing, UI/UX Design, Digital Marketing and Data Science. These are curated materials, not generative AI. For an unrecognized custom skill, the coach provides clearly labeled general session prompts; it does not invent technical lessons or quiz answers. An accepted exchange can start a blank 12-week outline and customize it together. Known aliases such as Python and Graphic Design resolve to their curated skill.

## Important limitations

- **One browser, not real cross-device collaboration:** Judge mode simulates both participants in the same browser. An agreement is two demo-profile confirmations, not proof of identity or consent. Clearing browser storage deletes the data. A previous SkillSwap v2 browser dataset is copied into a new v3 key when available; it is not removed. Reset affects only the v3 demo.
- **No login or access control:** Anyone using that browser can switch profiles or alter the demo. Use fictional data only. A real product needs authenticated campus enrollment, server-side authorization, privacy controls, durable shared storage, abuse prevention, moderation and security review.
- **Practice, not verification:** Quiz questions and answers are delivered to the browser. Badges, hours and mentor counts are self-assessed demo indicators, not verified credentials or evidence of attendance.
- Common aliases and close typos are normalized for partner matching. Heuristics may make mistakes; check suggested skills. Category and availability only break ties. Three-way circles are suggestions, not a group-exchange lifecycle.
- All features work without API keys. There is no external AI call, database, OTP, live chat, or remote state sync. `/api/ai-roadmap` remains as a compatibility endpoint: for supported skills it returns a curated four-session reciprocal preview; it does not claim to generate AI content.

## Audit and architecture

The earlier version used optional remote storage and external AI configuration; this version intentionally removes both integrations to meet the credential-free requirement. `api/state.js` returns `{mode: "local", state: ...}` immediately. `api/action.js` reports that mutations belong in the browser; `lib/redis.js` is a non-network compatibility stub. `public/core.js` validates and applies local demo transitions, and `public/skillEngine.js` contains the curated content. `server.js` is only a localhost development server; it does not write JSON or SQLite files. Vercel serves `api/` handlers directly.

`.env` and `.env.*` are ignored; `.env.example` contains no credentials. Do not commit personal data or credentials. Do not mistake client-side validation, local demo limits, or escaped rendering for production security.

## Tests

Run `npm test` for dependency-free tests covering the seven skill banks, matching, three-way discovery, quiz scoring and locks, syllabus editing, demo confirmations, progress, exchange lifecycle, reset and local API mode. Desktop and mobile user flows were also tested with an external Playwright development harness; Playwright is not required to run the app.
