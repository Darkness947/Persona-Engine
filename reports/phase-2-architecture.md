# Phase 2: Architecture Design

**Date:** 2026-01-31  
**Status:** ✅ Complete

## System Architecture

```mermaid
graph TB
    subgraph Browser
        UI[React UI Layer]
        subgraph State[Zustand Stores]
            PS[personaStore]
            BS[behaviorStore]
            US[uiStore]
            RS[ruleStore]
            GS[goalStore]
            TS[todoStore]
        end
        RE[Rule Engine]
        MT[Motion System]
        I18N[i18next]
        DB[(localStorage)]
    end
    
    UI --> State
    RE --> State
    State --> DB
    MT --> UI
    I18N --> UI
```

## Store Design

### personaStore
- **Purpose**: Active persona and transition state
- **Persistence**: Yes (active persona ID)
- **Key state**: `activePersona`, `isTransitioning`

### behaviorStore
- **Purpose**: User activity tracking and metrics
- **Persistence**: Yes (last 100 events, metrics)
- **Key metrics**: `taskCompletionRate`, `focusStreak`, `inactivityMinutes`

### ruleStore
- **Purpose**: Rule definitions and execution history
- **Persistence**: Yes (custom rules, quest mode status)
- **Default rules**: 6 predefined rules matching spec

### uiStore
- **Purpose**: UI presentation state
- **Persistence**: Yes (motion intensity, layout density)
- **Key state**: `motionIntensity`, `layoutDensity`, `activeView`

## Data Flow

```
User Action → recordEvent() → behaviorStore updates metrics
                     ↓
              Rule Engine evaluates rules
                     ↓
              Triggered actions modify uiStore
                     ↓
              UI re-renders with new state
```

## Decisions

| Aspect | Decision | Reason |
|--------|----------|--------|
| State split | 6 separate stores | Single responsibility, easy testing |
| Persistence | Zustand persist middleware | Built-in, no extra dependencies |
| Types | Strict TypeScript | Runtime safety, IDE support |
