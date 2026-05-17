# ✅ Project Setup Checklist

## What's Already Built

- ✅ **n8n Workflow JSON** (`backend/n8n/workflows/social-media-agent.json`)
  - 5 nodes: Webhook → Set Prompt → OpenAI Request → Parse Response → Respond
  - Accepts: `{ topic, tone, platforms }`
  - Returns: `{ linkedin: {...}, instagram: {...} }`

- ✅ **React Component** (`frontend/src/components/SocialMediaAgent.jsx`)
  - Form with topic input, tone selector, submit button
  - Displays generated JSON response
  - Handles loading & error states

- ✅ **Frontend Service** (`frontend/src/services/n8nApi.js`)
  - Calls n8n webhook via `generatePosts()` function
  - Reads webhook URL from `.env` (fallback: `http://localhost:5678/webhook/webhook-social-media`)

- ✅ **Documentation** (`SETUP_AND_TEST.md`)
  - Complete step-by-step setup guide
  - Testing procedures with curl
  - Troubleshooting tips

---

## What YOU Need To Do

### 🔴 Required (Before Testing)

1. **Get OpenAI API Key**
   - Visit: https://platform.openai.com/api/keys
   - Create a key and save it

2. **Install & Run n8n**

   ```bash
   npm install -g n8n
   n8n start
   ```

3. **Import Workflow into n8n**
   - Go to: http://localhost:5678
   - Workflows → Import from File
   - Select: `backend/n8n/workflows/social-media-agent.json`

4. **Add OpenAI API Key to n8n Workflow**
   - Open the imported workflow
   - Click "OpenAI Request" node
   - Add header: `Authorization: Bearer YOUR_KEY_HERE`
   - Save workflow

5. **Create `.env` in Frontend Folder**

   ```
   frontend/.env

   REACT_APP_N8N_WEBHOOK=http://localhost:5678/webhook/webhook-social-media
   ```

6. **Start React App**

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

7. **Add Component to Your App** (e.g., in `frontend/src/App.jsx`)

   ```jsx
   import SocialMediaAgent from "./components/SocialMediaAgent";

   export default function App() {
     return <SocialMediaAgent />;
   }
   ```

### 🟡 Recommended (For Testing)

- Test workflow with curl (see `SETUP_AND_TEST.md` for command)
- Verify CORS is enabled if n8n is on different domain
- Check browser console (F12) for errors

### 🟢 Optional (For Production)

- Use n8n cloud credentials for API keys instead of plain text
- Deploy n8n to a server with authentication
- Add input validation to React component
- Add toast notifications for success/error feedback
- Use SSL/HTTPS for webhook calls

---

## Files You're Working With

```
backend/n8n/
├── workflows/
│   └── social-media-agent.json           [READY]
└── README.md                              [READY]

frontend/
├── src/
│   ├── components/
│   │   └── SocialMediaAgent.jsx           [READY]
│   ├── services/
│   │   └── n8nApi.js                      [READY]
│   └── App.jsx                            [NEEDS UPDATE]
└── .env                                   [NEEDS CREATE]

project root/
└── SETUP_AND_TEST.md                      [READY]
```

---

## Quick Commands Summary

```bash
# 1. Start n8n
n8n start

# 2. Test webhook (from terminal, after importing workflow)
curl -X POST http://localhost:5678/webhook/webhook-social-media \
  -H "Content-Type: application/json" \
  -d "{\"topic\":\"AI trends\", \"tone\":\"professional\"}"

# 3. Start React frontend
cd frontend
npm install
npm run dev

# 4. Visit in browser
http://localhost:5173
```

---

## Next: Follow `SETUP_AND_TEST.md` for Detailed Steps! 🚀
