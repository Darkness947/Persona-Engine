import { describe, it, expect, beforeEach } from 'vitest'
import { usePersonaStore } from '@/store/personaStore'
import { personas } from '@/personas/types'

describe('Persona Store', () => {
    beforeEach(() => {
        // Reset to default persona
        usePersonaStore.setState({ activePersona: 'developer', previousPersona: null, isTransitioning: false })
    })

    describe('Persona Switching', () => {
        it('should switch to a different persona', () => {
            usePersonaStore.getState().setPersona('gamer')

            expect(usePersonaStore.getState().activePersona).toBe('gamer')
            expect(usePersonaStore.getState().previousPersona).toBe('developer')
        })

        it('should not update previousPersona when switching to same persona', () => {
            usePersonaStore.getState().setPersona('developer')

            expect(usePersonaStore.getState().previousPersona).toBeNull()
        })

        it('should return correct active persona data', () => {
            usePersonaStore.getState().setPersona('creative')

            const persona = usePersonaStore.getState().getActivePersona()
            expect(persona.id).toBe('creative')
            expect(persona.theme.primary).toBe('#FF6B00')
        })
    })

    describe('Transition State', () => {
        it('should manage transition state', () => {
            usePersonaStore.getState().startTransition()
            expect(usePersonaStore.getState().isTransitioning).toBe(true)

            usePersonaStore.getState().endTransition()
            expect(usePersonaStore.getState().isTransitioning).toBe(false)
        })
    })

    describe('Persona Definitions', () => {
        it('should have all four personas defined', () => {
            expect(personas.developer).toBeDefined()
            expect(personas.gamer).toBeDefined()
            expect(personas.creative).toBeDefined()
            expect(personas.analyst).toBeDefined()
        })

        it('should have correct theme colors for each persona', () => {
            expect(personas.developer.theme.primary).toBe('#00FFFF')
            expect(personas.gamer.theme.primary).toBe('#FF00FF')
            expect(personas.creative.theme.primary).toBe('#FF6B00')
            expect(personas.analyst.theme.primary).toBe('#00BFFF')
        })

        it('should have different motion levels for each persona', () => {
            expect(personas.developer.motionLevel).toBe(50)
            expect(personas.gamer.motionLevel).toBe(90)
            expect(personas.creative.motionLevel).toBe(70)
            expect(personas.analyst.motionLevel).toBe(40)
        })
    })
})
