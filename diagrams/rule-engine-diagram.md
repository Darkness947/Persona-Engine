# Rule Engine Flow

## Rule Evaluation Cycle

```mermaid
flowchart TD
    Start([Start Evaluation]) --> GetMetrics[Get Behavior Metrics]
    GetMetrics --> GetPersona[Get Active Persona]
    GetPersona --> SortRules[Sort Rules by Priority]
    SortRules --> Loop{For Each Rule}
    
    Loop --> CheckEnabled{Is Enabled?}
    CheckEnabled -->|No| NextRule[Next Rule]
    CheckEnabled -->|Yes| CheckCooldown{Cooldown Expired?}
    
    CheckCooldown -->|No| NextRule
    CheckCooldown -->|Yes| EvalConditions[Evaluate Conditions]
    
    EvalConditions --> CheckLogic{Condition Logic}
    CheckLogic -->|AND| AllMatch{All Match?}
    CheckLogic -->|OR| AnyMatch{Any Match?}
    
    AllMatch -->|No| NextRule
    AllMatch -->|Yes| ExecuteActions
    AnyMatch -->|No| NextRule
    AnyMatch -->|Yes| ExecuteActions[Execute Actions]
    
    ExecuteActions --> UpdateCooldown[Update Last Triggered]
    UpdateCooldown --> RecordHistory[Record to History]
    RecordHistory --> GenerateInsight{Has showInsight?}
    
    GenerateInsight -->|Yes| AddInsight[Add to Active Insights]
    GenerateInsight -->|No| NextRule
    AddInsight --> NextRule
    
    NextRule --> Loop
    Loop -->|Done| End([Return Results])
```

## Condition Evaluation

```mermaid
flowchart LR
    subgraph Condition_Types
        A[taskCompletionRate]
        B[inactivityMinutes]
        C[focusStreak]
        D[persona]
        E[todayTasksCompleted]
    end
    
    subgraph Operators
        LT[less than]
        GT[greater than]
        LTE[less or equal]
        GTE[greater or equal]
        EQ[equals]
        NEQ[not equals]
    end
    
    A --> CompareNumeric
    B --> CompareNumeric
    C --> CompareNumeric
    E --> CompareNumeric
    D --> CompareString
    
    CompareNumeric[Compare Numerically]
    CompareString[Compare Strings]
```

## Action Execution

```mermaid
flowchart TD
    Action[Action to Execute] --> TypeCheck{Action Type}
    
    TypeCheck -->|setMotionIntensity| SetMotion[Set uiStore.motionIntensity]
    TypeCheck -->|adjustMotionIntensity| AdjustMotion[Add delta to current]
    TypeCheck -->|setLayoutDensity| SetLayout[Set uiStore.layoutDensity]
    TypeCheck -->|setVisualStimulation| SetStim[Set uiStore.visualStimulation]
    TypeCheck -->|showInsight| ShowInsight[Push to activeInsights]
    TypeCheck -->|enableQuestMode| EnableQuest[Set questModeEnabled]
    
    SetMotion --> UpdateDOM[Update CSS Variable]
    AdjustMotion --> UpdateDOM
    SetLayout --> UpdateDOM
```

## Default Rule Priority

| Priority | Rule Name |
|----------|-----------|
| 10 | Motion Reduce |
| 8 | Inactivity Stimulate |
| 7 | Focus Simplify |
| 6 | High Activity Expand |
| 5 | Developer Density |
| 5 | Gamer Quest |
