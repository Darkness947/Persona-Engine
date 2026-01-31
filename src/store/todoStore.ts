import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useBehaviorStore } from './behaviorStore'

export type Priority = 'high' | 'medium' | 'low'

export interface Todo {
    id: string
    title: string
    completed: boolean
    priority: Priority
    order: number
    createdAt: number
    completedAt?: number
    dueDate?: string
}

interface TodoState {
    todos: Todo[]

    // Actions
    addTodo: (title: string, priority?: Priority, dueDate?: string) => void
    toggleTodo: (id: string) => void
    deleteTodo: (id: string) => void
    updateTodo: (id: string, updates: Partial<Todo>) => void
    reorderTodos: (activeId: string, overId: string) => void
    getTodosByPriority: () => Todo[]
    getCompletedTodos: () => Todo[]
    getPendingTodos: () => Todo[]
    clearCompleted: () => void
}

export const useTodoStore = create<TodoState>()(
    persist(
        (set, get) => ({
            todos: [],

            addTodo: (title, priority = 'medium', dueDate) => {
                const todo: Todo = {
                    id: `todo-${Date.now()}`,
                    title,
                    completed: false,
                    priority,
                    order: get().todos.length,
                    createdAt: Date.now(),
                    dueDate,
                }
                set((state) => ({ todos: [...state.todos, todo] }))
                useBehaviorStore.getState().recordEvent({ type: 'task_create' })
            },

            toggleTodo: (id) => {
                set((state) => ({
                    todos: state.todos.map((t) => {
                        if (t.id === id) {
                            const completed = !t.completed
                            if (completed) {
                                useBehaviorStore.getState().recordEvent({ type: 'task_complete' })
                            }
                            return {
                                ...t,
                                completed,
                                completedAt: completed ? Date.now() : undefined,
                            }
                        }
                        return t
                    }),
                }))
            },

            deleteTodo: (id) => {
                set((state) => ({
                    todos: state.todos.filter((t) => t.id !== id),
                }))
            },

            updateTodo: (id, updates) => {
                set((state) => ({
                    todos: state.todos.map((t) =>
                        t.id === id ? { ...t, ...updates } : t
                    ),
                }))
            },

            reorderTodos: (activeId, overId) => {
                set((state) => {
                    const oldIndex = state.todos.findIndex((t) => t.id === activeId)
                    const newIndex = state.todos.findIndex((t) => t.id === overId)

                    if (oldIndex === -1 || newIndex === -1) return state

                    const newTodos = [...state.todos]
                    const [removed] = newTodos.splice(oldIndex, 1)
                    newTodos.splice(newIndex, 0, removed)

                    // Update order values
                    return {
                        todos: newTodos.map((t, i) => ({ ...t, order: i })),
                    }
                })
            },

            getTodosByPriority: () => {
                const priorityOrder = { high: 0, medium: 1, low: 2 }
                return [...get().todos]
                    .filter((t) => !t.completed)
                    .sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority])
            },

            getCompletedTodos: () => {
                return get().todos.filter((t) => t.completed)
            },

            getPendingTodos: () => {
                return get().todos.filter((t) => !t.completed).sort((a, b) => a.order - b.order)
            },

            clearCompleted: () => {
                set((state) => ({
                    todos: state.todos.filter((t) => !t.completed),
                }))
            },
        }),
        {
            name: 'persona-engine-todos',
        }
    )
)
