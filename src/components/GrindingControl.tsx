import React from 'react';
import { motion } from 'framer-motion';
import { useSimulatorStore } from '../store/useSimulatorStore';

export const GrindingControl = () => {
    // Extraemos granulometria para el estado visual y eficiencia para la barra
    const { eficienciaTrituracion, granulometria, setGranulometria } = useSimulatorStore();

    const options = [
        { 
            id: 'grande', 
            label: 'Trozos Grandes', 
            desc: 'Ideal para calderas industriales. 50-100mm.',
            efficiency: 0.85 
        },
        { 
            id: 'media', 
            label: 'Tiras Medias', 
            desc: 'Equilibrio perfecto para pellets de calidad. 10-30mm.',
            efficiency: 0.94 
        },
        { 
            id: 'fina', 
            label: 'Polvo Fino', 
            desc: 'Uso para briquetas y compostaje. < 5mm.',
            efficiency: 1.05 
        },
    ] as const;

    return (
        <div className="flex flex-col gap-4 w-full">
            <h3 className="text-xl font-bold tracking-tight mb-2 flex items-center gap-2 text-white italic">
                <span className="material-symbols-outlined text-primary">tune</span>
                Selector de Granulometría
            </h3>
            
            <div className="flex flex-col gap-4">
                {options.map((opt) => (
                    <motion.div
                        key={opt.id}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setGranulometria(opt.id)}
                        className={`relative p-6 rounded-[2rem] border-2 transition-all cursor-pointer ${
                            granulometria === opt.id 
                            ? 'border-primary bg-primary/10 shadow-[0_0_20px_rgba(var(--primary-rgb),0.1)]' 
                            : 'border-white/5 bg-slate-900/50 hover:border-primary/30'
                        }`}
                    >
                        <div className="flex justify-between items-start">
                            <div className="space-y-1">
                                <h4 className={`text-lg font-black uppercase italic ${granulometria === opt.id ? 'text-primary' : 'text-slate-200'}`}>
                                    {opt.label}
                                </h4>
                                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                                    {opt.desc}
                                </p>
                            </div>
                            
                            {/* Checkmark animado */}
                            <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                                granulometria === opt.id ? 'border-primary bg-primary text-slate-950' : 'border-white/10'
                            }`}>
                                {granulometria === opt.id && (
                                    <span className="material-symbols-outlined text-sm font-black">check</span>
                                )}
                            </div>
                        </div>

                        {/* Badge de Eficiencia */}
                        {opt.id !== 'grande' && (
                            <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/20">
                                <span className="material-symbols-outlined text-[10px] text-primary">bolt</span>
                                <span className="text-[10px] font-black text-primary uppercase tracking-widest">
                                    Mejora de área superficial
                                </span>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>

            {/* Panel de Rendimiento Mecánico */}
            <div className="mt-4 p-6 rounded-[2rem] bg-slate-950/50 border border-white/5 backdrop-blur-xl">
                <div className="flex justify-between items-end mb-4">
                    <div>
                        <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">
                            Eficiencia de Molienda
                        </h3>
                        <p className="text-4xl font-black text-white italic">
                            {(eficienciaTrituracion * 100).toFixed(0)}
                            <span className="text-lg text-primary not-italic ml-1">%</span>
                        </p>
                    </div>
                    <div className="text-right">
                        <span className="text-[10px] font-bold text-slate-600 uppercase">Estado</span>
                        <p className="text-xs font-black text-primary uppercase tracking-widest">Óptimo</p>
                    </div>
                </div>
                
                {/* Barra de Progreso */}
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden p-[2px] border border-white/10">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(eficienciaTrituracion / 1.05) * 100}%` }}
                        transition={{ type: "spring", stiffness: 50 }}
                        className="bg-gradient-to-r from-primary/50 to-primary h-full rounded-full relative"
                    >
                        <div className="absolute top-0 right-0 h-full w-4 bg-white/20 blur-sm" />
                    </motion.div>
                </div>
            </div>
        </div>
    );
};