import { Variants, Transition } from "framer-motion";

// Framer Motion için varsayılan geçiş nesnesi
const defaultTransition: Transition = {
    duration: 0.6,
    // "easeOut" yerine Bezier eğrisi tanımlıyoruz, bu TS uyumluluğunu artırır.
    ease: [0.42, 0, 0.58, 1] // Custom ease-out
};

export const fadeInUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: defaultTransition
    }
};

export const staggerContainer: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15, // Hafif hızlandırdık
            delayChildren: 0.1
        }
    }
};

export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
        opacity: 1,
        scale: 1,
        transition: {
            duration: 0.5,
            ease: defaultTransition.ease
        }
    }
};