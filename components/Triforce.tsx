"use client";

import { motion } from "framer-motion";
import { useState } from "react";

/**
 * Componente Triforce: L'iconico simbolo di Zelda, rotante e interattivo.
 * Include una logica "Easter Egg" che si attiva dopo 3 clic.
 */
export default function Triforce({
    size = "md",
    animate = true,
    onEasterEgg
}: {
    size?: "sm" | "md" | "lg",
    animate?: boolean,
    onEasterEgg?: () => void
}) {
    // Stato locale per contare i clic e attivare l'Easter Egg
    const [clicks, setClicks] = useState(0);

    const handleClick = () => {
        if (!onEasterEgg) return;
        const newClicks = clicks + 1;
        setClicks(newClicks);
        
        // Attiva l'Easter Egg dopo 3 clic consecutivi
        if (newClicks >= 3) {
            onEasterEgg();
            setClicks(0);
        }
    };

    // Mappatura delle dimensioni del componente predefinite
    const sizes = {
        sm: "w-8 h-8",
        md: "w-24 h-24",
        lg: "w-48 h-48",
    };

    return (
        <motion.div
            className={`relative ${sizes[size]} flex items-center justify-center cursor-pointer`}
            // Rotazione continua lenta se 'animate' è attivo
            animate={animate ? { rotate: 360 } : {}}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            onClick={handleClick}
            whileTap={{ scale: 0.9 }} // Effetto feedback visuale al tocco
        >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]">
                {/* Triangolo Superiore (Potere) */}
                <polygon points="50,5 75,50 25,50" fill="#D4AF37" />
                {/* Triangolo Inferiore Sinistro (Saggezza) */}
                <polygon points="25,50 50,95 0,95" fill="#D4AF37" />
                {/* Triangolo Inferiore Destro (Coraggio) */}
                <polygon points="75,50 100,95 50,95" fill="#D4AF37" />
            </svg>
        </motion.div>
    );
}
