import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface BehaviorEvent {
    type: 'click' | 'task_complete' | 'task_create' | 'goal_progress' | 'session_start' | 'session_end' | 'inactivity'
    timestamp: number
    data?: Record<string, unknown>
}

export interface BehaviorMetrics {
    taskCompletionRate: number // 0-1
    averageSessionDuration: number // minutes
    focusStreak: number // consecutive focus sessions
    inactivityMinutes: number
    clicksPerMinute: number
    lastActiveTime: number
    totalTasksCompleted: number
    totalTasksCreated: number
    todayTasksCompleted: number
    weeklyActivity: number[] // 7 days of activity scores
    hourlyActivity: number[] // 24 hours of activity counts
}

interface BehaviorState {
    events: BehaviorEvent[]
    metrics: BehaviorMetrics
    sessionStartTime: number | null
    lastClickTime: number | null
    clickCount: number
    inactivityTimer: number | null

    // Actions
    recordEvent: (event: Omit<BehaviorEvent, 'timestamp'>) => void
    startSession: () => void
    endSession: () => void
    updateInactivity: () => void
    calculateMetrics: () => void
    getMetrics: () => BehaviorMetrics
    resetMetrics: () => void
}

const initialMetrics: BehaviorMetrics = {
    taskCompletionRate: 0.5,
    averageSessionDuration: 0,
    focusStreak: 0,
    inactivityMinutes: 0,
    clicksPerMinute: 0,
    lastActiveTime: Date.now(),
    totalTasksCompleted: 0,
    totalTasksCreated: 0,
    todayTasksCompleted: 0,
    weeklyActivity: [0, 0, 0, 0, 0, 0, 0],
    hourlyActivity: Array(24).fill(0),
}

export const useBehaviorStore = create<BehaviorState>()(
    persist(
        (set, get) => ({
            events: [],
            metrics: initialMetrics,
            sessionStartTime: null,
            lastClickTime: null,
            clickCount: 0,
            inactivityTimer: null,

            recordEvent: (eventData) => {
                const event: BehaviorEvent = {
                    ...eventData,
                    timestamp: Date.now(),
                }

                set((state) => {
                    const newEvents = [...state.events.slice(-999), event] // Keep last 1000 events
                    const newMetrics = { ...state.metrics }

                    // Update metrics based on event type
                    newMetrics.lastActiveTime = Date.now()
                    newMetrics.inactivityMinutes = 0

                    const hour = new Date().getHours()
                    newMetrics.hourlyActivity[hour] = (newMetrics.hourlyActivity[hour] || 0) + 1

                    const dayOfWeek = new Date().getDay()
                    newMetrics.weeklyActivity[dayOfWeek] = (newMetrics.weeklyActivity[dayOfWeek] || 0) + 1

                    if (event.type === 'task_complete') {
                        newMetrics.totalTasksCompleted++
                        newMetrics.todayTasksCompleted++
                        newMetrics.focusStreak++
                    }

                    if (event.type === 'task_create') {
                        newMetrics.totalTasksCreated++
                    }

                    // Calculate completion rate
                    if (newMetrics.totalTasksCreated > 0) {
                        newMetrics.taskCompletionRate = Math.min(
                            newMetrics.totalTasksCompleted / newMetrics.totalTasksCreated,
                            1
                        )
                    }

                    if (event.type === 'click') {
                        const now = Date.now()
                        const lastClick = state.lastClickTime

                        if (lastClick && now - lastClick < 60000) {
                            const newClickCount = state.clickCount + 1
                            const elapsed = (now - (state.sessionStartTime || now)) / 60000
                            newMetrics.clicksPerMinute = elapsed > 0 ? newClickCount / elapsed : 0

                            return {
                                events: newEvents,
                                metrics: newMetrics,
                                lastClickTime: now,
                                clickCount: newClickCount,
                            }
                        }

                        return {
                            events: newEvents,
                            metrics: newMetrics,
                            lastClickTime: now,
                            clickCount: 1,
                        }
                    }

                    return { events: newEvents, metrics: newMetrics }
                })
            },

            startSession: () => {
                const now = Date.now()
                set({ sessionStartTime: now })
                get().recordEvent({ type: 'session_start' })
            },

            endSession: () => {
                const state = get()
                if (state.sessionStartTime) {
                    const duration = (Date.now() - state.sessionStartTime) / 60000 // minutes
                    set((s) => ({
                        metrics: {
                            ...s.metrics,
                            averageSessionDuration: duration,
                        },
                        sessionStartTime: null,
                    }))
                }
                get().recordEvent({ type: 'session_end' })
            },

            updateInactivity: () => {
                set((state) => {
                    const minutesSinceActive = (Date.now() - state.metrics.lastActiveTime) / 60000
                    return {
                        metrics: {
                            ...state.metrics,
                            inactivityMinutes: Math.floor(minutesSinceActive),
                        },
                    }
                })
            },

            calculateMetrics: () => {
                // This can be called periodically to recalculate derived metrics
                const state = get()
                const todayStart = new Date()
                todayStart.setHours(0, 0, 0, 0)

                const todayEvents = state.events.filter((e) => e.timestamp >= todayStart.getTime())
                const todayCompleted = todayEvents.filter((e) => e.type === 'task_complete').length

                set((s) => ({
                    metrics: {
                        ...s.metrics,
                        todayTasksCompleted: todayCompleted,
                    },
                }))
            },

            getMetrics: () => get().metrics,

            resetMetrics: () => {
                set({
                    events: [],
                    metrics: initialMetrics,
                    sessionStartTime: null,
                    lastClickTime: null,
                    clickCount: 0,
                })
            },
        }),
        {
            name: 'persona-engine-behavior',
            partialize: (state) => ({
                events: state.events.slice(-100), // Only persist last 100 events
                metrics: state.metrics,
            }),
        }
    )
)
