import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useRuleStore, ActiveInsight } from '@/store'
import { usePersonaStore } from '@/store'
import { staggerContainerVariants, staggerItemVariants } from '@/motion'
import { personas } from '@/personas/types'

function InsightCard({ insight }: { insight: ActiveInsight }) {
    const { t } = useTranslation()
    const { getRuleById } = useRuleStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]
    const rule = getRuleById(insight.ruleId)

    return (
        <motion.div
            variants={staggerItemVariants}
            layout
            className="glass rounded-xl p-5 relative overflow-hidden border-l-4"
            style={{ borderColor: persona.theme.primary }}
        >
            {/* Glow effect */}
            <div
                className="absolute inset-0 opacity-10"
                style={{
                    background: `radial-gradient(circle at top left, ${persona.theme.primary}40, transparent 50%)`,
                }}
            />

            <div className="relative z-10">
                {/* Rule triggered badge */}
                <div className="flex items-center gap-2 mb-3">
                    <span
                        className="w-2 h-2 rounded-full animate-pulse"
                        style={{ backgroundColor: persona.theme.accent }}
                    />
                    <span className="text-xs font-medium text-persona-accent">
                        {t('insights.ruleTriggered')}
                    </span>
                </div>

                {/* Message */}
                <p className="text-persona-text font-medium mb-3">
                    {t(insight.messageKey)}
                </p>

                {/* Rule name */}
                {rule && (
                    <div className="flex items-center justify-between">
                        <span className="text-xs opacity-50 text-persona-text">
                            {rule.name}
                        </span>
                        <span className="text-xs opacity-30 text-persona-text">
                            {new Date(insight.timestamp).toLocaleTimeString()}
                        </span>
                    </div>
                )}
            </div>
        </motion.div>
    )
}

export function PersonaInsights() {
    const { t } = useTranslation()
    const { activeInsights, executionHistory, clearInsights } = useRuleStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    // Get recent rule activations
    const recentActivations = executionHistory
        .filter((r) => r.triggered)
        .slice(-5)
        .reverse()

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-persona-primary text-glow-sm">
                    {t('insights.title')}
                </h2>

                {activeInsights.length > 0 && (
                    <button
                        onClick={clearInsights}
                        className="text-sm text-white/50 hover:text-white/80 transition-colors"
                    >
                        Clear
                    </button>
                )}
            </div>

            {/* Insights list */}
            {activeInsights.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-12"
                >
                    <div className="text-4xl mb-4">🧠</div>
                    <p className="opacity-60 text-persona-text">
                        {t('insights.noInsights')}
                    </p>
                </motion.div>
            ) : (
                <motion.div
                    variants={staggerContainerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-4"
                >
                    <AnimatePresence>
                        {activeInsights.map((insight) => (
                            <InsightCard key={insight.id} insight={insight} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}

            {/* Rule activity log */}
            {recentActivations.length > 0 && (
                <div className="mt-8">
                    <h3 className="text-lg font-semibold text-persona-text opacity-50 mb-4">
                        Recent Rule Activity
                    </h3>
                    <div className="space-y-2">
                        {recentActivations.map((activation, i) => (
                            <motion.div
                                key={activation.ruleId + activation.timestamp}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="glass rounded-lg p-3 flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <span
                                        className="w-2 h-2 rounded-full"
                                        style={{ backgroundColor: persona.theme.primary }}
                                    />
                                    <span className="text-sm text-persona-text">{activation.ruleName}</span>
                                </div>
                                <span className="text-xs opacity-30 text-persona-text">
                                    {new Date(activation.timestamp).toLocaleTimeString()}
                                </span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            )}

            {/* Rule engine status */}
            <div className="mt-8 glass rounded-xl p-4">
                <h4 className="text-sm font-medium text-persona-text opacity-70 mb-3">
                    Rule Engine Status
                </h4>
                <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                        <div className="text-2xl font-bold text-persona-primary">
                            {executionHistory.filter((r) => r.triggered).length}
                        </div>
                        <div className="text-xs opacity-50 text-persona-text">Rules Triggered</div>
                    </div>
                    <div>
                        <div className="text-2xl font-bold text-persona-accent">
                            {activeInsights.length}
                        </div>
                        <div className="text-xs opacity-50 text-persona-text">Active Insights</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
