import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { PersonaId, personas, Persona } from '@/personas/types'

interface PersonaState {
    activePersona: PersonaId
    previousPersona: PersonaId | null
    isTransitioning: boolean

    // Actions
    setPersona: (id: PersonaId) => void
    startTransition: () => void
    endTransition: () => void
    getActivePersona: () => Persona
}

export const usePersonaStore = create<PersonaState>()(
    persist(
        (set, get) => ({
            activePersona: 'developer',
            previousPersona: null,
            isTransitioning: false,

            setPersona: (id: PersonaId) => {
                const current = get().activePersona
                if (current !== id) {
                    set({
                        previousPersona: current,
                        activePersona: id,
                    })
                    // Apply persona data attribute for CSS theming
                    document.documentElement.setAttribute('data-persona', id)
                }
            },

            startTransition: () => set({ isTransitioning: true }),
            endTransition: () => set({ isTransitioning: false }),

            getActivePersona: () => {
                return personas[get().activePersona]
            },
        }),
        {
            name: 'persona-engine-persona',
            partialize: (state) => ({ activePersona: state.activePersona }),
            onRehydrateStorage: () => (state) => {
                // Apply stored persona on load
                if (state?.activePersona) {
                    document.documentElement.setAttribute('data-persona', state.activePersona)
                }
            },
        }
    )
)
