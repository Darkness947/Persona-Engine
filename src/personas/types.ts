// Persona type definitions

export type PersonaId = 'developer' | 'gamer' | 'creative' | 'analyst'

export interface PersonaTheme {
    primary: string
    secondary: string
    accent: string
    bg: string
    surface: string
    text: string
}

export interface Persona {
    id: PersonaId
    name: string
    description: string
    greeting: string
    theme: PersonaTheme
    motionLevel: number // 0-100
    layoutDensity: 'compact' | 'balanced' | 'spacious'
    messagingTone: 'formal' | 'friendly' | 'playful' | 'analytical'
    defaultLanguage: 'en' | 'ar'
}

export const personas: Record<PersonaId, Persona> = {
    developer: {
        id: 'developer',
        name: 'Developer',
        description: 'Optimized for coding, productivity, and technical workflows',
        greeting: 'Ready to build something amazing?',
        theme: {
            primary: '#00FFFF',
            secondary: '#0A2540',
            accent: '#39FF14',
            bg: '#0D1117',
            surface: '#161B22',
            text: '#E6EDF3',
        },
        motionLevel: 50,
        layoutDensity: 'compact',
        messagingTone: 'formal',
        defaultLanguage: 'en',
    },
    gamer: {
        id: 'gamer',
        name: 'Gamer',
        description: 'Quest-style interface with achievements and rewards',
        greeting: 'Time to level up!',
        theme: {
            primary: '#FF00FF',
            secondary: '#1A0A2E',
            accent: '#FFE600',
            bg: '#0F0F1A',
            surface: '#1A1A2E',
            text: '#FFFFFF',
        },
        motionLevel: 90,
        layoutDensity: 'balanced',
        messagingTone: 'playful',
        defaultLanguage: 'en',
    },
    creative: {
        id: 'creative',
        name: 'Creative',
        description: 'Inspiring layouts for artists, writers, and designers',
        greeting: 'Let your imagination flow',
        theme: {
            primary: '#FF6B00',
            secondary: '#2D1B00',
            accent: '#FF1493',
            bg: '#1A0F0A',
            surface: '#2D1F1A',
            text: '#FFF5EB',
        },
        motionLevel: 70,
        layoutDensity: 'spacious',
        messagingTone: 'friendly',
        defaultLanguage: 'en',
    },
    analyst: {
        id: 'analyst',
        name: 'Analyst',
        description: 'Data-focused interface with metrics and insights',
        greeting: 'Numbers tell stories',
        theme: {
            primary: '#00BFFF',
            secondary: '#0A1A2D',
            accent: '#9D00FF',
            bg: '#0A0F1A',
            surface: '#141D2B',
            text: '#E0F0FF',
        },
        motionLevel: 40,
        layoutDensity: 'compact',
        messagingTone: 'analytical',
        defaultLanguage: 'en',
    },
}
