"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Componente ParticlesBackground: Crea un effetto di particelle dorate fluttuanti.
 * Utilizzato come layer di base per dare profondità e un tocco "magico" all'interfaccia.
 */
export default function ParticlesBackground() {
    // Stato per memorizzare le proprietà casuali di ogni particella
    const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

    useEffect(() => {
        // Genera 20 particelle con posizione, dimensione e durata dell'animazione casuali al caricamento
        const newParticles = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,      // Posizione orizzontale casuale
            y: Math.random() * 100,      // Posizione verticale casuale
            size: Math.random() * 4 + 1, // Dimensione tra 1 e 5px
            duration: Math.random() * 10 + 10, // Durata animazione tra 10 e 20s
        }));
        setParticles(newParticles);
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#0a0a0a]">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    className="absolute rounded-full bg-zelda-gold/30"
                    style={{
                        left: `${p.x}%`,
                        top: `${p.y}%`,
                        width: p.size,
                        height: p.size,
                        filter: "blur(1px)", // Effetto sfocato per dare profondità
                    }}
                    animate={{
                        // Movimento verticale oscillante e pulsazione dell'opacità
                        y: [0, -100, 0],
                        opacity: [0.2, 0.6, 0.2],
                    }}
                    transition={{
                        duration: p.duration,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />
            ))}
        </div>
    );
}
