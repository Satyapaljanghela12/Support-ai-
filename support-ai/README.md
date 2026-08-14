# Support.ai

An embeddable AI-powered customer support chatbot platform. Configure your chatbot once from a dashboard, then drop a single script tag into any website to go live instantly.

---

## What it does

Support.ai lets you create a fully functional AI customer support chatbot scoped to your own business knowledge. You control exactly what the bot knows and how it responds. The chatbot can be embedded into any HTML page with one line of code — no npm, no build step, no framework required.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Motion (Framer Motion) |
| Authentication | Scalekit (OAuth 2.0 / hosted login) |
| Database | MongoDB via Mongoose |
| AI | Groq API — `llama-3.3-70b-versatile` |
| HTTP Client | Axios |
| Deployment | Vercel |

---

## Project Structure

```
support-ai/
├── src/
│   ├── app/
│   │   ├── page.tsx                  # Landing page (server component)
│   │   ├── dashboard/page.tsx        # Dashboard (protected)
│   │   ├── embed/page.tsx            # Embed instructions page
│   │   └── api/
│   │       ├── auth/
│   │       │   ├── login/route.ts    # Redirects to Scalekit auth
│   │       │   ├── callback/route.ts # Handles OAuth callback, sets cookie
│   │       │   └── logout/route.ts   # Clears access_token cookie
│   │       ├── chat/route.ts         # Main chatbot API (calls Groq)
│   │       └── settings/
│   │           ├── route.ts          # Save/update chatbot settings
│   │           └── get/route.ts      # Fetch existing settings
│   ├── components/
│   │   ├── HomeClient.tsx            # Landing page UI
│   │   ├── DashboardClient.tsx       # Dashboard UI
│   │   └── EmbedClient.tsx           # Embed page UI
│   ├── lib/
│   │   ├── db.ts                     # MongoDB connection with caching
│   │   ├── getSession.ts             # Validates token + fetches user
│   │   └── scalekit.ts               # Scalekit SDK initialisation
│   ├── model/
│   │   └── settings.model.ts         # Mongoose schema for chatbot settings
│   └── proxy.ts                      # Middleware — protects /dashboard
└── public/
    └── chatBot.js                    # Embeddable widget script
```

---

## How it works

### Authentication

Scalekit handles all auth. The flow is:

1. User clicks **Login** → redirected to `/api/auth/login`
2. Server builds an authorization URL via Scalekit SDK and redirects the browser to Scalekit's hosted login page
3. After login, Scalekit redirects to `/api/auth/callback?code=...`
4. The callback route exchanges the code for an access token using `scalekit.authenticateWithCode()`
5. The access token is stored as an `httpOnly` cookie (`access_token`)
6. Middleware (`proxy.ts`) validates the session on every `/dashboard` request — unauthenticated users are redirected to home

Logout simply deletes the cookie.

---

### Settings / Knowledge Base

Each authenticated user has a `Settings` document in MongoDB keyed by their `ownerId` (Scalekit user ID). The document stores:

- `businessName` — displayed to the AI as context
- `supportEmail` — included in AI context
- `knowledge` — free-text knowledge base (FAQs, policies, pricing, etc.)

Settings are created or updated via upsert on `/api/settings` and fetched on `/api/settings/get`.

---

### Chat API

The `/api/chat` endpoint is the core of the chatbot. It:

1. Receives `{ message, ownerId }` from the embedded widget
2. Looks up the owner's `Settings` document from MongoDB
3. Builds a structured prompt combining business info + knowledge base + the user's question
4. Calls the **Groq API** (`llama-3.3-70b-versatile`) with the prompt
5. Returns the AI's plain text response
6. Sets `Access-Control-Allow-Origin: *` headers so the widget works from any domain

The AI is instructed to answer **only** from the provided business knowledge — it will not invent policies, prices, or promises.

---

### Embedded Widget

`public/chatBot.js` is a self-contained vanilla JavaScript widget. It:

- Reads `data-owner-id` and `data-api-url` from its own `<script>` tag
- Injects a floating chat button and chat window into the host page's DOM
- Sends messages to your `/api/chat` endpoint via `fetch`
- Requires zero dependencies on the host page

Embed it on any website:

```html
<script
  src="https://your-app.vercel.app/chatBot.js"
  data-owner-id="your_owner_id"
  data-api-url="https://your-app.vercel.app/api/chat"
></script>
```

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
SCALEKIT_ENVIRONMENT_URL=https://your-env.scalekit.dev
SCALEKIT_CLIENT_ID=your_client_id
SCALEKIT_CLIENT_SECRET=your_client_secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
MONGODB_URL=mongodb+srv://user:password@cluster.mongodb.net/dbname
GROQ_API_KEY=gsk_your_groq_api_key
```

---

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier works)
- Scalekit account — [app.scalekit.com](https://app.scalekit.com)
- Groq API key — [console.groq.com](https://console.groq.com)

### Local Setup

```bash
# Clone the repo
git clone https://github.com/your-username/support-ai.git
cd support-ai

# Install dependencies
npm install

# Add environment variables
cp .env.example .env.local
# Fill in your values in .env.local

# Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scalekit Setup

1. Create an account at [app.scalekit.com](https://app.scalekit.com)
2. Select **Auth for SaaS → Add full-stack auth**
3. Configure your hosted login page
4. Copy `Environment URL`, `Client ID`, and `Client Secret` into `.env.local`
5. Add `http://localhost:3000/api/auth/callback` as a Redirect URI under **Authentication**

---

## Deployment (Vercel)

1. Push the repo to GitHub
2. Import the project on [vercel.com](https://vercel.com)
3. Set **Root Directory** to `support-ai`
4. Set **Framework Preset** to **Next.js**
5. Add all environment variables (update `NEXT_PUBLIC_APP_URL` to your Vercel URL)
6. Deploy
7. Add `https://your-app.vercel.app/api/auth/callback` as a Redirect URI in Scalekit

---

## Data Flow Diagram

```
Host Website
    │
    │  <script src=".../chatBot.js" data-owner-id="...">
    ▼
chatBot.js (vanilla JS widget)
    │
    │  POST /api/chat { message, ownerId }
    ▼
Next.js API Route (/api/chat)
    │
    ├──▶ MongoDB (fetch owner's settings/knowledge)
    │
    └──▶ Groq API (llama-3.3-70b-versatile)
              │
              ▼
         AI Response
              │
              ▼
     chatBot.js renders reply
```

---

## License

MIT
