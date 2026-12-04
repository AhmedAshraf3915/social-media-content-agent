# Social Media Content Agent

Generate platform-specific LinkedIn and Instagram content from a topic, tone, and target audience. The React frontend sends requests to an Express API, which delegates generation to an n8n workflow connected to OpenAI.

## Features

- Create LinkedIn posts and Instagram captions from one prompt.
- Choose a professional, casual, humorous, inspirational, or educational tone.
- Specify a target audience.
- Preview generated content, hashtags, and calls to action.
- Check backend health and workflow configuration.

## Technology

- Frontend: React 18, Vite, Tailwind CSS, Axios
- Backend: Node.js, Express, Axios
- AI workflow: n8n and OpenAI

## Project layout

```text
backend/
  src/                         Express API
  n8n/workflows/
    social-media-agent.json    n8n workflow export
frontend/
  src/                         React application
Social Media Posts Generator.json
                               Additional n8n workflow export
```

## Prerequisites

- Node.js and npm
- n8n
- An OpenAI API key

## Setup

1. Start n8n and import `backend/n8n/workflows/social-media-agent.json`.
2. Configure the workflow's OpenAI request with your API key using n8n credentials or an authorization header. Do not put API keys in frontend code or commit them.
3. Configure the n8n workflow to return generated content in the format expected by the API:

   ```json
   {
     "linkedin": {
       "post": "A professional post",
       "hashtags": ["#Example"],
       "cta": "Learn more"
     },
     "instagram": {
       "caption": "A short caption",
       "hashtags": ["#Example"],
       "cta": "Share your thoughts"
     }
   }
   ```

   The workflow may return this object directly or wrap it in a `data` property. The included workflow export may need adjustment to produce this response shape.

4. Create `backend/.env` and set the webhook URL for your active n8n workflow:

   ```dotenv
   PORT=5000
   N8N_WEBHOOK_URL=http://localhost:5678/webhook/webhook-social-media
   ```

5. In one terminal, install dependencies and start the backend:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

6. In another terminal, install dependencies and start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

7. Open the Vite URL shown in the terminal (typically `http://localhost:3000`).

## API

The frontend uses the Vite development proxy to reach `http://localhost:5000`.

### `POST /api/generate`

Request:

```json
{
  "topic": "Sustainable fashion",
  "tone": "professional",
  "audience": "small business owners"
}
```

`topic` and `audience` must be 3–500 characters. `tone` must be one of `professional`, `casual`, `humorous`, `inspirational`, or `educational`.

### `GET /api/health`

Returns the backend health status.

### `GET /api/status`

Returns backend status and the configured n8n webhook URL.

## Development

- `cd frontend && npm run build` builds the frontend for production.
- `cd backend && npm start` starts the API without the development watcher.

The n8n workflow must be active and reachable from the backend. If the frontend reports a service error, check the backend logs, `N8N_WEBHOOK_URL`, and the workflow's OpenAI credentials and response format.
