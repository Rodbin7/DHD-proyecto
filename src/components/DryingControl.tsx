import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSimulatorStore } from '../store/useSimulatorStore';

export const DryingControl = () => {
    const { 
        temperaturaSecado, 
        setTemperatura, 
        tiempoSecado, 
        setTiempo, 
        humedadFinal, 
        mjPreparado, 
        masaTotal 
    } = useSimulatorStore();

    const temperatures = [25, 45, 65, 85, 100];
    const times = [15, 30, 45, 60];

    // Colores para interpolación (Verde -> Rojo)
    const startColor = { r: 19, g: 236, b: 37 };   // #13ec25
    const endColor = { r: 239, g: 68, b: 68 };     // #ef4444
    
    const tempProgress = Math.max(0, Math.min(1, (temperaturaSecado - 25) / 75));
    
    const r = Math.round(startColor.r + (endColor.r - startColor.r) * tempProgress);
    const g = Math.round(startColor.g + (endColor.g - startColor.g) * tempProgress);
    const b = Math.round(startColor.b + (endColor.b - startColor.b) * tempProgress);
    
    const interpolatedColor = `rgb(${r}, ${g}, ${b})`;

    // Cálculo del Poder Calorífico promedio (MJ/kg)
    const pciPromedio = masaTotal > 0 ? (mjPreparado / masaTotal).toFixed(2) : "0.00";

    // Radio del círculo SVG para el cálculo del perímetro (2 * PI * R)
    const radius = 120;
    const circumference = 2 * Math.PI * radius;

    return (
        <div className="space-y-8 w-full max-w-md mx-auto">
            {/* --- DISPLAY CIRCULAR PRINCIPAL --- */}
            <div className="relative w-72 h-72 mx-auto group">
                <div className="w-full h-full rounded-full border-[12px] border-white/5 bg-slate-950 shadow-[0_0_60px_rgba(0,0,0,0.5)] flex items-center justify-center relative overflow-hidden">
                    
                    {/* Anillo de Progreso SVG (Fluidez máxima) */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                        <circle
                            cx="50%"
                            cy="50%"
                            r={radius}
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            className="text-white/5"
                        />
                        <motion.circle
                            cx="50%"
                            cy="50%"
                            r={radius}
                            stroke={interpolatedColor}
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={circumference}
                            initial={{ strokeDashoffset: circumference }}
                            animate={{ 
                                // El progreso depende de la temperatura actual
                                strokeDashoffset: circumference - (circumference * (temperaturaSecado - 25)) / 75 
                            }}
                            transition={{ type: "spring", stiffness: 50, damping: 15 }}
                            strokeLinecap="round"
                        />
                    </svg>

                    <div className="text-center z-20">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={temperaturaSecado}
                                initial={{ y: 20, opacity: 0, filter: 'blur(10px)' }}
                                animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                                exit={{ y: -20, opacity: 0, filter: 'blur(10px)' }}
                                className="flex flex-col items-center"
                            >
                                <span className="text-7xl font-black text-white tracking-tighter leading-none">
                                    {temperaturaSecado}
                                    <span className="text-2xl font-bold text-primary ml-1">°C</span>
                                </span>
                            </motion.div>
                        </AnimatePresence>
                        <div className="mt-2 flex flex-col items-center">
                             <div className="text-[10px] uppercase tracking-[0.4em] font-black text-slate-500">
                                Cámara Activa
                            </div>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="size-1.5 bg-orange-500 rounded-full animate-ping"></span>
                                <span className="text-[10px] font-bold text-orange-500 uppercase">Tiempo: {tiempoSecado}min</span>
                            </div>
                        </div>
                    </div>

                    {/* Efecto de Brillo de Calor (Reactivo) */}
                    <motion.div 
                        animate={{ 
                            opacity: (temperaturaSecado - 25) / 100,
                            scale: [1, 1.1, 1]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute inset-0 bg-orange-600/20 blur-[60px] pointer-events-none"
                    />
                </div>
            </div>

            {/* --- CONTROLES DE PARÁMETROS --- */}
            <div className="grid grid-cols-2 gap-6">
                {/* Selector de Temperatura */}
                <div className="space-y-3">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 text-center">Nivel Térmico</p>
                    <div className="grid grid-cols-3 gap-2">
                        {temperatures.map((temp) => (
                            <button
                                key={temp}
                                onClick={() => setTemperatura(temp)}
                                className={`py-3 rounded-xl text-[10px] font-black transition-all border-2 ${
                                    temperaturaSecado === temp 
                                    ? 'bg-primary text-slate-950 border-primary shadow-lg shadow-primary/20 scale-105' 
                                    : 'bg-slate-900 text-slate-500 border-white/5 hover:border-white/20'
                                }`}
                            >
                                {temp}°
                            </button>
                        ))}
                    </div>
                </div>

                {/* Selector de Tiempo (Novedad integrada) */}
                <div className="space-y-3">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 text-center">Residencia (Min)</p>
                    <div className="grid grid-cols-2 gap-2">
                        {times.map((t) => (
                            <button
                                key={t}
                                onClick={() => setTiempo(t)}
                                className={`py-3 rounded-xl text-[10px] font-black transition-all border-2 ${
                                    tiempoSecado === t 
                                    ? 'bg-orange-500 text-white border-orange-500 shadow-lg shadow-orange-500/20 scale-105' 
                                    : 'bg-slate-900 text-slate-500 border-white/5 hover:border-orange-500/20'
                                }`}
                            >
                                {t}m
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- STATS COMPARATIVOS --- */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-900/40 p-5 rounded-[2rem] border border-white/5 backdrop-blur-md relative overflow-hidden group">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Humedad Final</p>
                    <div className="text-3xl font-black text-white italic relative z-10">
                        {humedadFinal.toFixed(1)}
                        <span className="text-sm font-bold text-primary not-italic ml-1">%</span>
                    </div>
                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-30 transition-opacity">
                        <span className="material-symbols-outlined text-primary">opacity</span>
                    </div>
                </div>

                <div className="bg-slate-900/40 p-5 rounded-[2rem] border border-white/5 backdrop-blur-md relative overflow-hidden group border-l-primary/20">
                    <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 mb-2">Poder Calorífico</p>
                    <div className="text-3xl font-black text-white italic relative z-10">
                        {pciPromedio}
                        <span className="text-sm font-bold text-primary not-italic ml-1">MJ/kg</span>
                    </div>
                    <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-30 transition-opacity">
                        <span className="material-symbols-outlined text-primary">bolt</span>
                    </div>
                </div>
            </div>
            
            <p className="text-center text-[8px] text-slate-600 font-bold uppercase tracking-widest italic">
                * El secado industrial optimiza la entalpía neta mediante la reducción de humedad ligada.
            </p>
        </div>
    );
};