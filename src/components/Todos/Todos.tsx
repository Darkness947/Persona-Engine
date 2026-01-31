import { useState } from 'react'
import { motion, AnimatePresence, Reorder } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useTodoStore, Todo, Priority } from '@/store/todoStore'
import { usePersonaStore, useRuleStore } from '@/store'
import { staggerContainerVariants, staggerItemVariants, dragItemVariants } from '@/motion'
import { personas } from '@/personas/types'

function TodoItem({ todo }: { todo: Todo }) {
    const { t } = useTranslation()
    const { toggleTodo, deleteTodo } = useTodoStore()
    const { activePersona } = usePersonaStore()
    const { questModeEnabled } = useRuleStore()
    const persona = personas[activePersona]

    const priorityColors = {
        high: '#FF4444',
        medium: '#FFB800',
        low: '#44BB44',
    }

    return (
        <Reorder.Item
            value={todo}
            id={todo.id}
            variants={dragItemVariants}
            initial="initial"
            whileDrag="dragging"
            className={`
        glass rounded-xl p-4 cursor-grab active:cursor-grabbing
        transition-all relative overflow-hidden group
        ${todo.completed ? 'opacity-50' : ''}
      `}
        >
            {/* Priority indicator */}
            <div
                className="absolute top-0 left-0 w-1 h-full"
                style={{ backgroundColor: priorityColors[todo.priority] }}
            />

            <div className="flex items-center gap-4">
                {/* Checkbox */}
                <button
                    onClick={() => toggleTodo(todo.id)}
                    className={`
            w-6 h-6 rounded-lg border-2 flex items-center justify-center
            transition-all hover:scale-110
            ${todo.completed
                            ? 'bg-persona-primary border-persona-primary'
                            : 'border-white/30 hover:border-persona-primary'
                        }
          `}
                    style={{ borderColor: todo.completed ? persona.theme.primary : undefined }}
                >
                    {todo.completed && (
                        <motion.svg
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-4 h-4"
                            fill="none"
                            stroke={persona.theme.bg}
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </motion.svg>
                    )}
                </button>

                {/* Task content */}
                <div className="flex-1">
                    <span
                        className={`text-persona-text ${todo.completed ? 'line-through opacity-50' : ''}`}
                    >
                        {todo.title}
                    </span>

                    {/* Quest mode XP display */}
                    {questModeEnabled && todo.completed && (
                        <motion.span
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="ml-2 text-xs font-bold text-persona-accent"
                        >
                            +10 XP
                        </motion.span>
                    )}
                </div>

                {/* Priority badge */}
                <span
                    className="text-xs px-2 py-1 rounded-full hidden sm:block"
                    style={{
                        backgroundColor: `${priorityColors[todo.priority]}20`,
                        color: priorityColors[todo.priority],
                    }}
                >
                    {t(`goals.${todo.priority}`)}
                </span>

                {/* Delete button */}
                <button
                    onClick={() => deleteTodo(todo.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded"
                >
                    <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Drag handle */}
                <div className="opacity-30 group-hover:opacity-60 transition-opacity cursor-grab">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 6h2v2H8V6zm6 0h2v2h-2V6zM8 11h2v2H8v-2zm6 0h2v2h-2v-2zm-6 5h2v2H8v-2zm6 0h2v2h-2v-2z" />
                    </svg>
                </div>
            </div>
        </Reorder.Item>
    )
}

export function Todos() {
    const { t } = useTranslation()
    const { addTodo, reorderTodos, getPendingTodos, getCompletedTodos, clearCompleted } = useTodoStore()
    const { activePersona } = usePersonaStore()
    const { questModeEnabled } = useRuleStore()
    const persona = personas[activePersona]

    const [newTask, setNewTask] = useState('')
    const [priority, setPriority] = useState<Priority>('medium')

    const pendingTodos = getPendingTodos()
    const completedTodos = getCompletedTodos()

    const handleAddTask = () => {
        if (newTask.trim()) {
            addTodo(newTask, priority)
            setNewTask('')
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleAddTask()
        }
    }

    const handleReorder = (newOrder: Todo[]) => {
        // Find the moved item by comparing orders
        const orderedIds = newOrder.map(t => t.id)
        for (let i = 0; i < orderedIds.length - 1; i++) {
            const currentId = orderedIds[i]
            const nextId = orderedIds[i + 1]
            const originalCurrentIndex = pendingTodos.findIndex(t => t.id === currentId)
            const originalNextIndex = pendingTodos.findIndex(t => t.id === nextId)
            if (originalCurrentIndex > originalNextIndex) {
                reorderTodos(currentId, nextId)
                break
            }
        }
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-persona-primary text-glow-sm">
                    {t('todos.title')}
                    {questModeEnabled && (
                        <span className="ml-3 text-sm font-normal text-persona-accent animate-pulse">
                            🎮 Quest Mode
                        </span>
                    )}
                </h2>

                {completedTodos.length > 0 && (
                    <button
                        onClick={clearCompleted}
                        className="text-sm text-white/50 hover:text-white/80 transition-colors"
                    >
                        Clear completed ({completedTodos.length})
                    </button>
                )}
            </div>

            {/* Add task input */}
            <div className="glass rounded-xl p-4 mb-6">
                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder={t('todos.addTask') + '...'}
                        value={newTask}
                        onChange={(e) => setNewTask(e.target.value)}
                        onKeyDown={handleKeyDown}
                        className="flex-1 bg-transparent border-none outline-none text-persona-text placeholder:text-white/30"
                    />

                    {/* Priority selector */}
                    <div className="flex gap-1">
                        {(['high', 'medium', 'low'] as Priority[]).map((p) => (
                            <button
                                key={p}
                                onClick={() => setPriority(p)}
                                className={`w-8 h-8 rounded-lg transition-all text-xs ${priority === p ? 'ring-2 ring-persona-primary' : 'opacity-50 hover:opacity-100'
                                    }`}
                                style={{
                                    backgroundColor: p === 'high' ? '#FF444420' : p === 'medium' ? '#FFB80020' : '#44BB4420',
                                }}
                                title={t(`goals.${p}`)}
                            >
                                {p === 'high' ? '🔴' : p === 'medium' ? '🟡' : '🟢'}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={handleAddTask}
                        className="px-4 py-2 rounded-xl font-medium transition-all hover:scale-105"
                        style={{ backgroundColor: persona.theme.primary, color: persona.theme.bg }}
                    >
                        +
                    </button>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="glass rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-persona-primary">{pendingTodos.length}</div>
                    <div className="text-sm opacity-60 text-persona-text">{t('todos.pending')}</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-persona-accent">{completedTodos.length}</div>
                    <div className="text-sm opacity-60 text-persona-text">{t('todos.completed')}</div>
                    {questModeEnabled && completedTodos.length > 0 && (
                        <div className="text-xs text-persona-accent mt-1">
                            +{completedTodos.length * 10} XP
                        </div>
                    )}
                </div>
            </div>

            {/* Todo list */}
            {pendingTodos.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 opacity-60 text-persona-text"
                >
                    {t('todos.noTasks')}
                </motion.div>
            ) : (
                <Reorder.Group
                    axis="y"
                    values={pendingTodos}
                    onReorder={handleReorder}
                    className="space-y-3"
                >
                    <AnimatePresence>
                        {pendingTodos.map((todo) => (
                            <TodoItem key={todo.id} todo={todo} />
                        ))}
                    </AnimatePresence>
                </Reorder.Group>
            )}

            {/* Completed section */}
            {completedTodos.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold text-persona-text opacity-50 mb-4">
                        {t('todos.completed')} ({completedTodos.length})
                    </h3>
                    <motion.div variants={staggerContainerVariants} initial="hidden" animate="visible" className="space-y-2">
                        {completedTodos.slice(0, 5).map((todo) => (
                            <motion.div
                                key={todo.id}
                                variants={staggerItemVariants}
                                className="glass rounded-xl p-3 opacity-50"
                            >
                                <span className="line-through text-persona-text">{todo.title}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            )}
        </div>
    )
}
