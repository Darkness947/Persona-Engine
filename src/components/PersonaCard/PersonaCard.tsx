import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { usePersonaStore, useUIStore } from '@/store'
import { personas, PersonaId } from '@/personas/types'
import { glowVariants, createScaleInVariants } from '@/motion'

interface PersonaCardProps {
    personaId: PersonaId
    isActive?: boolean
    onClick?: () => void
    showStats?: boolean
}

export function PersonaCard({ personaId, isActive = false, onClick, showStats = true }: PersonaCardProps) {
    const { t } = useTranslation()
    const persona = personas[personaId]
    const { motionIntensity } = useUIStore()
    const scaleVariants = createScaleInVariants(motionIntensity)

    return (
        <motion.div
            variants={scaleVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            whileTap="tap"
            onClick={onClick}
            className={`
        relative overflow-hidden rounded-2xl p-6 cursor-pointer
        transition-all duration-300
        ${isActive
                    ? '' // Removed ring classes, now handled by boxShadow
                    : 'opacity-80 hover:opacity-100'
                }
      `}
            style={{
                backgroundColor: persona.theme.surface,
                borderColor: persona.theme.primary,
                ['--glow-color' as string]: persona.theme.primary,
                boxShadow: isActive ? `0 0 0 2px ${persona.theme.primary}` : undefined,
            }}
        >
            {/* Glow effect for active card */}
            {isActive && (
                <motion.div
                    className="absolute inset-0 rounded-2xl"
                    variants={glowVariants(persona.theme.primary)}
                    animate="pulse"
                    style={{ zIndex: -1 }}
                />
            )}

            {/* Gradient overlay */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    background: `linear-gradient(135deg, ${persona.theme.primary}40 0%, transparent 60%)`,
                }}
            />

            {/* Content */}
            <div className="relative z-10">
                {/* Persona Icon/Avatar */}
                <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl mb-4"
                    style={{
                        backgroundColor: `${persona.theme.primary}20`,
                        border: `2px solid ${persona.theme.primary}`,
                    }}
                >
                    {personaId === 'developer' && '💻'}
                    {personaId === 'gamer' && '🎮'}
                    {personaId === 'creative' && '🎨'}
                    {personaId === 'analyst' && '📊'}
                </div>

                {/* Name & Description */}
                <h3
                    className="text-xl font-bold mb-2"
                    style={{ color: persona.theme.primary }}
                >
                    {t(`personas.${personaId}.name`)}
                </h3>
                <p
                    className="text-sm opacity-80 mb-4"
                    style={{ color: persona.theme.text }}
                >
                    {t(`personas.${personaId}.description`)}
                </p>

                {/* Stats */}
                {showStats && (
                    <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-white/10">
                        <div className="text-center">
                            <div
                                className="text-lg font-bold"
                                style={{ color: persona.theme.accent }}
                            >
                                {persona.motionLevel}%
                            </div>
                            <div className="text-xs opacity-60" style={{ color: persona.theme.text }}>
                                Motion
                            </div>
                        </div>
                        <div className="text-center">
                            <div
                                className="text-lg font-bold"
                                style={{ color: persona.theme.accent }}
                            >
                                {persona.layoutDensity}
                            </div>
                            <div className="text-xs opacity-60" style={{ color: persona.theme.text }}>
                                Density
                            </div>
                        </div>
                    </div>
                )}

                {/* Active indicator */}
                {isActive && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-4 right-4 w-3 h-3 rounded-full"
                        style={{ backgroundColor: persona.theme.accent }}
                    />
                )}
            </div>
        </motion.div>
    )
}

export function PersonaSelector() {
    const { t } = useTranslation()
    const { activePersona, setPersona, startTransition, endTransition } = usePersonaStore()
    const { setShowPersonaSelector } = useUIStore()
    const { motionIntensity } = useUIStore()

    const handleSelectPersona = (id: PersonaId) => {
        if (id !== activePersona) {
            startTransition()
            setTimeout(() => {
                setPersona(id)
                setTimeout(() => {
                    endTransition()
                    setShowPersonaSelector(false)
                }, 300)
            }, 200)
        } else {
            setShowPersonaSelector(false)
        }
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setShowPersonaSelector(false)}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: motionIntensity > 50 ? 0.4 : 0.2 }}
                className="bg-persona-surface rounded-3xl p-8 max-w-4xl w-full max-h-[90vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <h2 className="text-2xl font-bold text-persona-primary text-center mb-8 text-glow">
                    {t('personas.title')}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {(Object.keys(personas) as PersonaId[]).map((id) => (
                        <PersonaCard
                            key={id}
                            personaId={id}
                            isActive={id === activePersona}
                            onClick={() => handleSelectPersona(id)}
                        />
                    ))}
                </div>
            </motion.div>
        </motion.div>
    )
}
