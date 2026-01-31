# Phase 3: Rule Engine Design

**Date:** 2026-01-31  
**Status:** ✅ Complete

## Core Concept

The Rule Engine is the **heart of Persona Engine's intelligence**. It observes user behavior, evaluates predefined logic, and produces **deterministic UI adaptations**.

## Rule Structure

```typescript
interface Rule {
  id: string
  name: string
  description: string
  conditions: RuleCondition[]
  conditionLogic: 'AND' | 'OR'
  actions: RuleAction[]
  priority: number
  enabled: boolean
  cooldownMs: number
}
```

## Condition Types

| Type | Operators | Example |
|------|-----------|---------|
| taskCompletionRate | < > <= >= == | `< 0.5` triggers motion reduction |
| inactivityMinutes | < > <= >= == | `> 5` triggers stimulation boost |
| focusStreak | < > <= >= == | `> 3` triggers layout simplification |
| persona | == != | `== "gamer"` enables quest mode |
| todayTasksCompleted | < > <= >= == | `> 5` triggers layout expansion |

## Action Types

| Type | Effect |
|------|--------|
| setMotionIntensity | Directly set motion level (0-100) |
| adjustMotionIntensity | Increment/decrement motion level |
| setLayoutDensity | Set layout: compact/balanced/spacious |
| setVisualStimulation | Control visual intensity |
| showInsight | Display rule-triggered message |
| enableQuestMode | Activate gamification features |

## Default Rules

| Rule | Trigger | Effect |
|------|---------|--------|
| Motion Reduce | Completion rate < 50% | Reduce motion by 20 |
| Inactivity Stimulate | Inactive > 5 min | Boost stimulation +30 |
| Focus Simplify | Focus streak > 3 | Set compact layout |
| Developer Density | Persona = developer | Set compact layout |
| Gamer Quest | Persona = gamer | Enable quest mode, max motion |
| High Activity Expand | Today tasks > 5 | Set balanced layout |

## Evaluation Loop

```mermaid
graph LR
    A[Get Metrics] --> B[Sort Rules by Priority]
    B --> C{Check Cooldown}
    C -->|Expired| D[Evaluate Conditions]
    C -->|Active| E[Skip Rule]
    D -->|Match| F[Execute Actions]
    D -->|No Match| G[Next Rule]
    F --> H[Record to History]
    H --> I[Generate Insights]
```

## Cooldown System

To prevent rule spam, each rule has a `cooldownMs` value. Once triggered, the rule won't fire again until the cooldown expires. This ensures:
- Insights don't flood the UI
- State changes are noticeable
- Performance remains optimal

## Testing Coverage

- ✅ Condition evaluation (all operators)
- ✅ Action execution
- ✅ Cooldown enforcement
- ✅ Rule CRUD operations
- ✅ Insight generation
- ✅ Persona-specific rules
