import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useBehaviorStore, usePersonaStore, useUIStore } from '@/store'
import { staggerContainerVariants, staggerItemVariants } from '@/motion'
import { personas } from '@/personas/types'

function ActivityHeatmap() {
    const { metrics } = useBehaviorStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    const hours = Array.from({ length: 24 }, (_, i) => i)
    const maxActivity = Math.max(...metrics.hourlyActivity, 1)

    return (
        <div className="glass rounded-xl p-5">
            <h4 className="text-sm font-medium text-persona-text opacity-70 mb-4">
                Activity by Hour
            </h4>
            <div className="flex gap-1">
                {hours.map((hour) => {
                    const activity = metrics.hourlyActivity[hour] || 0
                    const intensity = activity / maxActivity
                    return (
                        <motion.div
                            key={hour}
                            initial={{ scaleY: 0 }}
                            animate={{ scaleY: 1 }}
                            transition={{ delay: hour * 0.02 }}
                            className="flex-1 rounded-sm"
                            style={{
                                height: '60px',
                                backgroundColor: `${persona.theme.primary}${Math.round(intensity * 255).toString(16).padStart(2, '0')}`,
                                originY: 1,
                            }}
                            title={`${hour}:00 - ${activity} actions`}
                        />
                    )
                })}
            </div>
            <div className="flex justify-between mt-2 text-xs opacity-50 text-persona-text">
                <span>12am</span>
                <span>6am</span>
                <span>12pm</span>
                <span>6pm</span>
                <span>12am</span>
            </div>
        </div>
    )
}

function WeeklyActivity() {
    const { metrics } = useBehaviorStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
    const maxActivity = Math.max(...metrics.weeklyActivity, 1)
    const todayIndex = new Date().getDay()

    return (
        <div className="glass rounded-xl p-5">
            <h4 className="text-sm font-medium text-persona-text opacity-70 mb-4">
                Weekly Activity
            </h4>
            <div className="flex gap-2 items-end h-24">
                {days.map((day, i) => {
                    const activity = metrics.weeklyActivity[i] || 0
                    const height = (activity / maxActivity) * 100
                    const isToday = i === todayIndex
                    return (
                        <div key={day} className="flex-1 flex flex-col items-center">
                            <motion.div
                                initial={{ scaleY: 0 }}
                                animate={{ scaleY: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="w-full rounded-t-lg"
                                style={{
                                    height: `${Math.max(height, 10)}%`,
                                    backgroundColor: isToday ? persona.theme.accent : persona.theme.primary,
                                    opacity: height > 0 ? 0.8 : 0.2,
                                    originY: 1,
                                }}
                            />
                            <span className={`text-xs mt-2 ${isToday ? 'font-bold text-persona-accent' : 'opacity-50 text-persona-text'}`}>
                                {day}
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

function MetricCard({ label, value, unit, icon }: { label: string; value: number | string; unit?: string; icon: string }) {
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    return (
        <motion.div
            variants={staggerItemVariants}
            className="glass rounded-xl p-4 text-center"
        >
            <div className="text-2xl mb-2">{icon}</div>
            <div className="text-2xl font-bold" style={{ color: persona.theme.primary }}>
                {typeof value === 'number' ? value.toFixed(value % 1 === 0 ? 0 : 1) : value}
                {unit && <span className="text-sm opacity-60 ml-1">{unit}</span>}
            </div>
            <div className="text-xs opacity-50 text-persona-text">{label}</div>
        </motion.div>
    )
}

export function BehaviorPatterns() {
    const { t } = useTranslation()
    const { metrics } = useBehaviorStore()
    const { motionIntensity, layoutDensity } = useUIStore()


    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold text-persona-primary text-glow-sm mb-6">
                {t('patterns.title')}
            </h2>

            {/* Key metrics */}
            <motion.div
                variants={staggerContainerVariants}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
            >
                <MetricCard
                    icon="✅"
                    label={t('patterns.taskCompletion')}
                    value={metrics.taskCompletionRate * 100}
                    unit="%"
                />
                <MetricCard
                    icon="🔥"
                    label={t('patterns.streak')}
                    value={metrics.focusStreak}
                    unit={t('patterns.days')}
                />
                <MetricCard
                    icon="⚡"
                    label="Motion Level"
                    value={motionIntensity}
                    unit="%"
                />
                <MetricCard
                    icon="📊"
                    label="Tasks Today"
                    value={metrics.todayTasksCompleted}
                />
            </motion.div>

            {/* Activity visualizations */}
            <div className="grid gap-4 md:grid-cols-2 mb-6">
                <ActivityHeatmap />
                <WeeklyActivity />
            </div>

            {/* Current state */}
            <div className="glass rounded-xl p-5">
                <h4 className="text-sm font-medium text-persona-text opacity-70 mb-4">
                    Current State
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                        <div className="text-lg font-bold text-persona-primary">
                            {metrics.inactivityMinutes}
                        </div>
                        <div className="text-xs opacity-50 text-persona-text">Inactivity (min)</div>
                    </div>
                    <div className="text-center">
                        <div className="text-lg font-bold text-persona-primary">
                            {metrics.clicksPerMinute.toFixed(1)}
                        </div>
                        <div className="text-xs opacity-50 text-persona-text">Clicks/min</div>
                    </div>
                    <div className="text-center">
                        <div className="text-lg font-bold text-persona-primary capitalize">
                            {layoutDensity}
                        </div>
                        <div className="text-xs opacity-50 text-persona-text">Layout Density</div>
                    </div>
                    <div className="text-center">
                        <div className="text-lg font-bold text-persona-primary">
                            {metrics.totalTasksCreated}
                        </div>
                        <div className="text-xs opacity-50 text-persona-text">Total Tasks</div>
                    </div>
                </div>
            </div>

            {/* Empty state */}
            {metrics.totalTasksCreated === 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-8 mt-6"
                >
                    <div className="text-4xl mb-4">📈</div>
                    <p className="opacity-60 text-persona-text">
                        {t('patterns.noData')}
                    </p>
                </motion.div>
            )}
        </div>
    )
}
