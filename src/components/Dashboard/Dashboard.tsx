import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useUIStore, usePersonaStore, useBehaviorStore, useRuleStore } from '@/store'
import { useGoalStore } from '@/store/goalStore'
import { useTodoStore } from '@/store/todoStore'
import { PersonaCard } from '@/components/PersonaCard'
import { staggerContainerVariants, staggerItemVariants } from '@/motion'
import { personas } from '@/personas/types'

function StatCard({ title, value, icon, color }: { title: string; value: number | string; icon: string; color: string }) {
    return (
        <motion.div
            variants={staggerItemVariants}
            className="glass rounded-xl p-4 flex items-center gap-4"
        >
            <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                style={{ backgroundColor: `${color}20` }}
            >
                {icon}
            </div>
            <div>
                <div className="text-2xl font-bold" style={{ color }}>{value}</div>
                <div className="text-sm opacity-60 text-persona-text">{title}</div>
            </div>
        </motion.div>
    )
}

export function Dashboard() {
    const { t } = useTranslation()
    const { setShowPersonaSelector, setActiveView } = useUIStore()
    const { activePersona } = usePersonaStore()
    const { metrics } = useBehaviorStore()
    const { questModeEnabled, activeInsights } = useRuleStore()
    const { getActiveGoals } = useGoalStore()
    const { getPendingTodos, getCompletedTodos } = useTodoStore()

    const persona = personas[activePersona]
    const pendingTodos = getPendingTodos()
    const completedTodos = getCompletedTodos()
    const activeGoals = getActiveGoals()

    return (
        <div className="p-6">
            {/* Welcome header */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold text-persona-primary text-glow mb-2">
                    {t('common.welcome')}!
                </h1>
                <p className="text-lg text-persona-text opacity-70">
                    {t(`personas.${activePersona}.greeting`)}
                </p>
                {questModeEnabled && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="inline-flex items-center gap-2 mt-3 px-4 py-2 rounded-full bg-persona-accent/20"
                    >
                        <span className="text-2xl">🎮</span>
                        <span className="font-bold text-persona-accent">Quest Mode Active!</span>
                        <span className="text-sm text-persona-text opacity-70">
                            +{completedTodos.length * 10} XP earned
                        </span>
                    </motion.div>
                )}
            </motion.div>

            {/* Current persona card */}
            <div className="mb-8">
                <h3 className="text-sm font-medium text-persona-text opacity-50 mb-3">
                    Active Persona
                </h3>
                <div
                    className="cursor-pointer"
                    onClick={() => setShowPersonaSelector(true)}
                >
                    <PersonaCard personaId={activePersona} isActive showStats />
                </div>
            </div>

            {/* Quick stats */}
            <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
            >
                <StatCard
                    icon="📋"
                    title="Pending Tasks"
                    value={pendingTodos.length}
                    color={persona.theme.primary}
                />
                <StatCard
                    icon="✅"
                    title="Completed"
                    value={completedTodos.length}
                    color={persona.theme.accent}
                />
                <StatCard
                    icon="🎯"
                    title="Active Goals"
                    value={activeGoals.length}
                    color={persona.theme.primary}
                />
                <StatCard
                    icon="🔥"
                    title="Focus Streak"
                    value={metrics.focusStreak}
                    color={persona.theme.accent}
                />
            </motion.div>

            {/* Quick actions */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                    { view: 'goals' as const, icon: '🎯', label: t('nav.goals') },
                    { view: 'todos' as const, icon: '✅', label: t('nav.todos') },
                    { view: 'insights' as const, icon: '🧠', label: t('nav.insights') },
                    { view: 'patterns' as const, icon: '📊', label: t('nav.patterns') },
                ].map((item) => (
                    <motion.button
                        key={item.view}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setActiveView(item.view)}
                        className="glass rounded-xl p-4 text-center transition-all hover:shadow-neon"
                    >
                        <div className="text-3xl mb-2">{item.icon}</div>
                        <div className="text-sm font-medium text-persona-text">{item.label}</div>
                    </motion.button>
                ))}
            </div>

            {/* Active insights preview */}
            {activeInsights.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="glass rounded-xl p-5 border-l-4"
                    style={{ borderColor: persona.theme.accent }}
                >
                    <div className="flex items-center gap-2 mb-3">
                        <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: persona.theme.accent }} />
                        <span className="text-sm font-medium text-persona-accent">
                            Latest Insight
                        </span>
                    </div>
                    <p className="text-persona-text">
                        {t(activeInsights[activeInsights.length - 1].messageKey)}
                    </p>
                </motion.div>
            )}
        </div>
    )
}
