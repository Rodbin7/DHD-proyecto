import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSimulatorStore } from '../store/useSimulatorStore';
import { DangerBlob } from './DangerBlob';

export const BiomassContainer = () => {
    // Extraemos 'reset' del store
    const { masaTotal, pureza, isDraggingOver, reset } = useSimulatorStore();
    
    const fillPercentage = Math.min(100, (masaTotal / 40) * 100);

    return (
        <div className="relative w-full h-full flex flex-col items-center justify-center p-8 min-h-[300px]">
            <motion.div 
                layout
                id="biomass-silo"
                className={`relative w-48 h-72 lg:w-56 lg:h-80 border-4 rounded-b-[40px] rounded-t-xl overflow-hidden bg-slate-100 dark:bg-slate-950 shadow-inner z-10 transition-colors duration-500`}
                style={{
                    borderColor: isDraggingOver ? '#13ec25' : 'rgba(100, 116, 139, 0.2)',
                    boxShadow: isDraggingOver ? '0 0 60px rgba(19, 236, 37, 0.4)' : '0 10px 30px rgba(0,0,0,0.1)',
                    scale: isDraggingOver ? 1.05 : 1,
                    transition: "border-color 0.3s ease, box-shadow 0.3s ease, scale 0.3s ease"
                }}
            >
                {/* Capa de biomasa (Llenado) */}
                <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${fillPercentage}%` }}
                    className={`absolute bottom-0 left-0 w-full transition-colors duration-1000 ${
                        pureza < 50 && masaTotal > 0 ? 'bg-orange-600/60' : 'bg-primary/40'
                    }`}
                >
                    <div className={`absolute top-0 left-0 w-full h-4 -translate-y-1/2 ${
                        pureza < 50 ? 'bg-orange-500' : 'bg-primary'
                    } opacity-80 blur-sm`}></div>
                </motion.div>

                {/* Feedback "SOLTAR AQUÍ" */}
                <AnimatePresence>
                    {isDraggingOver && (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="absolute inset-0 flex items-center justify-center bg-primary/10 backdrop-blur-[2px] z-20"
                        >
                            <div className="bg-slate-900 text-primary px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-tighter shadow-[0_0_20px_rgba(19,236,37,0.4)] border-2 border-primary animate-bounce">
                                ¡SUELTA AQUÍ!
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Estado vacío y Guía visual */}
                {masaTotal === 0 && !isDraggingOver && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                        <span className="material-symbols-outlined text-6xl text-slate-300 dark:text-slate-800 mb-4 opacity-50">
                            inventory_2
                        </span>
                        <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-600 leading-tight">
                            Arrastra materiales <br/> para cargar el silo
                        </p>
                    </div>
                )}

                {/* Indicador de Nivel Flotante */}
                {masaTotal > 0 && !isDraggingOver && (
                    <div className="absolute top-4 left-0 w-full text-center z-10">
                        <span className="bg-slate-900/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-black border border-white/10 uppercase tracking-widest">
                            Nivel: {fillPercentage.toFixed(0)}%
                        </span>
                    </div>
                )}
            </motion.div>

            {/* Etiqueta del Silo y Botón de Reset */}
            <motion.div layout className="mt-8 flex flex-col items-center gap-4">
                <div className={`px-8 py-3 rounded-2xl border-2 transition-all duration-300 text-xs font-black uppercase tracking-[0.2em] shadow-lg ${
                    isDraggingOver 
                    ? 'border-primary bg-primary text-slate-900 scale-110 shadow-primary/20' 
                    : 'border-slate-700 bg-slate-800 text-slate-400'
                }`}>
                    {isDraggingOver ? 'Receptor Detectado' : 'Silo de Biomasa'}
                </div>

                {/* Botón Vaciar Silo con AnimatePresence */}
                <AnimatePresence>
                    {masaTotal > 0 && !isDraggingOver && (
                        <motion.button 
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => {
                                if(window.confirm("¿Vaciar todo el silo?")) reset();
                            }}
                            className="flex items-center gap-2 text-[10px] font-black text-red-500 hover:text-red-400 uppercase tracking-[0.15em] transition-colors py-2 px-4 rounded-xl border border-transparent hover:border-red-500/20 hover:bg-red-500/5"
                        >
                            <span className="material-symbols-outlined text-sm">delete_sweep</span>
                            Vaciar Silo
                        </motion.button>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
};