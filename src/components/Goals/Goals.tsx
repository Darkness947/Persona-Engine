import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useGoalStore, Goal, Priority } from '@/store/goalStore'
import { usePersonaStore } from '@/store'
import { staggerContainerVariants, staggerItemVariants } from '@/motion'
import { personas } from '@/personas/types'

function GoalCard({ goal }: { goal: Goal }) {
    const { t } = useTranslation()
    const { updateProgress, deleteGoal } = useGoalStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    const priorityColors = {
        high: '#FF4444',
        medium: '#FFB800',
        low: '#44BB44',
    }

    return (
        <motion.div
            variants={staggerItemVariants}
            layout
            className="glass rounded-xl p-5 relative overflow-hidden group"
        >
            {/* Priority indicator */}
            <div
                className="absolute top-0 left-0 w-1 h-full"
                style={{ backgroundColor: priorityColors[goal.priority] }}
            />

            <div className="flex justify-between items-start mb-3">
                <h4 className="font-semibold text-persona-text">{goal.title}</h4>
                <span
                    className="text-xs px-2 py-1 rounded-full"
                    style={{
                        backgroundColor: `${priorityColors[goal.priority]}20`,
                        color: priorityColors[goal.priority],
                    }}
                >
                    {t(`goals.${goal.priority}`)}
                </span>
            </div>

            {goal.description && (
                <p className="text-sm opacity-70 mb-4 text-persona-text">{goal.description}</p>
            )}

            {/* Progress bar */}
            <div className="mb-3">
                <div className="flex justify-between text-xs mb-1">
                    <span className="opacity-60 text-persona-text">{t('goals.progress')}</span>
                    <span className="text-persona-primary font-bold">{goal.progress}%</span>
                </div>
                <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full rounded-full"
                        style={{
                            backgroundColor: persona.theme.primary,
                            originX: 0,
                        }}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: goal.progress / 100 }}
                        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    />
                </div>
            </div>

            {/* Progress buttons */}
            <div className="flex gap-2">
                {[25, 50, 75, 100].map((value) => (
                    <button
                        key={value}
                        onClick={() => updateProgress(goal.id, value)}
                        className={`
              flex-1 py-1 text-xs rounded-lg transition-all
              ${goal.progress >= value
                                ? 'bg-persona-primary/30 text-persona-primary'
                                : 'bg-white/5 text-white/50 hover:bg-white/10'
                            }
            `}
                    >
                        {value}%
                    </button>
                ))}
            </div>

            {/* Delete button (shows on hover) */}
            <button
                onClick={() => deleteGoal(goal.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-red-500/20 rounded"
            >
                <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {/* Deadline */}
            {goal.deadline && (
                <div className="mt-3 text-xs opacity-50 text-persona-text">
                    {t('goals.deadline')}: {new Date(goal.deadline).toLocaleDateString()}
                </div>
            )}
        </motion.div>
    )
}

export function Goals() {
    const { t } = useTranslation()
    const { addGoal, getActiveGoals, getCompletedGoals } = useGoalStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    const [showForm, setShowForm] = useState(false)
    const [newGoal, setNewGoal] = useState({ title: '', description: '', priority: 'medium' as Priority })

    const activeGoals = getActiveGoals()
    const completedGoals = getCompletedGoals()

    const handleAddGoal = () => {
        if (newGoal.title.trim()) {
            addGoal({
                title: newGoal.title,
                description: newGoal.description,
                priority: newGoal.priority,
                persona: activePersona,
            })
            setNewGoal({ title: '', description: '', priority: 'medium' })
            setShowForm(false)
        }
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-persona-primary text-glow-sm">
                    {t('goals.title')}
                </h2>
                <button
                    onClick={() => setShowForm(true)}
                    className="px-4 py-2 rounded-xl font-medium transition-all hover:scale-105"
                    style={{
                        backgroundColor: persona.theme.primary,
                        color: persona.theme.bg,
                    }}
                >
                    + {t('goals.addGoal')}
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="glass rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-persona-primary">{activeGoals.length}</div>
                    <div className="text-sm opacity-60 text-persona-text">{t('goals.inProgress')}</div>
                </div>
                <div className="glass rounded-xl p-4 text-center">
                    <div className="text-3xl font-bold text-persona-accent">{completedGoals.length}</div>
                    <div className="text-sm opacity-60 text-persona-text">{t('goals.completed')}</div>
                </div>
            </div>

            {/* Goal form modal */}
            <AnimatePresence>
                {showForm && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
                        onClick={() => setShowForm(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="glass-dark rounded-2xl p-6 w-full max-w-md"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <h3 className="text-xl font-bold text-persona-primary mb-4">{t('goals.addGoal')}</h3>

                            <input
                                type="text"
                                placeholder="Goal title..."
                                value={newGoal.title}
                                onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
                                className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-persona-text mb-3 focus:outline-none focus:border-persona-primary"
                            />

                            <textarea
                                placeholder="Description (optional)..."
                                value={newGoal.description}
                                onChange={(e) => setNewGoal({ ...newGoal, description: e.target.value })}
                                className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-persona-text mb-3 focus:outline-none focus:border-persona-primary resize-none h-24"
                            />

                            <div className="flex gap-2 mb-4">
                                {(['high', 'medium', 'low'] as Priority[]).map((p) => (
                                    <button
                                        key={p}
                                        onClick={() => setNewGoal({ ...newGoal, priority: p })}
                                        className={`flex-1 py-2 rounded-lg transition-all ${newGoal.priority === p
                                            ? 'bg-persona-primary text-persona-bg'
                                            : 'bg-white/5 text-persona-text'
                                            }`}
                                    >
                                        {t(`goals.${p}`)}
                                    </button>
                                ))}
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setShowForm(false)}
                                    className="flex-1 py-2 rounded-xl bg-white/10 text-persona-text hover:bg-white/20 transition-all"
                                >
                                    {t('common.cancel')}
                                </button>
                                <button
                                    onClick={handleAddGoal}
                                    className="flex-1 py-2 rounded-xl font-medium transition-all"
                                    style={{ backgroundColor: persona.theme.primary, color: persona.theme.bg }}
                                >
                                    {t('common.save')}
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Goals list */}
            {activeGoals.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12 opacity-60 text-persona-text"
                >
                    {t('goals.noGoals')}
                </motion.div>
            ) : (
                <motion.div
                    variants={staggerContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid gap-4"
                >
                    {activeGoals.map((goal) => (
                        <GoalCard key={goal.id} goal={goal} />
                    ))}
                </motion.div>
            )}
        </div>
    )
}
