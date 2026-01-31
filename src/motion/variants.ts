import { Variants, Transition } from 'framer-motion'

// Get motion intensity-adjusted duration
const getDuration = (base: number, intensity: number): number => {
    if (intensity <= 30) return base * 0.5 // Subtle
    if (intensity >= 70) return base * 1.2 // Intense
    return base // Balanced
}

// Standard easing curves
export const easings = {
    smooth: [0.4, 0, 0.2, 1],
    bounce: [0.68, -0.55, 0.265, 1.55],
    snap: [0.5, 1.5, 0.8, 1],
    gentle: [0.25, 0.1, 0.25, 1],
} as const

// Create variants based on motion intensity
export const createFadeInVariants = (intensity: number = 70): Variants => ({
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { duration: getDuration(0.3, intensity), ease: easings.smooth },
    },
    exit: {
        opacity: 0,
        transition: { duration: getDuration(0.2, intensity) },
    },
})

export const createSlideUpVariants = (intensity: number = 70): Variants => ({
    hidden: { opacity: 0, y: intensity > 50 ? 30 : 15 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: getDuration(0.4, intensity), ease: easings.smooth },
    },
    exit: {
        opacity: 0,
        y: -10,
        transition: { duration: getDuration(0.2, intensity) },
    },
})

export const createScaleInVariants = (intensity: number = 70): Variants => ({
    hidden: { opacity: 0, scale: intensity > 50 ? 0.85 : 0.95 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: getDuration(0.3, intensity),
            ease: intensity > 70 ? easings.bounce : easings.smooth
        },
    },
    exit: {
        opacity: 0,
        scale: 0.95,
        transition: { duration: getDuration(0.2, intensity) },
    },
})

// Persona transition - cinematic "world change" effect
export const createPersonaTransitionVariants = (intensity: number = 70): Variants => ({
    hidden: {
        opacity: 0,
        scale: intensity > 70 ? 0.8 : 0.9,
        filter: 'blur(10px) saturate(0)',
    },
    visible: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px) saturate(1)',
        transition: {
            duration: intensity > 70 ? 0.8 : 0.5,
            ease: easings.smooth,
        },
    },
    exit: {
        opacity: 0,
        scale: intensity > 70 ? 1.1 : 1.05,
        filter: 'blur(10px) saturate(2)',
        transition: {
            duration: intensity > 70 ? 0.5 : 0.3,
            ease: easings.smooth,
        },
    },
})

// Stagger children animation
export const staggerContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
        },
    },
}

export const staggerItemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: easings.smooth },
    },
}

// Glow pulse animation for neon elements
export const glowVariants = (color: string): Variants => ({
    idle: {
        boxShadow: `0 0 5px ${color}, 0 0 10px ${color}`,
    },
    hover: {
        boxShadow: `0 0 15px ${color}, 0 0 30px ${color}, 0 0 45px ${color}`,
        transition: { duration: 0.3 },
    },
    pulse: {
        boxShadow: [
            `0 0 5px ${color}, 0 0 10px ${color}`,
            `0 0 15px ${color}, 0 0 30px ${color}`,
            `0 0 5px ${color}, 0 0 10px ${color}`,
        ],
        transition: {
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
        },
    },
})

// Card hover effect
export const cardHoverVariants: Variants = {
    idle: { scale: 1, y: 0 },
    hover: {
        scale: 1.02,
        y: -5,
        transition: { duration: 0.2, ease: easings.snap },
    },
    tap: { scale: 0.98 },
}

// Language switch transition
export const languageSwitchVariants: Variants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
}

// Create a spring transition
export const createSpringTransition = (intensity: number = 70): Transition => ({
    type: 'spring',
    stiffness: intensity > 70 ? 400 : 300,
    damping: intensity > 70 ? 25 : 30,
})

// Drag reorder animation
export const dragItemVariants: Variants = {
    initial: { scale: 1 },
    dragging: {
        scale: 1.05,
        boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
        cursor: 'grabbing',
    },
    overlay: {
        scale: 1.05,
        boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
    },
}

// Progress bar animation
export const progressVariants = {
    initial: { scaleX: 0 },
    animate: (progress: number) => ({
        scaleX: progress / 100,
        transition: { duration: 0.8, ease: easings.smooth },
    }),
}
