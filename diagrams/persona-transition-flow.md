# Persona Transition Flow

## Transition Timeline

```mermaid
sequenceDiagram
    participant U as User
    participant PS as PersonaSelector
    participant Store as personaStore
    participant CSS as CSS Variables
    participant UI as UI Components
    
    U->>PS: Click persona card
    PS->>Store: startTransition()
    Store-->>UI: isTransitioning = true
    UI->>UI: Apply exit animation (blur, scale down)
    
    Note over UI: ~200ms delay
    
    PS->>Store: setPersona(newId)
    Store->>CSS: data-persona = newId
    CSS-->>UI: All CSS variables update
    
    Note over UI: ~300ms delay
    
    PS->>Store: endTransition()
    Store-->>UI: isTransitioning = false
    UI->>UI: Apply enter animation (scale up, saturate)
    PS->>PS: Close modal
```

## Animation Variants

```mermaid
graph LR
    subgraph "Exit Animation"
        A1[opacity: 1] --> A2[opacity: 0]
        B1[scale: 1] --> B2[scale: 0.9]
        C1[blur: 0] --> C2[blur: 10px]
        D1[saturate: 1] --> D2[saturate: 0]
    end
    
    subgraph "Enter Animation"
        E1[opacity: 0] --> E2[opacity: 1]
        F1[scale: 0.85] --> F2[scale: 1]
        G1[blur: 10px] --> G2[blur: 0]
        H1[saturate: 0] --> H2[saturate: 1]
    end
```

## Theme Variable Changes

```mermaid
graph TD
    subgraph "Before (Developer)"
        A[--persona-primary: #00FFFF]
        B[--persona-accent: #39FF14]
        C[--persona-bg: #0D1117]
    end
    
    subgraph "Transition"
        D{Data attribute update}
    end
    
    subgraph "After (Gamer)"
        E[--persona-primary: #FF00FF]
        F[--persona-accent: #FFE600]
        G[--persona-bg: #0F0F1A]
    end
    
    A --> D
    B --> D
    C --> D
    D --> E
    D --> F
    D --> G
```

## Visual Timeline

```
Time (ms)   0       200       500       800
            |---------|---------|---------|
            
Exit:       [====blur/scale====]
Theme:              [update]
Enter:                    [====reveal====]
Modal:                              [close]
```

## Motion Intensity Scaling

| Intensity | Exit Duration | Enter Duration | Blur Amount |
|-----------|---------------|----------------|-------------|
| Subtle (0-30) | 200ms | 250ms | 5px |
| Balanced (31-70) | 300ms | 400ms | 10px |
| Intense (71-100) | 500ms | 800ms | 15px |
