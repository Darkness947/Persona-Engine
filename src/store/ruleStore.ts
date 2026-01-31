import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { BehaviorMetrics } from './behaviorStore'
import { PersonaId } from '@/personas/types'

// Rule condition types
export type RuleCondition =
    | { type: 'taskCompletionRate'; operator: '<' | '>' | '<=' | '>=' | '=='; value: number }
    | { type: 'inactivityMinutes'; operator: '<' | '>' | '<=' | '>=' | '=='; value: number }
    | { type: 'focusStreak'; operator: '<' | '>' | '<=' | '>=' | '=='; value: number }
    | { type: 'persona'; operator: '==' | '!='; value: PersonaId }
    | { type: 'clicksPerMinute'; operator: '<' | '>' | '<=' | '>=' | '=='; value: number }
    | { type: 'todayTasksCompleted'; operator: '<' | '>' | '<=' | '>=' | '=='; value: number }

// Rule action types
export type RuleAction =
    | { type: 'setMotionIntensity'; value: number }
    | { type: 'adjustMotionIntensity'; delta: number }
    | { type: 'setLayoutDensity'; value: 'compact' | 'balanced' | 'spacious' }
    | { type: 'setVisualStimulation'; value: number }
    | { type: 'adjustVisualStimulation'; delta: number }
    | { type: 'showInsight'; messageKey: string }
    | { type: 'enableQuestMode'; enabled: boolean }

export interface Rule {
    id: string
    name: string
    description: string
    conditions: RuleCondition[]
    conditionLogic: 'AND' | 'OR'
    actions: RuleAction[]
    priority: number // Higher = evaluated first
    enabled: boolean
    cooldownMs: number // Minimum time between triggers
    lastTriggered?: number
}

export interface RuleExecutionResult {
    ruleId: string
    ruleName: string
    triggered: boolean
    actionsExecuted: RuleAction[]
    timestamp: number
}

export interface ActiveInsight {
    id: string
    ruleId: string
    messageKey: string
    timestamp: number
}

interface RuleState {
    rules: Rule[]
    executionHistory: RuleExecutionResult[]
    activeInsights: ActiveInsight[]
    questModeEnabled: boolean

    // Actions
    evaluateRules: (metrics: BehaviorMetrics, persona: PersonaId) => RuleExecutionResult[]
    addRule: (rule: Omit<Rule, 'id'>) => void
    updateRule: (id: string, updates: Partial<Rule>) => void
    removeRule: (id: string) => void
    toggleRule: (id: string) => void
    clearInsights: () => void
    getActiveRules: () => Rule[]
    getRuleById: (id: string) => Rule | undefined
    resetRules: () => void
}

// Default rules that implement the specified behavior
const defaultRules: Rule[] = [
    {
        id: 'rule-motion-reduce',
        name: 'Reduce Motion on Low Completion',
        description: 'Reduces motion intensity when task completion rate drops below 50%',
        conditions: [{ type: 'taskCompletionRate', operator: '<', value: 0.5 }],
        conditionLogic: 'AND',
        actions: [
            { type: 'adjustMotionIntensity', delta: -20 },
            { type: 'showInsight', messageKey: 'rules.motionReduced' },
        ],
        priority: 10,
        enabled: true,
        cooldownMs: 300000, // 5 minutes
    },
    {
        id: 'rule-inactivity-stimulate',
        name: 'Boost Stimulation on Inactivity',
        description: 'Increases visual stimulation after 5 minutes of inactivity',
        conditions: [{ type: 'inactivityMinutes', operator: '>', value: 5 }],
        conditionLogic: 'AND',
        actions: [
            { type: 'adjustVisualStimulation', delta: 30 },
            { type: 'showInsight', messageKey: 'rules.stimulationBoosted' },
        ],
        priority: 8,
        enabled: true,
        cooldownMs: 600000, // 10 minutes
    },
    {
        id: 'rule-focus-simplify',
        name: 'Simplify UI on Focus Streak',
        description: 'Simplifies layout when focus streak exceeds 3',
        conditions: [{ type: 'focusStreak', operator: '>', value: 3 }],
        conditionLogic: 'AND',
        actions: [
            { type: 'setLayoutDensity', value: 'compact' },
            { type: 'showInsight', messageKey: 'rules.layoutSimplified' },
        ],
        priority: 7,
        enabled: true,
        cooldownMs: 900000, // 15 minutes
    },
    {
        id: 'rule-developer-density',
        name: 'Developer Task Density',
        description: 'Prioritizes task density for Developer persona',
        conditions: [{ type: 'persona', operator: '==', value: 'developer' }],
        conditionLogic: 'AND',
        actions: [
            { type: 'setLayoutDensity', value: 'compact' },
            { type: 'showInsight', messageKey: 'rules.densityIncreased' },
        ],
        priority: 5,
        enabled: true,
        cooldownMs: 0, // Triggers on persona switch
    },
    {
        id: 'rule-gamer-quest',
        name: 'Gamer Quest Mode',
        description: 'Enables quest-style UI for Gamer persona',
        conditions: [{ type: 'persona', operator: '==', value: 'gamer' }],
        conditionLogic: 'AND',
        actions: [
            { type: 'enableQuestMode', enabled: true },
            { type: 'setMotionIntensity', value: 90 },
            { type: 'showInsight', messageKey: 'rules.questMode' },
        ],
        priority: 5,
        enabled: true,
        cooldownMs: 0,
    },
    {
        id: 'rule-high-activity-expand',
        name: 'Expand Layout on High Activity',
        description: 'Expands layout when user completes many tasks today',
        conditions: [{ type: 'todayTasksCompleted', operator: '>', value: 5 }],
        conditionLogic: 'AND',
        actions: [
            { type: 'setLayoutDensity', value: 'balanced' },
            { type: 'showInsight', messageKey: 'rules.layoutExpanded' },
        ],
        priority: 6,
        enabled: true,
        cooldownMs: 1800000, // 30 minutes
    },
]

// Evaluate a single condition
function evaluateCondition(
    condition: RuleCondition,
    metrics: BehaviorMetrics,
    persona: PersonaId
): boolean {
    switch (condition.type) {
        case 'taskCompletionRate':
            return compareValues(metrics.taskCompletionRate, condition.operator, condition.value)
        case 'inactivityMinutes':
            return compareValues(metrics.inactivityMinutes, condition.operator, condition.value)
        case 'focusStreak':
            return compareValues(metrics.focusStreak, condition.operator, condition.value)
        case 'clicksPerMinute':
            return compareValues(metrics.clicksPerMinute, condition.operator, condition.value)
        case 'todayTasksCompleted':
            return compareValues(metrics.todayTasksCompleted, condition.operator, condition.value)
        case 'persona':
            return condition.operator === '==' ? persona === condition.value : persona !== condition.value
        default:
            return false
    }
}

function compareValues(
    actual: number,
    operator: '<' | '>' | '<=' | '>=' | '==' | '!=',
    expected: number
): boolean {
    switch (operator) {
        case '<': return actual < expected
        case '>': return actual > expected
        case '<=': return actual <= expected
        case '>=': return actual >= expected
        case '==': return actual === expected
        case '!=': return actual !== expected
        default: return false
    }
}

export const useRuleStore = create<RuleState>()(
    persist(
        (set, get) => ({
            rules: defaultRules,
            executionHistory: [],
            activeInsights: [],
            questModeEnabled: false,

            evaluateRules: (metrics: BehaviorMetrics, persona: PersonaId) => {
                const results: RuleExecutionResult[] = []
                const now = Date.now()

                // Sort rules by priority (higher first)
                const sortedRules = [...get().rules]
                    .filter((r) => r.enabled)
                    .sort((a, b) => b.priority - a.priority)

                const newInsights: ActiveInsight[] = []
                let questMode = get().questModeEnabled

                for (const rule of sortedRules) {
                    // Check cooldown
                    if (rule.lastTriggered && now - rule.lastTriggered < rule.cooldownMs) {
                        continue
                    }

                    // Evaluate conditions
                    const conditionResults = rule.conditions.map((c) =>
                        evaluateCondition(c, metrics, persona)
                    )

                    const triggered = rule.conditionLogic === 'AND'
                        ? conditionResults.every(Boolean)
                        : conditionResults.some(Boolean)

                    if (triggered) {
                        // Execute actions
                        const actionsExecuted: RuleAction[] = []

                        for (const action of rule.actions) {
                            actionsExecuted.push(action)

                            if (action.type === 'showInsight') {
                                newInsights.push({
                                    id: `insight-${crypto.randomUUID()}`,
                                    ruleId: rule.id,
                                    messageKey: action.messageKey,
                                    timestamp: now,
                                })
                            }

                            if (action.type === 'enableQuestMode') {
                                questMode = action.enabled
                            }
                        }

                        results.push({
                            ruleId: rule.id,
                            ruleName: rule.name,
                            triggered: true,
                            actionsExecuted,
                            timestamp: now,
                        })

                        // Update lastTriggered
                        set((state) => ({
                            rules: state.rules.map((r) =>
                                r.id === rule.id ? { ...r, lastTriggered: now } : r
                            ),
                        }))
                    }
                }

                // Update state with new insights and history
                set((state) => ({
                    executionHistory: [...state.executionHistory.slice(-49), ...results],
                    activeInsights: [...state.activeInsights.slice(-9), ...newInsights],
                    questModeEnabled: questMode,
                }))

                return results
            },

            addRule: (rule) => {
                const id = `rule-${Date.now()}`
                set((state) => ({
                    rules: [...state.rules, { ...rule, id }],
                }))
            },

            updateRule: (id, updates) => {
                set((state) => ({
                    rules: state.rules.map((r) =>
                        r.id === id ? { ...r, ...updates } : r
                    ),
                }))
            },

            removeRule: (id) => {
                set((state) => ({
                    rules: state.rules.filter((r) => r.id !== id),
                }))
            },

            toggleRule: (id) => {
                set((state) => ({
                    rules: state.rules.map((r) =>
                        r.id === id ? { ...r, enabled: !r.enabled } : r
                    ),
                }))
            },

            clearInsights: () => set({ activeInsights: [] }),

            getActiveRules: () => get().rules.filter((r) => r.enabled),

            getRuleById: (id) => get().rules.find((r) => r.id === id),

            resetRules: () => set({ rules: defaultRules, executionHistory: [], activeInsights: [] }),
        }),
        {
            name: 'persona-engine-rules',
            partialize: (state) => ({
                rules: state.rules,
                questModeEnabled: state.questModeEnabled,
            }),
        }
    )
)
