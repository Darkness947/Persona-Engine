# System Architecture

## High-Level Overview

```mermaid
graph TB
    subgraph "Browser Environment"
        subgraph "React Application"
            UI[UI Layer]
            Components[Components]
        end
        
        subgraph "State Management"
            PS[personaStore]
            BS[behaviorStore]
            US[uiStore]
            RS[ruleStore]
            GS[goalStore]
            TS[todoStore]
        end
        
        subgraph "Engine Layer"
            RE[Rule Engine]
            MT[Motion System]
        end
        
        subgraph "Supporting"
            I18N[i18next]
            FM[Framer Motion]
        end
        
        DB[(localStorage)]
    end
    
    User([User]) --> UI
    UI --> Components
    Components --> State Management
    RE --> State Management
    State Management --> DB
    MT --> Components
    I18N --> Components
    FM --> MT
```

## Data Flow

```mermaid
sequenceDiagram
    participant U as User
    participant UI as React UI
    participant BS as behaviorStore
    participant RE as Rule Engine
    participant US as uiStore
    
    U->>UI: Interaction (click, task complete)
    UI->>BS: recordEvent()
    BS->>BS: Update metrics
    Note over RE: Every 30s
    RE->>BS: Get metrics
    RE->>RE: Evaluate rules
    RE->>US: Execute actions
    US->>UI: Re-render with new state
    UI->>U: Visual feedback
```

## Component Architecture

```mermaid
graph TD
    App --> Sidebar
    App --> MainContent
    App --> PersonaSelector
    
    MainContent --> Dashboard
    MainContent --> Goals
    MainContent --> Todos
    MainContent --> PersonaInsights
    MainContent --> BehaviorPatterns
    MainContent --> Settings
    
    Dashboard --> PersonaCard
    Dashboard --> StatCards
    Dashboard --> QuickActions
    
    Goals --> GoalCard
    Goals --> AddGoalModal
    
    Todos --> TodoItem
    Todos --> AddTaskInput
    
    PersonaInsights --> InsightCard
    PersonaInsights --> RuleActivityLog
    
    BehaviorPatterns --> ActivityHeatmap
    BehaviorPatterns --> WeeklyActivity
    BehaviorPatterns --> MetricCards
    
    Settings --> LanguageSwitcher
    Settings --> MotionSlider
    Settings --> DataManagement
```

## Store Relationships

```mermaid
graph LR
    subgraph Stores
        PS[personaStore]
        BS[behaviorStore]
        US[uiStore]
        RS[ruleStore]
        GS[goalStore]
        TS[todoStore]
    end
    
    PS -->|theme| US
    BS -->|metrics| RS
    RS -->|actions| US
    TS -->|events| BS
    GS -->|events| BS
    RS -->|insights| UI((UI))
```
