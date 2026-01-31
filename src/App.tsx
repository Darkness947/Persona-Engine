import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useUIStore, usePersonaStore } from '@/store'
import { useRuleEngine } from '@/engine'
import { Dashboard } from '@/components/Dashboard'
import { Goals } from '@/components/Goals'
import { Todos } from '@/components/Todos'
import { PersonaInsights } from '@/components/PersonaInsights'
import { BehaviorPatterns } from '@/components/BehaviorPatterns'
import { Settings } from '@/components/Settings'
import { PersonaSelector } from '@/components/PersonaCard'
import { createPersonaTransitionVariants } from '@/motion'
import { personas } from '@/personas/types'

function Sidebar() {
    const { t } = useTranslation()
    const { activeView, setActiveView, sidebarOpen, toggleSidebar, setShowPersonaSelector } = useUIStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    const navItems = [
        { id: 'dashboard' as const, icon: '🏠', label: t('nav.dashboard') },
        { id: 'goals' as const, icon: '🎯', label: t('nav.goals') },
        { id: 'todos' as const, icon: '✅', label: t('nav.todos') },
        { id: 'insights' as const, icon: '🧠', label: t('nav.insights') },
        { id: 'patterns' as const, icon: '📊', label: t('nav.patterns') },
        { id: 'settings' as const, icon: '⚙️', label: t('nav.settings') },
    ]

    return (
        <motion.aside
            initial={false}
            animate={{ width: sidebarOpen ? 240 : 72 }}
            className="h-screen bg-persona-surface border-r border-white/5 flex flex-col sticky top-0"
        >
            {/* Logo */}
            <div className="p-4 border-b border-white/5">
                <motion.div
                    onClick={() => setShowPersonaSelector(true)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-3 cursor-pointer"
                >
                    <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shadow-neon"
                        style={{ backgroundColor: persona.theme.primary, color: persona.theme.bg }}
                    >
                        ⚡
                    </div>
                    <AnimatePresence>
                        {sidebarOpen && (
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -10 }}
                            >
                                <div className="font-bold text-persona-primary text-sm">{t('app.title')}</div>
                                <div className="text-xs opacity-50 text-persona-text">{t(`personas.${activePersona}.name`)}</div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-3 space-y-1">
                {navItems.map((item) => (
                    <motion.button
                        key={item.id}
                        onClick={() => setActiveView(item.id)}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`
              w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-colors
              ${activeView === item.id
                                ? 'bg-persona-primary/20 text-persona-primary'
                                : 'text-persona-text hover:bg-white/5'
                            }
            `}
                    >
                        <span className="text-xl w-6 text-center">{item.icon}</span>
                        <AnimatePresence>
                            {sidebarOpen && (
                                <motion.span
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    className="text-sm font-medium"
                                >
                                    {item.label}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </motion.button>
                ))}
            </nav>

            {/* Toggle button */}
            <div className="p-3 border-t border-white/5">
                <button
                    onClick={toggleSidebar}
                    className="w-full p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-persona-text"
                >
                    <motion.span
                        animate={{ rotate: sidebarOpen ? 0 : 180 }}
                        className="inline-block"
                    >
                        ◀
                    </motion.span>
                </button>
            </div>
        </motion.aside>
    )
}

function MainContent() {
    const { activeView, motionIntensity } = useUIStore()
    const { isTransitioning } = usePersonaStore()
    const transitionVariants = createPersonaTransitionVariants(motionIntensity)

    const views = {
        dashboard: Dashboard,
        goals: Goals,
        todos: Todos,
        insights: PersonaInsights,
        patterns: BehaviorPatterns,
        settings: Settings,
    }

    const CurrentView = views[activeView]

    return (
        <main className="flex-1 min-h-screen overflow-y-auto">
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeView}
                    variants={transitionVariants}
                    initial="hidden"
                    animate={isTransitioning ? "hidden" : "visible"}
                    exit="exit"
                    className="min-h-full"
                >
                    <CurrentView />
                </motion.div>
            </AnimatePresence>
        </main>
    )
}

export default function App() {
    const { showPersonaSelector } = useUIStore()

    // Initialize the rule engine
    useRuleEngine()

    return (
        <div className="flex bg-persona-bg min-h-screen">
            <Sidebar />
            <MainContent />

            {/* Persona selector modal */}
            <AnimatePresence>
                {showPersonaSelector && <PersonaSelector />}
            </AnimatePresence>
        </div>
    )
}
