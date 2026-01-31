# Phase 4: UI System Design

**Date:** 2026-01-31  
**Status:** ✅ Complete

## Design Philosophy

> "The UI should feel alive — responsive, animated, and adaptive."

Every animation has **meaning**. Motion intensity is controlled by rules, ensuring visuals serve function, not just decoration.

## Component Hierarchy

```
App
├── Sidebar (navigation)
│   ├── Logo (persona indicator)
│   └── NavItems (active view toggle)
├── MainContent (view router)
│   ├── Dashboard
│   │   ├── PersonaCard
│   │   ├── StatCards
│   │   └── QuickActions
│   ├── Goals
│   │   ├── GoalCard
│   │   └── AddGoalModal
│   ├── Todos
│   │   ├── TodoItem (draggable)
│   │   └── AddTaskInput
│   ├── PersonaInsights
│   │   ├── InsightCard
│   │   └── RuleActivityLog
│   ├── BehaviorPatterns
│   │   ├── ActivityHeatmap
│   │   ├── WeeklyActivity
│   │   └── MetricCards
│   └── Settings
│       ├── LanguageSwitcher
│       ├── MotionSlider
│       └── DataManagement
└── PersonaSelector (modal)
    └── PersonaCards
```

## Neon Theme System

CSS custom properties enable instant theme switching:

```css
[data-persona="developer"] {
  --persona-primary: #00FFFF;  /* Cyan */
  --persona-accent: #39FF14;    /* Lime green */
}

[data-persona="gamer"] {
  --persona-primary: #FF00FF;  /* Magenta */
  --persona-accent: #FFE600;   /* Yellow */
}
```

## Motion Intensity Levels

| Level | Intensity | Behavior |
|-------|-----------|----------|
| Subtle | 0-30 | Minimal animations, accessibility-friendly |
| Balanced | 31-70 | Standard animations |
| Intense | 71-100 | Full cinematic effects, glow pulses |

## Glass Morphism

All panels use a consistent glass effect:

```css
.glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
```

## Persona Transitions

When switching personas:
1. Start transition (blur + desaturate current)
2. Swap theme (CSS variables update)
3. End transition (blur out + saturate new)

This creates a "world change" feeling — not just a color swap.

## Quest Mode (Gamer Persona)

When enabled:
- Tasks show "+10 XP" on completion
- Total XP displayed in stats
- Playful messaging tone
- Maximum motion intensity
