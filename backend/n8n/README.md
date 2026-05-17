Social Media Content Agent — n8n setup

What this provides

- An n8n workflow JSON at `backend/n8n/workflows/social-media-agent.json`.
- The workflow exposes a webhook at `/webhook-social-media` that accepts POST with JSON { topic, tone, platforms } and returns JSON with `linkedin` and `instagram` entries.

What you must configure in n8n

1. Add an environment variable or credential for `OPENAI_API_KEY` (the workflow's HTTP Request node expects a valid OpenAI API key). In n8n you can set environment variables or create an HTTP header credential.
2. Import the workflow into n8n (Workflows → Import) using the JSON file above.
3. Ensure the workflow's Webhook URL path matches your n8n endpoint. The frontend expects `http://<N8N_HOST>:<N8N_PORT>/webhook/webhook-social-media` by default.
4. If your OpenAI usage requires a different endpoint or model, update the `OpenAI Request` node's `bodyParametersJson` accordingly.

Frontend integration notes

- Set `REACT_APP_N8N_WEBHOOK` in the frontend `.env` (root of `frontend`) to point to your n8n webhook URL, for example:

  REACT_APP_N8N_WEBHOOK=http://localhost:5678/webhook/webhook-social-media

- If n8n is behind a reverse proxy, use the publicly reachable URL.
- Enable CORS in n8n or the hosting proxy so your React app can call the webhook from the browser.

Files added

- `backend/n8n/workflows/social-media-agent.json` — n8n workflow export
- `frontend/src/components/SocialMediaAgent.jsx` — small React UI component
- `frontend/src/services/n8nApi.js` — wrapper used by the component to call the webhook

Security

- Keep your OpenAI API key secret. Do NOT embed it in client-side code. Use n8n credentials or server-side storage.

Testing

- Run n8n locally (default port 5678), import the workflow, then start the frontend and open the component. Submit a topic to see generated posts.
