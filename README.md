# 🦋 Wings of Change — Pollinator Conservation Awareness Platform

> **An interactive web experience that raises awareness about the global pollinator crisis and drives real-world action to protect butterflies, bees, and other vital pollinators.**

---

## 🌍 The World Problem We Solve

### The Global Pollinator Crisis

Pollinators — including butterflies, bees, moths, and hummingbirds — are responsible for the reproduction of over **90% of wild flowering plants** and **75% of global food crops**. Yet these vital creatures are vanishing at an unprecedented rate:

- **40% of pollinator insect species** are threatened with extinction
- **Monarch butterfly populations** have declined by **80%** since the 1990s
- **Pollination services** are valued at **$235–$577 billion annually** worldwide
- Without pollinators, the global food supply would collapse, threatening billions of people

### Root Causes
| Threat | Impact |
|--------|--------|
| 🏗️ Habitat Loss | 97% of wildflower meadows destroyed since the 1930s |
| ☠️ Pesticide Use | Neonicotinoids cause colony collapse and reduce bee populations by up to 50% |
| 🌡️ Climate Change | Disrupts the synchrony between flower blooming and pollinator emergence |
| 🦟 Invasive Species | Displaces native pollinators and spreads diseases |

---

## 💡 How This Project Solves the Problem

**Wings of Change** addresses the pollinator crisis through three pillars:

### 1. 🎨 Emotional Connection
The interactive canvas-rendered butterfly garden creates an **emotional bond** between the user and pollinator species. By watching realistic butterflies flutter, land on flowers, and sway in the breeze, users develop an innate connection that makes conservation feel **personal rather than abstract**.

### 2. 📚 Accessible Education
Complex ecological data is transformed into beautiful, interactive experiences:
- **Real-time butterfly simulation** with 5 real species and accurate wing physics
- **Conservation status cards** with expandable population and habitat data
- **Impact statistics** presented as visual, digestible metrics
- **Threat analysis** explaining each driver of pollinator decline

### 3. 🚀 Actionable Solutions
We go beyond awareness to **drive behavioral change**:
- **6 evidence-based actions** rated by difficulty (Easy / Medium / Advanced)
- **Interactive Pledge System** where users commit to specific conservation actions
- **UN SDG alignment** connecting personal actions to global goals

---

## 🎯 UN Sustainable Development Goals

This project directly supports:

| SDG | Goal | Connection |
|-----|------|------------|
| **SDG 2** | Zero Hunger | Pollinators support 75% of food crops worldwide |
| **SDG 4** | Quality Education | Interactive environmental education platform |
| **SDG 13** | Climate Action | Healthy pollinator ecosystems mitigate climate change |
| **SDG 15** | Life on Land | Core focus on terrestrial biodiversity conservation |

---

## ✨ Features

### Interactive Butterfly Garden (Canvas Simulation)
- **5 Butterfly Species** with unique wing patterns, colors, and behaviors:
  - 🟠 **Monarch** — Orange & black with white spots (Endangered)
  - 🔵 **Blue Morpho** — Iridescent blue with shimmer effect (Near Threatened)
  - 🟡 **Swallowtail** — Yellow & black tiger stripes (Varies by subspecies)
  - 🟠 **Painted Lady** — Warm orange with spots (Least Concern)
  - 🔴 **Red Admiral** — Dark with red band (Least Concern)

- **Realistic Wing Physics**:
  - Sinusoidal wing flapping with per-species speed
  - Wings slow down during landing approach
  - Gentle resting wing movement on flowers
  - Wobble effects for natural flight paths

- **Butterfly Behaviors**:
  - Flying with smooth steering and wandering
  - Landing approach to flowers with decelerating wing beats
  - Resting on flowers, swaying with stem movement
  - Taking off and resuming flight

- **5 Flower Types**: Daisies, Tulips, Roses, Sunflowers, Lavender
  - Unique petal rendering per species
  - Stems with leaves that sway in the breeze

- **Gentle Breeze System**:
  - Variable wind strength (Calm → Light Breeze → Gusty)
  - Wind particles streaming across the scene
  - Flora and fauna react to wind changes
  - Breeze strength indicator

- **Rich Environment**: Animated sun with rays, drifting clouds, rolling hills, swaying grass

### Educational Sections
- 📊 **Impact Statistics** — 4 key metrics with animated reveal
- ⚠️ **Threat Analysis** — 4 major threats with detailed explanations
- 🦋 **Species Guide** — Expandable cards with conservation status, population data, habitat, and ecological role
- ✅ **Action Cards** — 6 evidence-based conservation actions with difficulty ratings
- ✍️ **Pollinator Pledge** — Interactive commitment system
- 🌐 **UN SDG Alignment** — Global goals connection

### Design & UX
- Smooth scroll-triggered animations (IntersectionObserver)
- Parallax hero section
- Dark theme for immersive experience
- Fully responsive (mobile, tablet, desktop)
- Pause/play toggle for the animation scene

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | Component architecture and state management |
| **TypeScript** | Type safety and developer experience |
| **Vite** | Fast build tooling and HMR |
| **Tailwind CSS 4** | Utility-first styling with responsive design |
| **HTML5 Canvas** | High-performance butterfly simulation rendering |

---

## 📁 Project Structure

```
├── index.html                 # Entry HTML with meta tags
├── README.md                  # This file
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite + Tailwind + SingleFile config
├── tsconfig.json              # TypeScript configuration
└── src/
    ├── main.tsx               # React DOM entry point
    ├── index.css              # Global styles and animations
    ├── App.tsx                # Main app with all sections
    ├── ButterflyScene.tsx     # Canvas-based butterfly simulation
    ├── types.ts               # TypeScript interfaces
    └── utils/
        └── cn.ts              # Tailwind class name utility
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📈 Impact Metrics

This platform aims to:
- **Educate** users about pollinator importance and threats
- **Inspire** emotional connection through interactive visualization
- **Drive action** via the pledge system and actionable conservation steps
- **Connect** personal behavior to global sustainability goals (UN SDGs)

---

## 🔬 Data Sources & References

- IPBES Global Assessment Report on Pollinators (2016)
- FAO: The importance of bees and other pollinators for food and agriculture
- Xerces Society for Invertebrate Conservation
- IUCN Red List of Threatened Species
- UN Sustainable Development Goals framework

---

## 📄 License

This project is created for educational and awareness purposes. Feel free to use, share, and adapt it to spread pollinator conservation awareness.

---

<div align="center">

**🦋 Every wing beat matters. Every action counts. 🌍**

*Wings of Change — Pollinator Conservation Awareness Platform*

</div>
