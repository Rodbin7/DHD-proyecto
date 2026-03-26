import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSimulatorStore, BIOMASS_DATA } from '../store/useSimulatorStore';

interface StatsProps {
    phase: 1 | 2 | 3 | 4;
}


export const StatsDisplay = ({ phase }: StatsProps) => {
    const { masaTotal, inventario, removeMaterial, pureza, mjNetoFinal } = useSimulatorStore();

    // Filtramos solo los materiales que tienen cantidad > 0
    const loadedMaterials = Object.entries(inventario).filter(([, cantidad]) => cantidad > 0);
    
    return (
        <div className="space-y-6">
            <h5 className="text-[10px] font-black uppercase text-slate-500 tracking-widest border-b border-white/10 pb-2">
                Manifiesto de Carga y Energía
            </h5>

            {masaTotal === 0 ? (
                <div className="text-center py-10 border-2 border-dashed border-white/5 rounded-2xl">
                    <p className="text-sm font-bold text-slate-600">Silo vacío</p>
                    <p className="text-xs text-slate-700">Arrastra materiales para iniciar la simulación.</p>
                </div>
            ) : (
                <>
                    {/* Grid de KPIs Principales */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                            <p className="text-[8px] font-black text-primary uppercase">Energía Neta (PCIw)</p>
                            <p className="text-xl font-black text-white">
                                {mjNetoFinal.toFixed(2)} <span className="text-[10px] text-slate-500">MJ</span>
                            </p>
                        </div>
                        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
                            <p className="text-[8px] font-black text-primary uppercase">Pureza Lote</p>
                            <p className={`text-xl font-black ${pureza < 60 ? 'text-red-500' : 'text-white'}`}>
                                {pureza.toFixed(1)}%
                            </p>
                        </div>
                    </div>

                    {/* Desglose de Mezcla con Barras de Progreso */}
                    <div className="space-y-3">
                        <p className="text-[10px] font-black text-slate-500 uppercase italic">Composición de la Mezcla:</p>
                        <AnimatePresence mode='popLayout'>
                            {loadedMaterials.map(([id, cantidad]) => (
                                <motion.div 
                                    key={id}
                                    layout
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="space-y-1 group"
                                >
                                    <div className="flex justify-between items-end">
                                        <span className="text-[10px] font-bold text-white uppercase italic">
                                            {BIOMASS_DATA[id as keyof typeof BIOMASS_DATA].nombre}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <span className="text-[10px] font-black text-slate-400">
                                                {cantidad.toFixed(1)} kg
                                            </span>
                                            <button 
                                                onClick={() => removeMaterial(id)}
                                                className="opacity-0 group-hover:opacity-100 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-1.5 rounded transition-all text-[10px] font-bold"
                                            >
                                                QUITAR
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                 <motion.div 
                                     initial={{ width: 0 }}
                                     animate={{ width: `${masaTotal > 0 ? (cantidad / masaTotal) * 100 : 0}%` }}
                                     transition={{ type: "spring", stiffness: 50, damping: 15 }}
                                     className={`h-full ${id === 'plastificado' ? 'bg-red-500' : 'bg-primary'}`}
                                 />
                                        </div>
                                        <span className="text-[10px] font-black text-primary w-8 text-right">
                                            {Math.round((cantidad / masaTotal) * 100)}%
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Resumen Total de Carga */}
                    <div className="mt-6 pt-4 border-t border-primary/20 flex justify-between items-center text-right">
                        <div className="text-left">
                            <p className="text-[10px] font-black uppercase text-slate-500">Estado del Silo:</p>
                            <p className="text-xs font-bold text-primary italic">Operativo</p>
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase text-primary">Masa Total:</p>
                            <p className="text-3xl font-black text-white">{masaTotal.toFixed(1)} <span className="text-sm text-slate-500">kg</span></p>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};