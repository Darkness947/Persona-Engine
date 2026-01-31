import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type LayoutDensity = 'compact' | 'balanced' | 'spacious'
export type MotionLevel = 'subtle' | 'balanced' | 'intense'

interface UIState {
    motionIntensity: number // 0-100
    layoutDensity: LayoutDensity
    sidebarOpen: boolean
    activeView: 'dashboard' | 'goals' | 'todos' | 'insights' | 'patterns' | 'settings'
    showPersonaSelector: boolean
    visualStimulation: number // 0-100

    // Actions
    setMotionIntensity: (value: number) => void
    setLayoutDensity: (density: LayoutDensity) => void
    toggleSidebar: () => void
    setActiveView: (view: UIState['activeView']) => void
    setShowPersonaSelector: (show: boolean) => void
    setVisualStimulation: (value: number) => void
    getMotionLevel: () => MotionLevel
}

export const useUIStore = create<UIState>()(
    persist(
        (set, get) => ({
            motionIntensity: 70,
            layoutDensity: 'balanced',
            sidebarOpen: true,
            activeView: 'dashboard',
            showPersonaSelector: false,
            visualStimulation: 50,

            setMotionIntensity: (value: number) => {
                const clamped = Math.max(0, Math.min(100, value))
                set({ motionIntensity: clamped })
                document.documentElement.style.setProperty('--motion-intensity', String(clamped))
            },

            setLayoutDensity: (density: LayoutDensity) => {
                set({ layoutDensity: density })
                const densityValue = density === 'compact' ? 0.8 : density === 'spacious' ? 1.2 : 1
                document.documentElement.style.setProperty('--layout-density', String(densityValue))
            },

            toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

            setActiveView: (view) => set({ activeView: view }),

            setShowPersonaSelector: (show) => set({ showPersonaSelector: show }),

            setVisualStimulation: (value: number) => {
                set({ visualStimulation: Math.max(0, Math.min(100, value)) })
            },

            getMotionLevel: () => {
                const intensity = get().motionIntensity
                if (intensity <= 30) return 'subtle'
                if (intensity <= 70) return 'balanced'
                return 'intense'
            },
        }),
        {
            name: 'persona-engine-ui',
            partialize: (state) => ({
                motionIntensity: state.motionIntensity,
                layoutDensity: state.layoutDensity,
                sidebarOpen: state.sidebarOpen,
            }),
        }
    )
)
