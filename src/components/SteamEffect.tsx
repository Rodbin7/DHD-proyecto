import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useSimulatorStore } from '../store/useSimulatorStore';

export const SteamEffect = () => {
    const { humedadPromedio, isDrying } = useSimulatorStore();
    
    // Generamos 20 partículas fijas pero su comportamiento es dinámico
    const particles = useMemo(() => [...Array(20)], []);

    if (!isDrying) return null;

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
            {particles.map((_, i) => (
                <motion.div
                    key={i}
                    initial={{ 
                        x: `${Math.random() * 100}%`, 
                        y: "100%", 
                        opacity: 0,
                        scale: Math.random() * 2 + 1 
                    }}
                    animate={{ 
                        y: "-20%", 
                        opacity: [0, 0.4, 0], // Opacidad basada en humedad
                        transition: {
                            duration: Math.max(1, 4 - (humedadPromedio / 10)), // Más rápido si hay más humedad
                            repeat: Infinity,
                            delay: Math.random() * 5
                        }
                    }}
                    className="absolute bottom-0 w-8 h-8 bg-white/20 blur-xl rounded-full"
                />
            ))}
        </div>
    );
};