import { describe, it, expect, beforeEach } from 'vitest'
import { useBehaviorStore } from '@/store/behaviorStore'

describe('Behavior Store', () => {
    beforeEach(() => {
        useBehaviorStore.getState().resetMetrics()
    })

    describe('Event Recording', () => {
        it('should record click events', () => {
            useBehaviorStore.getState().recordEvent({ type: 'click' })

            const state = useBehaviorStore.getState()
            expect(state.events.length).toBeGreaterThan(0)
            expect(state.events[state.events.length - 1].type).toBe('click')
        })

        it('should record task creation events', () => {
            useBehaviorStore.getState().recordEvent({ type: 'task_create' })

            const metrics = useBehaviorStore.getState().metrics
            expect(metrics.totalTasksCreated).toBe(1)
        })

        it('should record task completion events and update streak', () => {
            useBehaviorStore.getState().recordEvent({ type: 'task_complete' })

            const metrics = useBehaviorStore.getState().metrics
            expect(metrics.totalTasksCompleted).toBe(1)
            expect(metrics.focusStreak).toBe(1)
            expect(metrics.todayTasksCompleted).toBe(1)
        })

        it('should update task completion rate', () => {
            useBehaviorStore.getState().recordEvent({ type: 'task_create' })
            useBehaviorStore.getState().recordEvent({ type: 'task_create' })
            useBehaviorStore.getState().recordEvent({ type: 'task_complete' })

            const metrics = useBehaviorStore.getState().metrics
            expect(metrics.taskCompletionRate).toBe(0.5) // 1 out of 2
        })

        it('should limit stored events to 1000', () => {
            for (let i = 0; i < 1050; i++) {
                useBehaviorStore.getState().recordEvent({ type: 'click' })
            }

            const state = useBehaviorStore.getState()
            expect(state.events.length).toBeLessThanOrEqual(1000)
        })
    })

    describe('Session Management', () => {
        it('should start a session', () => {
            useBehaviorStore.getState().startSession()

            const state = useBehaviorStore.getState()
            expect(state.sessionStartTime).not.toBeNull()
            expect(state.events.some(e => e.type === 'session_start')).toBe(true)
        })

        it('should end a session and record duration', () => {
            useBehaviorStore.getState().startSession()
            useBehaviorStore.getState().endSession()

            const state = useBehaviorStore.getState()
            expect(state.sessionStartTime).toBeNull()
            expect(state.events.some(e => e.type === 'session_end')).toBe(true)
        })
    })

    describe('Inactivity Tracking', () => {
        it('should update inactivity minutes', () => {
            const oldTime = Date.now() - 5 * 60 * 1000 // 5 minutes ago
            useBehaviorStore.setState({
                metrics: { ...useBehaviorStore.getState().metrics, lastActiveTime: oldTime }
            })

            useBehaviorStore.getState().updateInactivity()

            const metrics = useBehaviorStore.getState().metrics
            expect(metrics.inactivityMinutes).toBeGreaterThanOrEqual(4)
        })

        it('should reset inactivity on event', () => {
            useBehaviorStore.setState({
                metrics: { ...useBehaviorStore.getState().metrics, inactivityMinutes: 10 }
            })

            useBehaviorStore.getState().recordEvent({ type: 'click' })

            const metrics = useBehaviorStore.getState().metrics
            expect(metrics.inactivityMinutes).toBe(0)
        })
    })

    describe('Activity Tracking', () => {
        it('should track hourly activity', () => {
            const currentHour = new Date().getHours()
            const initialActivity = useBehaviorStore.getState().metrics.hourlyActivity[currentHour]

            useBehaviorStore.getState().recordEvent({ type: 'click' })

            const newActivity = useBehaviorStore.getState().metrics.hourlyActivity[currentHour]
            expect(newActivity).toBe(initialActivity + 1)
        })

        it('should track weekly activity', () => {
            const dayOfWeek = new Date().getDay()
            const initialActivity = useBehaviorStore.getState().metrics.weeklyActivity[dayOfWeek]

            useBehaviorStore.getState().recordEvent({ type: 'click' })

            const newActivity = useBehaviorStore.getState().metrics.weeklyActivity[dayOfWeek]
            expect(newActivity).toBe(initialActivity + 1)
        })
    })

    describe('Metrics Reset', () => {
        it('should reset all metrics', () => {
            useBehaviorStore.getState().recordEvent({ type: 'task_complete' })
            useBehaviorStore.getState().recordEvent({ type: 'task_create' })

            useBehaviorStore.getState().resetMetrics()

            const state = useBehaviorStore.getState()
            expect(state.events.length).toBe(0)
            expect(state.metrics.totalTasksCompleted).toBe(0)
            expect(state.metrics.totalTasksCreated).toBe(0)
        })
    })
})
