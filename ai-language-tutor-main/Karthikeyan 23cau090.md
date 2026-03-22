# FINAL YEAR PROJECT REPORT

**PROJECT TITLE:** AI Language Tutor
**DOMAIN:** Artificial Intelligence / Web Development

---

## 1. INTRODUCTION

### 1.1 Introduction to the System
The "AI Language Tutor" is an interactive, web-based platform designed to assist users in improving their language skills, specifically focusing on English grammar and vocabulary. By leveraging advanced Artificial Intelligence (AI) and Large Language Models (LLMs), the system provides personalized, real-time feedback to users as they engage in written conversations. The system acts as a virtual tutor, identifying mistakes in user inputs, explaining the grammatical rules violated, providing corrected sentences, and awarding performance scores.

### 1.2 Background of the Project
Language learning has traditionally relied on human tutors, textbooks, and static online courses. While effective, these methods often lack real-time, context-aware interaction. With the advent of modern generative AI, there is an opportunity to create dynamic tutoring systems that can understand nuanced user inputs and provide immediate, tailored feedback, mimicking the experience of a one-on-one human tutoring session.

### 1.3 Why This Project is Needed
Many language learners struggle with grammar and vocabulary in practical usage despite knowing the theoretical rules. They require an environment where they can practice without fear of judgment and receive instant, constructive corrections. The AI Language Tutor fulfills this need by providing an accessible, 24/7 available platform that actively analyzes sentences and guides the user toward proficiency.

### 1.4 Current Scenario
Currently, learners utilize applications like Duolingo or Grammarly. While these tools are excellent, they often focus on translation, rigid exercises, or basic spell-checking. A conversational interface where the user can type free-form sentences and receive a holistic grammatical breakdown, along with scores and tips, offers a deeper, more immersive learning experience.

### 1.5 Importance of the System
This system democratizes access to high-quality language tutoring. It is extremely beneficial for non-native English speakers, students, and professionals aiming to refine their communication skills. The real-time scoring mechanism (Grammar and Vocabulary scores) introduces a gamified element that keeps the user motivated and tracks their progress over time.

---

## 2. OBJECTIVES OF THE PROJECT

### 2.1 Main Objective
To design and develop a responsive, AI-powered web application that acts as a conversational language tutor, capable of analyzing user input for grammatical accuracy, providing real-time corrections, and tracking the user's learning progress.

### 2.2 Sub-Objectives
1. To develop an intuitive and interactive Chat Interface for users to practice writing.
2. To integrate a Large Language Model (LLM) via an API to parse, analyze, and correct user sentences.
3. To implement a robust user authentication system for secure account management.
4. To design a backend database capable of storing user profiles and learning progress (scores and feedback).
5. To create a visual Dashboard that tracks and displays the user’s grammar and vocabulary improvement over time.
6. To ensure the application is responsive and accessible across various devices (desktops, tablets, and smartphones).

---

## 3. PROBLEM DEFINITION

### 3.1 Existing System
The existing ecosystem of language learning comprises human tutors, static multiple-choice-question (MCQ) based apps, and basic grammar checkers. Human tutors are expensive and bound by time constraints. MCQ-based apps do not test free-form conversational skills. Grammar checkers correct text but often fail to explain *why* a mistake was made in a pedagogically helpful manner.

### 3.2 Problems in Existing System
- **Lack of Explanations:** Tools correct errors but don't teach the underlying grammar rules.
- **High Cost:** Personal human tutoring is not economically viable for everyone.
- **Limited Availability:** Human tutors are only available for scheduled hours.
- **Contextual Inaccuracy:** Basic checkers struggle with complex or highly conversational sentence structures.

### 3.3 Why Automation is Needed
Automating the tutoring process using advanced AI solves the issues of cost and availability. It allows for an infinitely patient tutor that can process natural language, provide detailed contextual feedback, and generate dynamic scores to track user performance without human intervention.

---

## 4. FEASIBILITY STUDY

### 4.1 Technical Feasibility
The project is technically feasible. 
- **Technologies Used:** It utilizes modern web development frameworks (React.js, Vite, TypeScript) for the frontend, ensuring high performance. 
- **Backend/Database:** Supabase is employed as a Backend-as-a-Service (BaaS) providing PostgreSQL, authentication, and Edge Functions.
- **AI Integration:** The Groq API (specifically using the `llama-3.3-70b-versatile` model) is highly capable of Natural Language Processing tasks required for grammar tutoring. 
- **Hardware/Software Requirements:** The development requires standard computers with Node.js installed. The deployment relies on cloud infrastructure (Lovable/Vercel/Supabase), which handles scaling automatically.

### 4.2 Operational Feasibility
The system is highly operationally feasible. The user interface is built using standard, recognizable UI paradigms (chat interfaces, dashboards), ensuring a low learning curve. The system runs in a standard web browser, requiring no complex installation from the end-user.

### 4.3 Economic Feasibility
The project is economically feasible because it relies heavily on open-source libraries and generously tiered cloud services (like Supabase and Groq). The maintenance costs are restricted to API usage and cloud hosting, which scale directly with the user base.

---

## 5. SYSTEM ANALYSIS

### 5.1 Overview of the System
The AI Language Tutor consists of a frontend client where users can log in, chat with the AI, and view their progress. When a user sends a message, it is routed through a secure backend Edge Function to the Groq LLM API. The LLM processes the text based on a strict system prompt and returns structured feedback (errors, corrections, explanations, and scores) via a streaming response.

### 5.2 Existing System
As discussed, existing systems are either purely text correctors without educational feedback (like simple word processors) or rigid educational apps lacking free conversational practice.

### 5.3 Proposed System
The proposed system bridges this gap. It allows free-form text input. The AI acts specifically as a tutor, not just a chatbot. It is programmed to identify grammar/vocabulary errors, explain the "why", provide a corrected version, give quantitative scores (1-10), and offer a helpful tip. Furthermore, it saves these scores to a database to plot progress charts on a user dashboard.

### 5.4 Advantages of Proposed System
- **Real-time, comprehensive feedback** (Correction + Explanation + Tip).
- **Progress Tracking** through visual charts based on historical scores.
- **Cost-effective** alternative to human tutors.
- **Conversational Practice** mimicking real-world language usage.

---

## 6. SYSTEM DESIGN

### 6.1 Data Flow Diagram (DFD)

**0-Level DFD (Context Diagram):**
- **Entities:** User, AI API (Groq).
- **Process:** AI Language Tutor System.
- **Flow:** User inputs sentences/credentials -> System processes them -> System fetches AI analysis from API -> System returns feedback and dashboard metrics to User.

**1-Level DFD:**
- **Processes:** 1.0 Authentication, 2.0 Chat Interface, 3.0 Analysis Engine, 4.0 Dashboard/Progress Tracking.
- **Data Stores:** D1 Users (Auth), D2 Profiles, D3 User Progress.
- **Flow:** 
  - User -> 1.0 Auth -> D1/D2.
  - User -> 2.0 Chat Interface -> 3.0 Analysis Engine -> AI API.
  - 3.0 Analysis Engine -> Returns feedback -> D3 User Progress.
  - User -> 4.0 Dashboard -> Reads D2 and D3 -> Displays Charts.

**2-Level DFD (Focus on Analysis Engine):**
- **Processes:** 3.1 Prompt Formatting, 3.2 API Request/Streaming, 3.3 Response Parsing.
- **Flow:** Sentence -> 3.1 Format with System Prompt -> 3.2 Send to Groq -> 3.3 Stream characters, parse JSON -> Extract Score/Correction/Tip -> Route to UI and Database.

### 6.2 Entity Relationship Diagram (ER)

**Entities and Attributes:**
1. **Users (Auth):**
   - `id` (PK)
   - `email`
   - `password` (hashed)
2. **Profiles:**
   - `id` (PK, UUID)
   - `user_id` (FK to Users)
   - `display_name` (Text)
   - `proficiency_level` (Text, default 'Beginner')
   - `created_at` (Timestamp)
   - `updated_at` (Timestamp)
3. **User Progress:**
   - `id` (PK, UUID)
   - `user_id` (FK to Users)
   - `practice_date` (Date)
   - `grammar_score` (Integer 0-10)
   - `vocabulary_score` (Integer 0-10)
   - `feedback_summary` (Text)
   - `proficiency_level` (Text)
   - `created_at` (Timestamp)

**Relationships:**
- **Users to Profiles:** One-to-One (1:1). Each authenticated user has one profile.
- **Users to User Progress:** One-to-Many (1:N). One user can have multiple progress records mapped to different practice dates.

### 6.3 System Architecture
The project follows a modern **Three-Tier/Serverless Architecture**:
1. **Presentation Tier (Client):** React applications utilizing Vite, React Router, and Tailwind CSS.
2. **Logic Tier (Edge/Serverless):** Supabase Edge Functions handling secure API calls to Groq API. The client also executes logic via React Query.
3. **Data Tier (Database):** Supabase PostgreSQL database storing user profiles and metrics.

**Client-Server Explanation:** The React frontend acts as a Single Page Application (SPA). It communicates with Supabase for data (PostgreSQL via REST/PostgREST) and authentication. For the AI processing, the client calls a Supabase Edge Function to avoid exposing the Groq API key in the browser, enforcing security.

### 6.4 Database Design

**Table: `profiles`**
| Field Name | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique ID |
| user_id | UUID | Foreign Key | References auth.users(id) |
| display_name | TEXT | Nullable | User's preferred name |
| proficiency_level | TEXT | Default 'Beginner'| Current level |
| created_at | TIMESTAMPTZ | Default NOW() | Creation Time |
| updated_at | TIMESTAMPTZ | Default NOW() | Last Update Time |

**Table: `user_progress`**
| Field Name | Data Type | Constraint | Description |
|---|---|---|---|
| id | UUID | Primary Key | Unique ID |
| user_id | UUID | Foreign Key | References auth.users(id) |
| practice_date | DATE | Default CURRENT | Date of practice |
| grammar_score | INT | Check (0-10) | Assigned by AI |
| vocabulary_score | INT | Check (0-10) | Assigned by AI |
| feedback_summary | TEXT | Nullable | General feedback |
| created_at | TIMESTAMPTZ | Default NOW() | Timestamp |

---

## 7. TOOLS AND TECHNOLOGIES USED

### Frontend
- **React 18:** A JavaScript library for building component-based user interfaces. Chosen for its performance, huge ecosystem, and virtual DOM.
- **TypeScript:** A strongly typed superset of JavaScript that catches errors at compile-time, ensuring code reliability.
- **Vite:** A blazing fast frontend build tool that provides a faster and leaner development experience.
- **Tailwind CSS & shadcn/ui:** Utility-first CSS framework combined with accessible, pre-built components for rapid UI development with a consistent, modern aesthetic.
- **React Router DOM:** For client-side routing (SPAs).
- **React Query (TanStack):** For efficient data fetching, caching, and state management.

### Backend & Database
- **Supabase (PostgreSQL):** An open-source Firebase alternative providing a robust relational database, authentication, and Row Level Security (RLS).
- **Supabase Edge Functions:** Deno-based serverless functions used to securely proxy requests to external APIs.

### Infrastructure & External APIs
- **Groq API:** Cloud infrastructure provider for running LLMs at ultra-fast speeds.
- **LLM Model (`llama-3.3-70b-versatile`):** An advanced open-weights model capable of high-level logical reasoning and language analysis.

---

## 8. HARDWARE AND SOFTWARE REQUIREMENTS

**Hardware Requirements (Development):**
- Processor: Intel Core i5 / AMD Ryzen 5 or higher.
- RAM: Minimum 8 GB (16 GB recommended).
- Storage: 10 GB available space (SSD preferred).

**Software Requirements (Development):**
- Operating System: Windows 10/11, macOS, or Linux.
- Environment: Node.js (v18+).
- Package Manager: npm or Bun.
- IDE: Visual Studio Code.
- Browser: Google Chrome, Mozilla Firefox, or Safari.

**Hardware/Software Requirements (User):**
- Any smart device (PC, Tablet, Mobile) with internet connectivity.
- A modern web browser (supporting ES6 and WebSockets/Fetch streams).

---

## 9. TESTING

Testing is the process of evaluating a system or its components with the intent to find whether it satisfies the specified requirements.

- **Unit Testing:** Individual UI components (e.g., buttons, input fields, progress charts) are tested in isolation to ensure they render correctly based on props.
- **Integration Testing:** Ensuring the connection between the React frontend and the Supabase backend works correctly (e.g., a user can log in and their profile is fetched).
- **System Testing:** Testing the entire flow—user logs in, navigates to the chat interface, sends a sentence, receives a response from the AI, checks the dashboard, and signs out.
- **Black Box Testing:** Evaluating the AI's responses. Providing it with incorrect sentences and ensuring it correctly identifies the grammar mistakes without looking at the internal API code.
- **White Box Testing:** Examining the API response parsing logic (e.g., reading the streaming chunks from the Edge Function (`chat-stream.ts`) and ensuring the text buffer handles broken JSON properly).
- **Security Testing:** Verifying Supabase Row Level Security (RLS) policies to ensure that User A cannot fetch or modify User B's progress data.
- **Performance Testing:** Monitoring the latency of the LLM response and the rendering performance of React, particularly when streaming long responses character by character.

---

## 10. INPUT / OUTPUT SCREENS

1. **Landing Page (`/`):**
   - **Input:** 'Get Started' or 'Sign In' buttons.
   - **Output:** Information about the platform, marketing copy to encourage sign-ups.
2. **Authentication Page (`/auth`):**
   - **Input:** Email, Password, Login/Signup toggle.
   - **Output:** Success/Error toast notifications. Redirects to Dashboard upon successful login.
3. **Dashboard / Main Interface (`/dashboard`):**
   - **Input:** Navigation controls, settings.
   - **Output:** 
     - *ProgressChart Component:* A visual graph (`recharts`) displaying grammar and vocabulary scores over time.
     - *GrammarQuiz / Chat Component:* A chat window to converse with the AI.
4. **Chat Interface:**
   - **Input:** A text area for the user to type sentences. Submit button.
   - **Output:** A streaming response from the AI displaying the corrected sentence, explanations, tips, and numerical scores. 

---

## 11. ADVANTAGES

- **Instantaneous Feedback:** Users do not have to wait for a human to review their work.
- **Personalized Learning:** The AI adjusts its feedback based on the exact errors the user makes.
- **Gamification:** The introduction of scores (0-10) keeps learners engaged and provides quantifiable metrics.
- **High Security:** Passwords and data are secured via Supabase auth, and API keys are hidden behind Edge Functions.
- **Modern UI/UX:** The application is highly responsive and aesthetically pleasing, utilizing Tailwind CSS and Framer Motion for smooth animations.

---

## 12. LIMITATIONS

- **Internet Dependency:** The application relies heavily on cloud APIs and requires a constant internet connection.
- **AI Hallucinations:** While rare with strict prompting, the LLM may occasionally generate incorrect or inconsistent grammar rules.
- **Context Window Limits:** Extremely long inputs might surpass the token limits of the LLM, leading to truncated responses.
- **No Speech Processing:** The current scope is limited to written text interaction, lacking pronunciation or speaking practice.

---

## 13. SECURITY

- **Authentication:** Managed by Supabase Auth (utilizing robust JWT tokens).
- **Authorization:** Handled via PostgreSQL Row Level Security (RLS). Database policies are defined explicitly so that `auth.uid() = user_id`, meaning users can strictly only perform `SELECT`, `INSERT`, or `UPDATE` on their own rows.
- **Data Protection:** Passwords are cryptographically hashed by the backend. Client-server data transmission is encrypted via HTTPS.
- **Validation Techniques:** Client-side validation is implemented using `zod` and `react-hook-form` to ensure data integrity before it reaches the backend.

---

## 14. FUTURE SCOPE

- **Voice Integration:** Implementing Speech-to-Text (STT) and Text-to-Speech (TTS) APIs (like OpenAI Whisper) to allow users to practice spoken conversations.
- **Multi-language Support:** Expanding the generic prompt structure to teach languages other than English (e.g., Spanish, Mandarin).
- **Gamification Enhancements:** Introducing leaderboards, badges, and streaks to improve user retention.
- **Mobile Application:** Porting the React web application to React Native for native iOS and Android experiences.
- **Adaptive Difficulty:** Using the stored user progress data to dynamically adjust the AI's vocabulary complexity.

---

## 15. CONCLUSION

The AI Language Tutor successfully demonstrates the integration of modern web technologies with advanced large language models to construct a meaningful educational tool. By automating the tutoring process, it offers users a low-friction, highly informative environment to practice and perfect their language skills. The application meets all its primary objectives, featuring a robust authentication system, real-time AI streaming, and visual data tracking. The project serves as a strong foundation that can easily be scaled and expanded in the future.

---

## 16. BIBLIOGRAPHY

1. React Documentation: https://react.dev/
2. Vite User Guide: https://vitejs.dev/
3. Supabase Documentation: https://supabase.com/docs
4. Groq API Documentation: https://console.groq.com/docs
5. Tailwind CSS: https://tailwindcss.com/
6. Meta Llama Models: https://ai.meta.com/llama/

==================================================

### PROJECT METADATA & DEVELOPER NOTES

**Folder Structure:**
- `/src`
  - `/components`: Reusable UI components (shadcn/ui), Chat Interface, Progress Chart.
  - `/contexts`: React Contexts for global state (e.g., AuthContext).
  - `/hooks`: Custom React hooks.
  - `/pages`: Main route views (Landing, Auth, Dashboard, NotFound).
  - `/integrations/supabase`: Database types and Postgres client setup.
  - `/lib`: Helper functions and AI streaming logic.
- `/supabase`
  - `/migrations`: SQL files defining the database schema, tables, triggers, and RLS policies.
  - `/functions`: Serverless Edge Functions bridging the client and the Groq API securely.

**API Endpoints:**
- External AI API: `https://api.groq.com/openai/v1/chat/completions`
- Edge Function API: `/functions/v1/analyze-grammar` (Hosted on Supabase).
- Backend (REST): Automatically generated by PostgREST via Supabase for interacting with `profiles` and `user_progress` tables.

**Third-Party Libraries Used:**
- `@supabase/supabase-js`, `@tanstack/react-query`, `lucide-react`, `recharts`, `framer-motion`, `zod`, `react-hook-form`, `@hookform/resolvers`, `clsx`, `tailwind-merge`.

**System Version:**
Platform relies on Node environment; React v18.3, Vite 5.4, Supabase JS v2.95, TypeScript 5.8.
