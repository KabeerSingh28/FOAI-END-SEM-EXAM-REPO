# 🚀 ORBITAL PULSE

**Real-Time ISS Tracking + Global News + AI Intelligence Dashboard**

Orbital Pulse is a premium, enterprise-grade React application that serves as a modern intelligence platform. It combines real-time International Space Station (ISS) tracking, live global news feeds, and an integrated AI assistant powered by Hugging Face into a seamless, futuristic dashboard.

## 🌟 Features

- **Live ISS Tracking**: Real-time position, speed calculation (via Haversine formula), and interactive map trajectory.
- **Astronaut Data**: View the current crew aboard the ISS.
- **News Intelligence**: Live global news feed with category filtering, searching, and sorting.
- **AI Assistant**: A floating chat interface using Mistral-7B to answer questions based *strictly* on the live dashboard data context.
- **Premium UI**: Glassmorphism, smooth animations, dark/light theme, and responsive grid layouts.
- **Interactive Visualizations**: Real-time speed trend area chart and news distribution pie chart.
- **Robust State Management**: Built with Zustand with localStorage persistence.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, TypeScript
- **Styling**: Tailwind CSS, Framer Motion, clsx, tailwind-merge
- **State Management**: Zustand
- **HTTP/API**: Axios, SWR (Custom hooks for polling & caching)
- **Maps**: Leaflet.js, React Leaflet
- **Charts**: Recharts
- **AI Integration**: Hugging Face Inference API (`mistralai/Mistral-7B-Instruct-v0.2`)
- **Deployment**: Vercel

## ⚙️ Setup Instructions

1. **Clone the repository** (if applicable):
   ```bash
   git clone https://github.com/yourusername/orbital-pulse.git
   cd orbital-pulse
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add the following keys:
   ```env
   VITE_NEWS_API_KEY=your_newsapi_key
   VITE_AI_TOKEN=your_huggingface_token
   ```

4. **Start Development Server**:
   ```bash
   npm run dev
   ```

5. **Build for Production**:
   ```bash
   npm run build
   ```

## 📐 Architecture Explanation

- `src/store/`: Contains the global Zustand store that manages ISS telemetry, news cache, chat history, and theme settings.
- `src/hooks/`: Custom React hooks (`useISSData`, `useNewsData`) to handle data polling, caching, and lifecycle management.
- `src/services/`: API integration layers handling data fetching and the Hugging Face inference logic.
- `src/components/`: Modular, reusable UI components split by domain (ISS, News, Chatbot, Layout).
- `src/utils/`: Utility functions like the Haversine distance calculator.

## 🚀 Deployment

This project is optimized for Vercel deployment. A `vercel.json` file is included for SPA routing.

1. Connect your repository to Vercel.
2. Add the Environment Variables (`VITE_NEWS_API_KEY`, `VITE_AI_TOKEN`) in the Vercel dashboard.
3. Deploy!

---

*Built for the mission to provide unparalleled orbital and terrestrial intelligence.*
