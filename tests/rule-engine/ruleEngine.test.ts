import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useRuleStore } from '@/store/ruleStore'
import type { Rule, RuleCondition } from '@/store/ruleStore'
import type { BehaviorMetrics } from '@/store/behaviorStore'
import type { PersonaId } from '@/personas/types'

// Mock initial metrics
const createMockMetrics = (overrides?: Partial<BehaviorMetrics>): BehaviorMetrics => ({
    taskCompletionRate: 0.5,
    averageSessionDuration: 30,
    focusStreak: 2,
    inactivityMinutes: 0,
    clicksPerMinute: 5,
    lastActiveTime: Date.now(),
    totalTasksCompleted: 10,
    totalTasksCreated: 20,
    todayTasksCompleted: 3,
    weeklyActivity: [5, 10, 8, 12, 7, 6, 9],
    hourlyActivity: Array(24).fill(2),
    ...overrides,
})

describe('Rule Engine', () => {
    beforeEach(() => {
        // Reset the store before each test
        useRuleStore.getState().resetRules()
    })

    describe('Rule Evaluation', () => {
        it('should trigger rule when task completion rate is low', () => {
            const metrics = createMockMetrics({ taskCompletionRate: 0.3 }) // Below 0.5 threshold
            const persona: PersonaId = 'developer'

            const results = useRuleStore.getState().evaluateRules(metrics, persona)

            // Should trigger the motion-reduce rule
            const motionReduceResult = results.find(r => r.ruleId === 'rule-motion-reduce')
            expect(motionReduceResult).toBeDefined()
            expect(motionReduceResult?.triggered).toBe(true)
        })

        it('should trigger inactivity rule after 5 minutes', () => {
            const metrics = createMockMetrics({ inactivityMinutes: 10 }) // Above 5 threshold
            const persona: PersonaId = 'developer'

            const results = useRuleStore.getState().evaluateRules(metrics, persona)

            const inactivityRule = results.find(r => r.ruleId === 'rule-inactivity-stimulate')
            expect(inactivityRule).toBeDefined()
            expect(inactivityRule?.triggered).toBe(true)
        })

        it('should trigger focus simplify rule when streak > 3', () => {
            const metrics = createMockMetrics({ focusStreak: 5 }) // Above 3 threshold
            const persona: PersonaId = 'developer'

            const results = useRuleStore.getState().evaluateRules(metrics, persona)

            const focusRule = results.find(r => r.ruleId === 'rule-focus-simplify')
            expect(focusRule).toBeDefined()
            expect(focusRule?.triggered).toBe(true)
        })

        it('should trigger persona-specific rule for developer', () => {
            const metrics = createMockMetrics()
            const persona: PersonaId = 'developer'

            const results = useRuleStore.getState().evaluateRules(metrics, persona)

            const developerRule = results.find(r => r.ruleId === 'rule-developer-density')
            expect(developerRule).toBeDefined()
        })

        it('should trigger quest mode for gamer persona', () => {
            const metrics = createMockMetrics()
            const persona: PersonaId = 'gamer'

            const results = useRuleStore.getState().evaluateRules(metrics, persona)

            const gamerRule = results.find(r => r.ruleId === 'rule-gamer-quest')
            expect(gamerRule).toBeDefined()
            expect(useRuleStore.getState().questModeEnabled).toBe(true)
        })

        it('should not trigger disabled rules', () => {
            useRuleStore.getState().toggleRule('rule-motion-reduce')

            const metrics = createMockMetrics({ taskCompletionRate: 0.3 })
            const persona: PersonaId = 'developer'

            const results = useRuleStore.getState().evaluateRules(metrics, persona)

            const motionRule = results.find(r => r.ruleId === 'rule-motion-reduce')
            expect(motionRule).toBeUndefined()
        })

        it('should respect rule cooldowns', () => {
            const metrics = createMockMetrics({ taskCompletionRate: 0.3 })
            const persona: PersonaId = 'developer'

            // First evaluation
            const results1 = useRuleStore.getState().evaluateRules(metrics, persona)
            expect(results1.some(r => r.ruleId === 'rule-motion-reduce')).toBe(true)

            // Immediate second evaluation - should not trigger due to cooldown
            const results2 = useRuleStore.getState().evaluateRules(metrics, persona)
            expect(results2.some(r => r.ruleId === 'rule-motion-reduce')).toBe(false)
        })
    })

    describe('Rule CRUD Operations', () => {
        it('should add a new rule', () => {
            const initialRuleCount = useRuleStore.getState().rules.length

            useRuleStore.getState().addRule({
                name: 'Custom Rule',
                description: 'A custom test rule',
                conditions: [{ type: 'focusStreak', operator: '>', value: 10 }],
                conditionLogic: 'AND',
                actions: [{ type: 'setMotionIntensity', value: 50 }],
                priority: 1,
                enabled: true,
                cooldownMs: 0,
            })

            expect(useRuleStore.getState().rules.length).toBe(initialRuleCount + 1)
        })

        it('should update an existing rule', () => {
            useRuleStore.getState().updateRule('rule-motion-reduce', { priority: 100 })

            const rule = useRuleStore.getState().getRuleById('rule-motion-reduce')
            expect(rule?.priority).toBe(100)
        })

        it('should remove a rule', () => {
            const initialRuleCount = useRuleStore.getState().rules.length

            useRuleStore.getState().removeRule('rule-motion-reduce')

            expect(useRuleStore.getState().rules.length).toBe(initialRuleCount - 1)
            expect(useRuleStore.getState().getRuleById('rule-motion-reduce')).toBeUndefined()
        })

        it('should toggle rule enabled state', () => {
            const rule = useRuleStore.getState().getRuleById('rule-motion-reduce')
            const originalState = rule?.enabled

            useRuleStore.getState().toggleRule('rule-motion-reduce')

            const updatedRule = useRuleStore.getState().getRuleById('rule-motion-reduce')
            expect(updatedRule?.enabled).toBe(!originalState)
        })
    })

    describe('Insights Management', () => {
        it('should generate insights when rules trigger', () => {
            const metrics = createMockMetrics({ taskCompletionRate: 0.3 })
            const persona: PersonaId = 'developer'

            useRuleStore.getState().evaluateRules(metrics, persona)

            expect(useRuleStore.getState().activeInsights.length).toBeGreaterThan(0)
        })

        it('should clear insights', () => {
            const metrics = createMockMetrics({ taskCompletionRate: 0.3 })
            const persona: PersonaId = 'developer'

            useRuleStore.getState().evaluateRules(metrics, persona)
            useRuleStore.getState().clearInsights()

            expect(useRuleStore.getState().activeInsights.length).toBe(0)
        })
    })

    describe('Condition Operators', () => {
        it('should correctly evaluate < operator', () => {
            const metrics = createMockMetrics({ taskCompletionRate: 0.3 })
            const results = useRuleStore.getState().evaluateRules(metrics, 'developer')

            expect(results.some(r => r.ruleId === 'rule-motion-reduce')).toBe(true)
        })

        it('should correctly evaluate > operator', () => {
            const metrics = createMockMetrics({ focusStreak: 5, inactivityMinutes: 10 })
            const results = useRuleStore.getState().evaluateRules(metrics, 'developer')

            expect(results.some(r => r.ruleId === 'rule-focus-simplify')).toBe(true)
        })

        it('should correctly evaluate == operator for persona', () => {
            const metrics = createMockMetrics()
            const results = useRuleStore.getState().evaluateRules(metrics, 'gamer')

            expect(results.some(r => r.ruleId === 'rule-gamer-quest')).toBe(true)
        })
    })
})
