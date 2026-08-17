# Friends of Finance CRM

A lightweight, deployable CRM-style dashboard for the Friends of Finance Task 3 assignment.

## Features

- 15 fictional members and sample activity
- Community overview
- Member list with search and filters
- Member-detail/history view
- Follow-up queue
- Newly joined view
- Highly active view
- At risk / Dormant view
- Add and update members
- Owner and next-action fields
- Activity-based status classification
- Simulated AI-assisted next-step suggestion
- Help section and testing checklist
- Browser localStorage persistence

## Important assignment safeguards

All member records are fictional. The dashboard does not contact real finance professionals.

The AI feature is explicitly labelled **SIMULATED**. It is a transparent rule-based recommendation, not an external AI API. It does not send messages, invent personalisation, or infer buying intent.

Commercial signals are separate from the activity score and are not included in this demo.

## Activity rules

- Newly joined: joined within 14 days AND 0–2 activities in the last 30 days
- Active: not at risk/dormant and fewer than 5 recent activities
- Highly active: 5+ activities in the last 30 days
- At risk: no activity for 14–29 days
- Dormant: no activity for 30+ days

## Local development

Simply open `index.html` in a browser.

For a local server:

```bash
python -m http.server 8000
```

Then open:

`http://localhost:8000`

## Deploy

### GitHub Pages

1. Create a GitHub repository.
2. Upload `index.html`, `style.css`, `app.js`, and `README.md`.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select `main` and `/ (root)`.
6. Save.
7. GitHub will provide a public Pages URL.

### Netlify

Drag the project folder into Netlify's deployment area, or connect the GitHub repository. No build command is required.

### Vercel

Import the GitHub repository into Vercel. Use the default static settings; no build command is required.

## Note about data

This demo stores edits in browser localStorage. That means changes are local to the browser/device and are not a shared multi-user database. For the assignment, this is sufficient as a working static CRM demo. A production CRM would require a backend database and authentication.
