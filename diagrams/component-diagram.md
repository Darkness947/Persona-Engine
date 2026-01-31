# Component Diagram

## Component Hierarchy

```mermaid
graph TD
    subgraph "Application Root"
        App[App.tsx]
    end
    
    subgraph "Layout Components"
        Sidebar[Sidebar]
        MainContent[MainContent]
    end
    
    subgraph "View Components"
        Dashboard[Dashboard]
        Goals[Goals]
        Todos[Todos]
        Insights[PersonaInsights]
        Patterns[BehaviorPatterns]
        Settings[Settings]
    end
    
    subgraph "Feature Components"
        PersonaCard[PersonaCard]
        PersonaSelector[PersonaSelector]
        GoalCard[GoalCard]
        TodoItem[TodoItem]
        InsightCard[InsightCard]
        Heatmap[ActivityHeatmap]
        WeeklyChart[WeeklyActivity]
    end
    
    subgraph "UI Primitives"
        Button[Button]
        Modal[Modal]
        Input[Input]
        Slider[Slider]
    end
    
    App --> Sidebar
    App --> MainContent
    App --> PersonaSelector
    
    MainContent --> Dashboard
    MainContent --> Goals
    MainContent --> Todos
    MainContent --> Insights
    MainContent --> Patterns
    MainContent --> Settings
    
    Dashboard --> PersonaCard
    Goals --> GoalCard
    Todos --> TodoItem
    Insights --> InsightCard
    Patterns --> Heatmap
    Patterns --> WeeklyChart
    PersonaSelector --> PersonaCard
```

## Component Dependencies

```mermaid
graph LR
    subgraph "Store Dependencies"
        PS[personaStore]
        BS[behaviorStore]
        US[uiStore]
        RS[ruleStore]
        GS[goalStore]
        TS[todoStore]
    end
    
    subgraph "Components"
        App --> US
        App --> PS
        
        Dashboard --> PS
        Dashboard --> BS
        Dashboard --> RS
        Dashboard --> GS
        Dashboard --> TS
        
        Goals --> GS
        Goals --> PS
        
        Todos --> TS
        Todos --> PS
        Todos --> RS
        
        PersonaInsights --> RS
        PersonaInsights --> PS
        
        BehaviorPatterns --> BS
        BehaviorPatterns --> US
        BehaviorPatterns --> PS
        
        Settings --> US
        Settings --> BS
        Settings --> PS
    end
```

## Data Flow per Component

| Component | Reads From | Writes To |
|-----------|------------|-----------|
| App | uiStore, personaStore | - |
| Dashboard | all stores | uiStore (view change) |
| Goals | goalStore, personaStore | goalStore (CRUD) |
| Todos | todoStore, personaStore, ruleStore | todoStore (CRUD), behaviorStore (events) |
| PersonaInsights | ruleStore, personaStore | ruleStore (clear insights) |
| BehaviorPatterns | behaviorStore, uiStore, personaStore | - |
| Settings | uiStore, behaviorStore, personaStore | uiStore, behaviorStore (reset) |
| PersonaSelector | personaStore, uiStore | personaStore (switch) |
