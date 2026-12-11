# COMMANDER OS 🚀
### Cinematic 3D Spaceship Cockpit Portfolio & Resume Experience

> *"Explore the universe of my work."*

**COMMANDER OS** is a fully interactive, production-grade 3D spacecraft bridge portfolio and resume web application built with **Next.js (App Router)**, **React 19**, **React Three Fiber**, **Three.js**, and **Tailwind CSS**.

Visitors are placed directly into the pilot's seat of an interstellar explorer vessel (*Nexus Horizon IX*), with access to interactive flight instrumentation, a 360° holographic skills radar, an interstellar mission project archive, a chronological flight log history, an onboard command-line terminal, and a dedicated **Recruiter Mode**.

---

## 🛰️ Key Features

- **Immersive 3D Cockpit Bridge**: Fully procedural 3D spacecraft canopy, structural struts, multi-monitor instrumentation desks, overhead switches, and animated holographic radar.
- **Dynamic Space Environment**: Procedural starfields with depth, rotating planets with atmospheric glow shells that update based on planetary waypoints (Earth, Mars, Jupiter, Saturn, etc.), space dust particles, and hyperspace warp tunnel effects.
- **First-Person Cinematic Camera**: GSAP / pointer-parallax interpolation with defined focal camera poses for central, left, right, overhead, and comms consoles, with warp vibration effects.
- **360° Holographic Skills Radar**: Rotating radar sweep detecting technical proficiencies categorized by Frontend, Backend, Database, AI/ML, and DevOps.
- **Interstellar Mission Archive**: Projects represented as spacecraft missions with architecture flows, problem-solution briefings, engineering challenges, source links, and dedicated static deep-dive routes (`/projects/[slug]`).
- **Subspace Communications Array**: Secure contact transmission terminal with Zod validation, honeypot protection, rate limiting, audio data bursts, and mailto fallbacks.
- **Onboard Command-Line Interface (CLI)**: Interactive terminal (toggle with `` ` `` or top HUD button) supporting tab autocomplete, history, and real ship commands (`help`, `skills`, `projects`, `warp [planet]`, `lighting`, `sound`, `resume`, `clear`).
- **Tactile Web Audio API Synthesizer**: Zero-dependency procedural sci-fi audio effects for button clicks, radar pings, warp drive acceleration, and boot hums. Muted by default with user opt-in.
- **Dedicated Recruiter Mode**: Instant toggle to an accessible, semantic, high-contrast 2D conventional portfolio sharing the exact same resume data source.
- **Adaptive Performance Settings**: Quality tiers (`HIGH`, `MEDIUM`, `LOW`) with dynamic DPR, particle throttling, and graceful WebGL context-loss recovery.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| **Framework** | Next.js 16 (App Router), React 19, TypeScript (Strict Mode) |
| **3D & Graphics** | Three.js, React Three Fiber (v9), @react-three/drei |
| **Styling** | Tailwind CSS v4, Custom Sci-Fi HUD Design System |
| **State Management**| Zustand (Cockpit, Navigation, Settings stores) |
| **Animation & Audio**| Web Audio API synthesizer, GSAP, Lucide Icons |
| **Forms & Validation**| React Hook Form, Zod schema validation |
| **Testing** | Vitest, @testing-library/react, @testing-library/dom |

---

## ⚡ Quick Start & Development

### 1. Install Dependencies
```bash
npm install --legacy-peer-deps
```

### 2. Run Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Run Automated Unit Tests
```bash
npm test
```

### 4. Build Production Bundle
```bash
npm run build
npm start
```

---

## 📝 Content Management: Editing Your Resume Data

All portfolio data is centralized in a single, strictly-typed configuration file:
👉 **`src/data/resume.ts`**

### 1. Update Profile & Bio
Edit `resumeData.profile`:
```ts
profile: {
  callsign: "COMMANDER",
  name: "Your Name",
  rank: "Lead Full Stack Architect",
  summary: "Your executive summary...",
  contact: {
    email: "your.email@domain.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    resumePdfUrl: "/resume.pdf"
  }
}
```

### 2. Add or Edit Skills on the Radar
Edit `resumeData.skills`. Each skill has a `radarAngle` (0°–360°) and `radarDistance` (0.2–0.95) for positioning on the radar circle:
```ts
{
  id: "graphql-api",
  name: "GraphQL & Subscriptions",
  category: "Backend",
  level: "Production Grade",
  description: "Federated schemas, real-time subscriptions, and query optimization.",
  radarAngle: 175,
  radarDistance: 0.82,
  relatedProjects: ["batchcorner"],
  tags: ["GraphQL", "Apollo", "Subscriptions"]
}
```

### 3. Add a New Project / Mission
Append a new mission entry to `resumeData.missions`:
```ts
{
  id: "m-05",
  slug: "my-mission",
  missionCode: "MISSION-005",
  name: "Project Title // Subtitle",
  tagline: "Short 1-line impact statement",
  status: "DEPLOYED",
  sector: "Distributed Computing",
  description: "Comprehensive operational overview...",
  problemSolved: "The core bottleneck overcome...",
  solution: "The architecture implemented...",
  architecture: "Technical data flow description...",
  keyFeatures: ["Feature 1", "Feature 2"],
  technicalChallenges: ["Challenge 1", "Challenge 2"],
  technologies: ["Next.js", "TypeScript", "PostgreSQL"],
  githubUrl: "https://github.com/yourusername/repo",
  demoUrl: "https://yourproject.com",
  featured: true,
  accentColor: "#35E0F2",
  destinationPlanet: "Titan Station"
}
```
*Next.js will automatically generate static routes at `/projects/my-mission`.*

---

## 🎨 Cabin Lighting & Simulation Modes

Visitors can switch lighting modes using the sun icon in the top HUD or by typing `lighting [mode]` into the CLI:
- **`standard`**: Cyan/blue instruments with cool ambient lighting.
- **`combat`**: Crimson alert monitors with enhanced glow.
- **`stealth`**: Ultra-low luminance with dim monochrome green sensors.
- **`low`**: Energy-saving minimal lighting.

---

## ✉️ Email Transmission API Configuration

The contact form dispatches requests to `POST /api/contact` with rate limiting and honeypot validation.
To deliver submissions to your actual email inbox:
1. Copy `.env.example` to `.env.local`
2. Set your [Resend API Key](https://resend.com):
```env
RESEND_API_KEY=re_your_api_key_here
CONTACT_EMAIL=your.email@domain.com
```
If no key is configured, submissions return an immediate successful acknowledgement, with an accessible `mailto:` client fallback.

---

## 🚀 Deployment

### Deploy on Vercel
1. Push your repository to GitHub / GitLab.
2. Import the project into [Vercel](https://vercel.com).
3. Set the build command to `npm run build`.
4. Deploy!

---

## 📄 License

MIT License. Engineered for creative developers and commanders of the web.
