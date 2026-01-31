# Persona Engine

A pure front-end adaptive system that dynamically adapts to user personas using rule-based intelligence — no backend, no AI, no servers.

![Persona Engine](./public/icon.png)

## ✨ Features

- **🎭 4 Personas**: Developer, Gamer, Creative, Analyst — each with unique themes
- **🧠 Rule Engine**: 6 predefined rules that adapt UI based on behavior
- **🎮 Quest Mode**: Gamification for the Gamer persona (+10 XP per task)
- **🌍 i18n**: English & Arabic with full RTL support
- **🎨 Neon Aesthetics**: Vibrant, glass-morphism UI with persona-specific palettes
- **📊 Behavior Tracking**: Activity heatmaps, weekly charts, metrics
- **💾 Persistence**: All data stored locally in browser

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

The app will be available at **http://localhost:3000**

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| Vite | Build tool |
| React 18 | UI framework |
| TypeScript | Type safety |
| Zustand | State management |
| Framer Motion | Animations |
| Tailwind CSS | Styling |
| i18next | Internationalization |

## 📁 Project Structure

```
src/
├── components/          # React UI components
│   ├── Dashboard/       # Main dashboard
│   ├── Goals/           # Goal management
│   ├── Todos/           # Task management with drag & drop
│   ├── PersonaInsights/ # Rule-based insights
│   ├── BehaviorPatterns/# Activity visualization
│   └── Settings/        # Language, motion, data
├── store/               # Zustand state stores
├── engine/              # Rule engine hook
├── personas/            # Persona definitions & types
├── motion/              # Framer Motion variants
└── i18n/                # Translations (en/ar)

reports/                 # Phase documentation
diagrams/                # Architecture diagrams
tests/                   # Unit tests (Vitest)
```

## 🎭 Personas

| Persona | Theme | Motion | Special |
|---------|-------|--------|---------|
| **Developer** | Cyan | 50% | Compact layout |
| **Gamer** | Magenta | 90% | Quest mode |
| **Creative** | Orange | 70% | Spacious layout |
| **Analyst** | Blue | 40% | Data focus |

## 🧠 Rule Engine

The system adapts based on user behavior:

| Rule | Trigger | Effect |
|------|---------|--------|
| Motion Reduce | Completion < 50% | −20 motion |
| Inactivity Boost | Inactive > 5 min | +30 stimulation |
| Focus Simplify | Streak > 3 | Compact layout |
| Developer Mode | Persona = developer | Compact layout |
| Gamer Quest | Persona = gamer | Quest mode ON |
| High Activity | Today > 5 tasks | Balanced layout |

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific suite
npm test -- rule-engine
```

**Test Coverage**: 35 tests across Rule Engine, Behavior Store, and Persona Store.

## 📖 Documentation

| Document | Description |
|----------|-------------|
| [Phase 1](./reports/phase-1-vision.md) | Vision & technology decisions |
| [Phase 2](./reports/phase-2-architecture.md) | System architecture |
| [Phase 3](./reports/phase-3-rule-engine.md) | Rule engine design |
| [Phase 4](./reports/phase-4-ui-system.md) | UI/motion system |
| [Phase 5](./reports/phase-5-i18n.md) | Internationalization |
| [Phase 6](./reports/phase-6-testing.md) | Testing coverage |
| [Phase 7](./reports/phase-7-review.md) | Final review |

## 🖼️ Architecture Diagrams

- [System Architecture](./diagrams/system-architecture.md)
- [Rule Engine Flow](./diagrams/rule-engine-diagram.md)
- [State Flow](./diagrams/state-flow-diagram.md)
- [Persona Transition](./diagrams/persona-transition-flow.md)
- [Component Diagram](./diagrams/component-diagram.md)

## 🔒 Security

- Content Security Policy (CSP) configured
- No `dangerouslySetInnerHTML`
- All data stored locally (no external API calls)
- Input sanitization via React

---

**Built with ❤️ by Hussain Alhumaidi demonstrating elite Front-End architecture.**
