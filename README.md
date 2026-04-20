# 🤖 Expert.ai System | AI-Powered Knowledge Engine

**Expert.ai** is a professional-grade AI application built to demonstrate high-performance 
Retrieval-Augmented Generation (RAG) logic. It allows users to query a local knowledge 
base with grounded, accurate responses powered by the Google Gemini 3 Flash model.

🔗 **[Live Demo on Vercel](https://expert-ai-system.vercel.app/)**

---

## 🚀 Features
- **Grounded AI Responses:** The engine is programmed to answer strictly based on the provided context, preventing hallucinations.
- **Decoupled Architecture:** Clean separation between the React/Vite UI and the core TypeScript logic layer (`engine.ts`).
- **Secure Integration:** Utilizes environment-based configuration for safe API key management.
- **Responsive Dark UI:** A modern, mobile-friendly interface designed for a premium user experience.

## 🛠️ Tech Stack
- **Frontend:** [React.js](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **AI Model:** [Google Gemini 3 Flash](https://ai.google.dev/)
- **Deployment:** [Vercel](https://vercel.com/)

---

## 📂 Project Structure
```text
├── src/
│   ├── lib/
│   │   └── engine.ts     <-- Core AI Logic
│   ├── App.tsx           <-- Main UI Component
│   └── main.tsx          <-- Application Entry
├── .env                  <-- Environment Variables (Ignored by Git)
└── README.md             <-- You are here!