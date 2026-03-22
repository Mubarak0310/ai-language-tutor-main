# 🌐 LinguaAI - AI Powered Language Tutor

![LinguaAI Banner](lingua_ai_banner_1773460260416.png)

LinguaAI is a state-of-the-art language learning platform that leverages Artificial Intelligence to provide personalized tutoring, interactive conversations, and real-time feedback. Built with a modern tech stack for maximum performance and a premium user experience.

---

## 🚀 Getting Started

Follow these steps to get the project up and running on your local machine.

### 📋 Prerequisites

Ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v18.x or higher)
- [npm](https://www.npmjs.com/) or [Bun](https://bun.sh/) (recommended for speed)

### 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd ai-language-tutor-main
   ```

2. **Install dependencies:**
   Using npm:
   ```bash
   npm install
   ```
   *Or using Bun:*
   ```bash
   bun install
   ```

3. **Environment Setup:**
   Create a `.env` file in the root directory and add your API keys:
   ```bash
   cp .env.example .env
   ```
   Open the `.env` file and ensure the following variables are set:
   - `VITE_GROQ_API_KEY`: Your Groq Cloud API key.
   - `VITE_SUPABASE_URL`: Your Supabase Project URL.
   - `VITE_SUPABASE_PUBLISHABLE_KEY`: Your Supabase Anon/Public Key.

### 💻 Running Locally

Start the development server:
```bash
npm run dev
```
*Or using Bun:*
```bash
bun dev
```

The application will be available at `http://localhost:5173`.

---

## 🧪 Testing

Run the test suite using Vitest:
```bash
npm run test
```

---

## 📦 Building for Production

To create an optimized production build:
```bash
npm run build
```
The output will be in the `dist` folder.

---

## 🏗️ Tech Stack

- **Frontend Framework**: [React 18](https://reactjs.org/) with [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) & [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Backend/Auth**: [Supabase](https://supabase.com/)
- **AI Engine**: [Groq Cloud](https://groq.com/) (Llama models)
- **State Management**: [TanStack Query](https://tanstack.com/query/latest)

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.


cd ai-language-tutor-main
npm install
npm run dev
