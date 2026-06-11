# PROJECT REPORT: EDUVERSE AI

## Problem Statement
Traditional science education often relies on static textbook images and rigid memorization. Students struggle to visualize complex anatomical structures and abstract physics concepts. Furthermore, personalized tutoring is expensive and inaccessible for many.

## Objectives
To create a contest-winning, interactive AI learning application that:
1. Provides stunning 3D and 2.5D visualizations of complex science topics.
2. Integrates a Large Language Model (Gemini) to provide tailored, multi-level explanations.
3. Implements gamification (XP, streaks, badges) to encourage consistent learning.
4. Ensures mobile responsiveness and modern web accessibility standards (including Voice synthesis).

## Architecture & Technologies
- **Frontend Framework**: React 19 + Vite for ultra-fast HMR and optimized production builds.
- **Styling**: Tailwind CSS v4 with custom CSS variables for a "Dark Futuristic" glassmorphism aesthetic.
- **3D Engine**: Three.js, React Three Fiber, and Drei for procedural rendering of the Heart and Brain without heavy external `.glb` assets.
- **2D Simulations**: HTML5 Canvas API driven by React `requestAnimationFrame` hooks for accurate, high-performance physics simulations.
- **State Management**: React Context API synchronized with `localStorage` to persist student progress, XP, and badges locally.
- **AI Integration**: `@google/generative-ai` SDK communicating directly with the `gemini-2.5-flash` model. Prompt engineering is utilized to context-bind the AI to the specific active module.

## Screenshots

*(Note: Replace these placeholders with actual screenshots prior to submission)*

- `[Placeholder: Landing Page Hero with Particle Background]`
- `[Placeholder: Heart Explorer 3D Model with Highlighted Ventricle]`
- `[Placeholder: Brain Explorer AI Explanation Card]`
- `[Placeholder: Physics Lab Electric Circuit Builder]`
- `[Placeholder: User Dashboard showing Chart.js Progress]`

## AI Usage Explanation
Gemini 2.5 Flash is integrated deeply into the platform via the `geminiService.js` module. It powers three distinct features:
1. **Multi-Level Topic Explanations**: Students can click on a 3D brain lobe or heart chamber and ask the AI to explain it. The prompt architecture forces Gemini to format responses as "Simple (Like I'm 12)", "Advanced scientific", or "Real-world Analogies".
2. **Contextual Physics Analysis**: In the Physics Lab, when a student alters a slider (e.g., changing gravity to Jupiter's 24.8 m/s²), they can click "Analyze". The parameters are injected into a prompt, and Gemini explains the mathematical outcome.
3. **Floating AI Tutor (EduBot)**: A globally available chat widget that knows which page the user is currently studying, allowing open-ended Q&A.
4. **Quiz Hints**: Dynamic generation of hints for quiz questions without revealing the exact answer.

## Future Enhancements
- **Multiplayer/Classroom Mode**: Allow teachers to host live sessions where students' 3D views are synchronized.
- **Backend Database**: Migrate from LocalStorage to Firebase/Supabase for cross-device progress syncing.
- **AR/VR WebXR Support**: Allow students to view the 3D heart and brain in augmented reality using their mobile devices.
