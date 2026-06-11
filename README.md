# EDUVERSE AI 🚀
**"Learn Science Through Interactive AI Exploration"**

A production-ready, dark-futuristic educational platform built for interactive science learning. EDUVERSE AI combines stunning 3D visualizations, live physics simulations, and a Gemini 2.5 Flash powered AI tutor to create an engaging learning experience.

![Eduverse Dashboard](https://via.placeholder.com/1200x600/0a0a1a/00d4ff?text=EDUVERSE+AI+Platform)

---

## 🌟 Key Features

1. **Three Interactive Learning Modules**
   - ❤️ **Heart Explorer**: 3D interactive heart with pulsing animations, blood flow, and clickable regions.
   - 🧠 **Brain Explorer**: 3D brain with neural particle networks and animated lobe selection.
   - ⚗️ **Physics Lab**: Live HTML Canvas simulations for Projectile Motion, Simple Pendulum, and Electric Circuits.

2. **AI-Powered Tutor (Gemini 2.5 Flash)**
   - **Context-Aware Q&A**: A floating chat widget that knows what page you are on.
   - **Multi-Level Explanations**: Generate explanations for "Simple (Like I'm 12)", "Advanced", or "Analogy".
   - **Simulation Analysis**: The AI dynamically explains the live parameters of your physics experiments.

3. **Gamification & Progress Tracking**
   - XP and Leveling system.
   - Interactive quizzes with instant feedback and AI hints.
   - Learning streak tracking.
   - Unlockable badges.
   - Chart.js weekly activity dashboard.

4. **Voice & Accessibility**
   - Web Speech Synthesis API reads AI explanations aloud.

---

## 🛠 Architecture & Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: TailwindCSS v4, Vanilla CSS (Glassmorphism, Neon glows)
- **3D & Graphics**: Three.js, React Three Fiber, Drei, HTML5 Canvas
- **Animation**: Framer Motion (Page transitions, UI micro-animations)
- **AI Integration**: Google Gemini 2.5 Flash API
- **Charts**: Chart.js / react-chartjs-2
- **State**: React Context API + LocalStorage persistence

---

## 🚀 Setup Instructions

### 1. Clone & Install
\`\`\`bash
git clone <your-repo-url>
cd "EDUVERSE AI"
npm install
\`\`\`

### 2. Configure Environment Variables
Create a \`.env\` file in the root directory and add your Gemini API Key:
\`\`\`env
VITE_GEMINI_API_KEY=your_actual_api_key_here
\`\`\`
*(Note: The app will run without the key using fallback content, but the AI Tutor features require a valid key).*

### 3. Run the Development Server
\`\`\`bash
npm run dev
\`\`\`
Open `http://localhost:5173` in your browser.

---

## 🚀 Deployment Steps (Vercel)

1. Push your code to GitHub.
2. Log in to Vercel and import the repository.
3. In the Vercel project settings, add the Environment Variable:
   - `VITE_GEMINI_API_KEY` = `your_key`
4. Framework Preset: **Vite**
5. Click **Deploy**.

---

*Built for the Interactive AI Learning Application Contest.*
