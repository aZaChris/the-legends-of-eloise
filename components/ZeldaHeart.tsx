"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface ZeldaHeartProps {
    filled?: boolean; // Indica se il cuore è pieno (rosso) o vuoto (grigio)
    delay?: number;  // Ritardo iniziale per l'animazione di comparsa (effetti a catena)
}

/**
 * Componente ZeldaHeart: Visualizza un cuore stilizzato con animazioni di ingresso e pulsazione.
 * Viene utilizzato per rappresentare la "salute" o i traguardi raggiunti.
 */
export default function ZeldaHeart({ filled = false, delay = 0 }: ZeldaHeartProps) {
    return (
        <motion.div
            // Animazione di comparsa: il cuore "salta" fuori con un effetto a molla
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay, type: "spring", stiffness: 200, damping: 20 }}
            className="relative w-12 h-12 flex items-center justify-center"
        >
            {/* Icona del cuore (Lucide) con transizione di colore basata sullo stato */}
            <Heart
                size={40}
                className={`transition-colors duration-1000 ${filled ? 'fill-zelda-red text-zelda-red' : 'text-gray-600'}`}
            />
            {/* Bagliore pulsante visibile solo per i cuori pieni */}
            {filled && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: delay + 1 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                    <div className="w-8 h-8 rounded-full bg-zelda-red/20 blur-md" />
                </motion.div>
            )}
        </motion.div>
    );
}
