import { useEffect, useRef, useCallback } from 'react'
import { usePersonaStore, useBehaviorStore, useUIStore, useRuleStore, RuleAction } from '@/store'

const RULE_EVALUATION_INTERVAL = 30000 // 30 seconds
const INACTIVITY_CHECK_INTERVAL = 60000 // 1 minute

/**
 * Core engine hook that orchestrates the rule-based intelligence system.
 * This hook:
 * - Starts/ends sessions
 * - Periodically evaluates rules
 * - Tracks inactivity
 * - Applies rule actions to UI state
 */
export function useRuleEngine() {
    const { activePersona } = usePersonaStore()
    const { metrics, startSession, updateInactivity, recordEvent } = useBehaviorStore()
    const { setMotionIntensity, setLayoutDensity, setVisualStimulation, motionIntensity, visualStimulation } = useUIStore()
    const { evaluateRules, activeInsights, questModeEnabled } = useRuleStore()

    const evalIntervalRef = useRef<number | null>(null)
    const inactivityIntervalRef = useRef<number | null>(null)

    // Apply a single rule action
    const applyAction = useCallback((action: RuleAction) => {
        switch (action.type) {
            case 'setMotionIntensity':
                setMotionIntensity(action.value)
                break
            case 'adjustMotionIntensity':
                setMotionIntensity(motionIntensity + action.delta)
                break
            case 'setLayoutDensity':
                setLayoutDensity(action.value)
                break
            case 'setVisualStimulation':
                setVisualStimulation(action.value)
                break
            case 'adjustVisualStimulation':
                setVisualStimulation(visualStimulation + action.delta)
                break
            // showInsight and enableQuestMode are handled in the rule store
        }
    }, [setMotionIntensity, setLayoutDensity, setVisualStimulation, motionIntensity, visualStimulation])

    // Run rule evaluation
    const runEvaluation = useCallback(() => {
        const results = evaluateRules(metrics, activePersona)

        // Apply all triggered actions
        for (const result of results) {
            for (const action of result.actionsExecuted) {
                applyAction(action)
            }
        }

        return results
    }, [evaluateRules, metrics, activePersona, applyAction])

    // Initialize on mount
    useEffect(() => {
        startSession()

        // Set up rule evaluation interval
        evalIntervalRef.current = window.setInterval(() => {
            runEvaluation()
        }, RULE_EVALUATION_INTERVAL)

        // Set up inactivity check interval
        inactivityIntervalRef.current = window.setInterval(() => {
            updateInactivity()
        }, INACTIVITY_CHECK_INTERVAL)

        // Initial evaluation
        runEvaluation()

        // Cleanup on unmount
        return () => {
            if (evalIntervalRef.current) {
                clearInterval(evalIntervalRef.current)
            }
            if (inactivityIntervalRef.current) {
                clearInterval(inactivityIntervalRef.current)
            }
        }
    }, []) // Only run on mount

    // Re-evaluate when persona changes
    useEffect(() => {
        runEvaluation()
    }, [activePersona])

    // Track global click events
    useEffect(() => {
        const handleClick = () => {
            recordEvent({ type: 'click' })
        }

        document.addEventListener('click', handleClick)
        return () => document.removeEventListener('click', handleClick)
    }, [recordEvent])

    return {
        activeInsights,
        questModeEnabled,
        runEvaluation,
        metrics,
    }
}
