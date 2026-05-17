# Setup & Test Guide — Social Media Content Agent

## 📋 Overview

This project integrates an **n8n workflow** (5 nodes) with a **React frontend** to generate social media posts (LinkedIn & Instagram) using OpenAI.

**Workflow Flow:**

```
Webhook → Set Prompt → OpenAI HTTP Request → Parse Response → Respond to Webhook
```

---

## 🚀 Step 1: Set Up n8n

### 1.1 Install & Run n8n

```bash
npm install -g n8n
n8n start
```

n8n will start at `http://localhost:5678`

### 1.2 Get OpenAI API Key

- Go to [OpenAI API Keys](https://platform.openai.com/api/keys)
- Create a new key and copy it (you'll need it in the next step)

### 1.3 Import the Workflow

1. Open n8n at http://localhost:5678
2. Go to **Workflows** → **Import from File**
3. Select: `backend/n8n/workflows/social-media-agent.json`
4. Click **Import**

### 1.4 Set Up OpenAI Credentials

After importing, the workflow will need your OpenAI API key:

**Option A: Using n8n Credentials (Recommended)**

1. Open the imported workflow
2. Click the **OpenAI Request** node (the HTTP Request node in the middle)
3. Scroll to **Headers** → Add a new header:
   - **Key:** `Authorization`
   - **Value:** `Bearer YOUR_OPENAI_API_KEY` (replace with your actual key)
4. Save the workflow

**Option B: Using Environment Variable**

1. Stop n8n (Ctrl+C)
2. Set environment variable:
   ```bash
   set OPENAI_API_KEY=your_actual_key_here  # Windows
   # or
   export OPENAI_API_KEY=your_actual_key_here  # macOS/Linux
   ```
3. Restart n8n

### 1.5 Test the Workflow in n8n

1. Open the workflow in n8n
2. Click the **Webhook** node
3. Copy the **Webhook URL** (shows as something like: `http://localhost:5678/webhook/webhook-social-media`)
4. Open a terminal and test with curl:

```bash
curl -X POST http://localhost:5678/webhook/webhook-social-media \
  -H "Content-Type: application/json" \
  -d "{\"topic\":\"Artificial Intelligence trends\", \"tone\":\"professional\", \"platforms\":\"linkedin,instagram\"}"
```

You should see a JSON response with `linkedin` and `instagram` posts.

---

## 🎨 Step 2: Set Up React Frontend

### 2.1 Create `.env` File

In the `frontend/` directory, create `.env`:

```
REACT_APP_N8N_WEBHOOK=http://localhost:5678/webhook/webhook-social-media
```

If n8n is on a different host/port, update accordingly.

### 2.2 Install Dependencies

```bash
cd frontend
npm install
```

### 2.3 Integrate Component into App

Open [frontend/src/App.jsx](frontend/src/App.jsx) and import the component:

```jsx
import SocialMediaAgent from "./components/SocialMediaAgent";

export default function App() {
  return (
    <div>
      <h1>My App</h1>
      <SocialMediaAgent />
    </div>
  );
}
```

### 2.4 Run Frontend

```bash
npm run dev
```

The app will start at `http://localhost:5173` (or another port if 5173 is in use).

---

## ✅ Testing

### Test 1: Direct Webhook Call (curl)

```bash
curl -X POST http://localhost:5678/webhook/webhook-social-media \
  -H "Content-Type: application/json" \
  -d "{\"topic\":\"Cloud Computing\", \"tone\":\"professional\"}"
```

**Expected response:**

```json
{
  "linkedin": {
    "post": "...",
    "hashtags": [...]
  },
  "instagram": {
    "caption": "...",
    "hashtags": [...],
    "alt_text": "..."
  }
}
```

### Test 2: React UI

1. Open `http://localhost:5173` in your browser
2. Enter a topic (e.g., "Machine Learning") in the form
3. Select a tone (Professional, Casual, Funny)
4. Click **Generate Posts**
5. You should see the JSON response below the form with LinkedIn and Instagram posts

### Test 3: Check Frontend Console

If you get an error, open your browser's **Developer Console** (F12) and check:

- Network tab → see if the POST request was sent to the webhook
- Console tab → see error messages

Common issues:

- **CORS error:** n8n blocks the request. Add CORS headers in n8n or use a proxy.
- **404 error:** Webhook URL is wrong. Update `.env` with correct n8n webhook URL.
- **500 error:** OpenAI API key is missing or invalid. Re-check credentials in n8n.

---

## 🔧 Configuration

### Customize the Workflow

Edit `backend/n8n/workflows/social-media-agent.json`:

- **OpenAI Model:** Change `"model": "gpt-4o-mini"` to another model (e.g., `gpt-4`, `gpt-3.5-turbo`)
- **Temperature:** Adjust `"temperature": 0.8` (lower = more deterministic, higher = more creative)
- **Prompt:** Modify the system message in the OpenAI Request node to change tone/style

### Customize the React Component

Edit [frontend/src/components/SocialMediaAgent.jsx](frontend/src/components/SocialMediaAgent.jsx):

- Add more tone options in the `<select>`
- Customize styling with inline CSS or CSS modules
- Add input validation
- Add success/error toast notifications

---

## 🛡️ Security Notes

- **Never** commit your OpenAI API key to version control
- Use `.env` files (ignored in `.gitignore`) for sensitive keys
- If deploying to production:
  - Use n8n cloud credentials or a secrets manager
  - Deploy n8n backend securely with authentication
  - Use HTTPS for all webhook calls
  - Add CORS restrictions to specific allowed origins

---

## 📝 File Structure

```
backend/n8n/
├── workflows/
│   └── social-media-agent.json     ← n8n workflow export
└── README.md

frontend/src/
├── components/
│   └── SocialMediaAgent.jsx         ← React UI component
├── services/
│   └── n8nApi.js                    ← Webhook caller
└── (other React files)
```

---

## 🎯 Next Steps

1. ✅ Import workflow into n8n
2. ✅ Set OpenAI API key in n8n
3. ✅ Test workflow with curl
4. ✅ Create `.env` in frontend folder
5. ✅ Run React frontend
6. ✅ Mount `<SocialMediaAgent />` in your app
7. ✅ Test the full flow in the browser

---

## ❓ Troubleshooting

| Problem                                  | Solution                                                            |
| ---------------------------------------- | ------------------------------------------------------------------- |
| `CORS error`                             | Enable CORS in n8n (Settings) or use a proxy                        |
| `Webhook returns 404`                    | Check webhook URL path matches n8n setting (`webhook-social-media`) |
| `OpenAI returns 401`                     | Verify API key is correct and has not expired                       |
| `Frontend shows spinning loader forever` | Check browser console for network errors; verify n8n is running     |
| `Response is empty or malformed`         | Ensure OpenAI prompt returns valid JSON; test with curl first       |

---

**Ready? Start n8n, import the workflow, run the React app, and generate some social media posts!** 🚀
