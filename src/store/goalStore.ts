import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useBehaviorStore } from './behaviorStore'

export type Priority = 'high' | 'medium' | 'low'

export interface Goal {
    id: string
    title: string
    description: string
    progress: number // 0-100
    priority: Priority
    deadline?: string
    createdAt: number
    completedAt?: number
    persona?: string // Associated persona
}

interface GoalState {
    goals: Goal[]

    // Actions
    addGoal: (goal: Omit<Goal, 'id' | 'createdAt' | 'progress'>) => void
    updateGoal: (id: string, updates: Partial<Goal>) => void
    deleteGoal: (id: string) => void
    updateProgress: (id: string, progress: number) => void
    completeGoal: (id: string) => void
    getGoalsByPriority: (priority: Priority) => Goal[]
    getActiveGoals: () => Goal[]
    getCompletedGoals: () => Goal[]
}

export const useGoalStore = create<GoalState>()(
    persist(
        (set, get) => ({
            goals: [],

            addGoal: (goalData) => {
                const goal: Goal = {
                    ...goalData,
                    id: `goal-${Date.now()}`,
                    createdAt: Date.now(),
                    progress: 0,
                }
                set((state) => ({ goals: [...state.goals, goal] }))
            },

            updateGoal: (id, updates) => {
                set((state) => ({
                    goals: state.goals.map((g) =>
                        g.id === id ? { ...g, ...updates } : g
                    ),
                }))
            },

            deleteGoal: (id) => {
                set((state) => ({
                    goals: state.goals.filter((g) => g.id !== id),
                }))
            },

            updateProgress: (id, progress) => {
                const clamped = Math.max(0, Math.min(100, progress))
                set((state) => ({
                    goals: state.goals.map((g) =>
                        g.id === id
                            ? {
                                ...g,
                                progress: clamped,
                                completedAt: clamped === 100 ? Date.now() : undefined,
                            }
                            : g
                    ),
                }))

                if (clamped === 100) {
                    useBehaviorStore.getState().recordEvent({ type: 'goal_progress', data: { goalId: id } })
                }
            },

            completeGoal: (id) => {
                get().updateProgress(id, 100)
            },

            getGoalsByPriority: (priority) => {
                return get().goals.filter((g) => g.priority === priority && g.progress < 100)
            },

            getActiveGoals: () => {
                return get().goals.filter((g) => g.progress < 100)
            },

            getCompletedGoals: () => {
                return get().goals.filter((g) => g.progress === 100)
            },
        }),
        {
            name: 'persona-engine-goals',
        }
    )
)
