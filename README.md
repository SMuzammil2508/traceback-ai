# Traceback.ai // Agentic Onboarding Platform

A full-stack project demonstrating AI-powered onboarding checklists and developer mentorship using Mastra, Gemini 2.5 Flash, and Supabase.

---

## 🏗️ Getting Started

### 1. Initial Setup
Clone the repository:
```bash
git clone https://github.com/SMuzammil2508/traceback-ai.git
cd traceback-ai
```

### 2. Backend Setup (`apps/backend`)
Configure environment variables:
1. `cd apps/backend`
2. `cp .env.example .env` (copy values from your Google Cloud and Supabase consoles)
3. Install dependencies: `npm install`
4. Start the server: `npx tsx src/chat-server.ts`

### 3. Frontend Setup (`apps/chat-ui`)
Configure environment variables:
1. `cd apps/chat-ui`
2. `cp .env.example .env.local` (copy values from your Supabase console)
3. Install dependencies: `npm install`
4. Start development server: `npm run dev`

---

## 📂 Project Structure
- `apps/backend`: Node.js server with Mastra agents and tools.
- `apps/chat-ui`: Next.js frontend with real-time Supabase integration.
- `resources/`: Contains the logic and data for onboarding personas and starter tickets.

## 🛠️ Required API Keys
- [Google Gemini API](https://aistudio.google.com/apikey)
- [Supabase](https://supabase.com/)
- [Voyage AI (Optional)](https://www.voyageai.com/)
- [Resend (Optional)](https://resend.com/)

---

Enjoy mentoring and onboarding your new engineers with AI! 🚀
