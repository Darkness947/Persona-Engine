import { useTranslation } from 'react-i18next'
import { useUIStore, usePersonaStore, useBehaviorStore } from '@/store'
import { LayoutDensity } from '@/store/uiStore'
import { personas } from '@/personas/types'

export function Settings() {
    const { t, i18n } = useTranslation()
    const {
        motionIntensity,
        setMotionIntensity,
        layoutDensity,
        setLayoutDensity,
    } = useUIStore()
    const { resetMetrics } = useBehaviorStore()
    const { activePersona } = usePersonaStore()
    const persona = personas[activePersona]

    const handleLanguageChange = (lang: string) => {
        i18n.changeLanguage(lang)
    }

    const handleResetData = () => {
        if (confirm('Are you sure you want to reset all data? This cannot be undone.')) {
            resetMetrics()
            localStorage.clear()
            window.location.reload()
        }
    }

    const handleExportData = () => {
        const data = {
            behavior: localStorage.getItem('persona-engine-behavior'),
            todos: localStorage.getItem('persona-engine-todos'),
            goals: localStorage.getItem('persona-engine-goals'),
            persona: localStorage.getItem('persona-engine-persona'),
            ui: localStorage.getItem('persona-engine-ui'),
            rules: localStorage.getItem('persona-engine-rules'),
        }
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `persona-engine-backup-${new Date().toISOString().split('T')[0]}.json`
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold text-persona-primary text-glow-sm mb-6">
                {t('settings.title')}
            </h2>

            {/* Language */}
            <div className="glass rounded-xl p-5 mb-4">
                <h3 className="text-lg font-semibold text-persona-text mb-4">
                    {t('settings.language')}
                </h3>
                <div className="flex gap-3">
                    <button
                        onClick={() => handleLanguageChange('en')}
                        className={`flex-1 py-3 rounded-xl font-medium transition-all ${i18n.language === 'en'
                            ? 'ring-2'
                            : 'bg-white/5 text-persona-text hover:bg-white/10'
                            }`}
                        style={{
                            backgroundColor: i18n.language === 'en' ? persona.theme.primary : undefined,
                            color: i18n.language === 'en' ? persona.theme.bg : undefined,
                            boxShadow: i18n.language === 'en' ? `0 0 0 2px ${persona.theme.primary}` : undefined,
                        }}
                    >
                        🇺🇸 English
                    </button>
                    <button
                        onClick={() => handleLanguageChange('ar')}
                        className={`flex-1 py-3 rounded-xl font-medium transition-all ${i18n.language === 'ar'
                            ? 'ring-2'
                            : 'bg-white/5 text-persona-text hover:bg-white/10'
                            }`}
                        style={{
                            backgroundColor: i18n.language === 'ar' ? persona.theme.primary : undefined,
                            color: i18n.language === 'ar' ? persona.theme.bg : undefined,
                            boxShadow: i18n.language === 'ar' ? `0 0 0 2px ${persona.theme.primary}` : undefined,
                        }}
                    >
                        🇸🇦 العربية
                    </button>
                </div>
            </div>

            {/* Motion Intensity */}
            <div className="glass rounded-xl p-5 mb-4">
                <h3 className="text-lg font-semibold text-persona-text mb-4">
                    {t('settings.motionIntensity')}
                </h3>
                <div className="mb-4">
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={motionIntensity}
                        onChange={(e) => setMotionIntensity(Number(e.target.value))}
                        className="w-full h-2 rounded-full appearance-none cursor-pointer"
                        style={{
                            background: `linear-gradient(to right, ${persona.theme.primary} ${motionIntensity}%, rgba(255,255,255,0.1) ${motionIntensity}%)`,
                        }}
                    />
                    <div className="flex justify-between mt-2 text-sm">
                        <span className="opacity-50 text-persona-text">{t('settings.subtle')}</span>
                        <span className="font-bold text-persona-primary">{motionIntensity}%</span>
                        <span className="opacity-50 text-persona-text">{t('settings.intense')}</span>
                    </div>
                </div>
            </div>

            {/* Layout Density */}
            <div className="glass rounded-xl p-5 mb-4">
                <h3 className="text-lg font-semibold text-persona-text mb-4">
                    Layout Density
                </h3>
                <div className="flex gap-3">
                    {(['compact', 'balanced', 'spacious'] as LayoutDensity[]).map((density) => (
                        <button
                            key={density}
                            onClick={() => setLayoutDensity(density)}
                            className={`flex-1 py-3 rounded-xl font-medium capitalize transition-all ${layoutDensity === density
                                ? 'ring-2'
                                : 'bg-white/5 text-persona-text hover:bg-white/10'
                                }`}
                            style={{
                                backgroundColor: layoutDensity === density ? persona.theme.primary : undefined,
                                color: layoutDensity === density ? persona.theme.bg : undefined,
                                boxShadow: layoutDensity === density ? `0 0 0 2px ${persona.theme.primary}` : undefined,
                            }}
                        >
                            {density}
                        </button>
                    ))}
                </div>
            </div>

            {/* Data Management */}
            <div className="glass rounded-xl p-5">
                <h3 className="text-lg font-semibold text-persona-text mb-4">
                    Data Management
                </h3>
                <div className="flex gap-3">
                    <button
                        onClick={handleExportData}
                        className="flex-1 py-3 rounded-xl font-medium bg-white/5 text-persona-text hover:bg-white/10 transition-all"
                    >
                        📤 {t('settings.exportData')}
                    </button>
                    <button
                        onClick={handleResetData}
                        className="flex-1 py-3 rounded-xl font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                    >
                        🗑️ {t('settings.resetData')}
                    </button>
                </div>
            </div>
        </div>
    )
}
