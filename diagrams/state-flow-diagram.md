# State Flow Diagram

## State Transitions

```mermaid
stateDiagram-v2
    [*] --> Loading: App Mount
    Loading --> Initialized: Stores Hydrated
    
    state Initialized {
        [*] --> Idle
        Idle --> Recording: User Interaction
        Recording --> Idle: Event Stored
        
        Idle --> Evaluating: Timer Tick (30s)
        Evaluating --> Acting: Rules Triggered
        Acting --> Idle: Actions Applied
        Evaluating --> Idle: No Rules Triggered
        
        Idle --> Switching: Persona Change
        Switching --> Transitioning: Start Animation
        Transitioning --> ThemeUpdate: Midpoint
        ThemeUpdate --> Idle: Animation Complete
    }
```

## Persona State Machine

```mermaid
stateDiagram-v2
    [*] --> Developer: Default Load
    
    Developer --> Gamer: Select Gamer
    Developer --> Creative: Select Creative
    Developer --> Analyst: Select Analyst
    
    Gamer --> Developer: Select Developer
    Gamer --> Creative: Select Creative
    Gamer --> Analyst: Select Analyst
    
    Creative --> Developer: Select Developer
    Creative --> Gamer: Select Gamer
    Creative --> Analyst: Select Analyst
    
    Analyst --> Developer: Select Developer
    Analyst --> Gamer: Select Gamer
    Analyst --> Creative: Select Creative
    
    note right of Developer: Cyan theme, compact layout
    note right of Gamer: Magenta theme, quest mode
    note right of Creative: Orange theme, spacious layout
    note right of Analyst: Blue theme, data focus
```

## UI State Transitions

```mermaid
stateDiagram-v2
    [*] --> Dashboard
    
    Dashboard --> Goals: Click Goals
    Dashboard --> Todos: Click Todos
    Dashboard --> Insights: Click Insights
    Dashboard --> Patterns: Click Patterns
    Dashboard --> Settings: Click Settings
    
    Goals --> Dashboard: Click Dashboard
    Todos --> Dashboard: Click Dashboard
    Insights --> Dashboard: Click Dashboard
    Patterns --> Dashboard: Click Dashboard
    Settings --> Dashboard: Click Dashboard
    
    Dashboard --> PersonaModal: Click Persona
    PersonaModal --> Dashboard: Close/Select
```

## Motion Intensity States

```mermaid
stateDiagram-v2
    [*] --> Balanced: Default (70%)
    
    Balanced --> Subtle: Rule Reduces Motion
    Balanced --> Intense: Rule Increases Motion
    Balanced --> Balanced: Manual Slider
    
    Subtle --> Balanced: Rule Restores
    Subtle --> Intense: Rule Increases
    
    Intense --> Balanced: Rule Reduces
    Intense --> Subtle: Accessibility Mode
    
    note right of Subtle: 0-30%<br/>Minimal animations
    note right of Balanced: 31-70%<br/>Standard animations
    note right of Intense: 71-100%<br/>Full effects
```
