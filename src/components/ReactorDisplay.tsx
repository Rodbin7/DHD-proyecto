import React from 'react';
import { motion } from 'framer-motion';
import { useSimulatorStore, REACTOR_DATA } from '../store/useSimulatorStore';

export const ReactorDisplay = () => {
    const { metodoConversion, isConverting } = useSimulatorStore();
    const reactor = REACTOR_DATA[metodoConversion];

    return (
        <div className="relative w-full aspect-square bg-slate-950 rounded-3xl border-2 border-primary/20 flex items-center justify-center overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-t from-orange-600/10 to-transparent"></div>
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-48 h-64 border-4 border-slate-700 rounded-t-full rounded-b-3xl relative flex items-end justify-center overflow-hidden bg-white/5">
                    <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: isConverting ? '80%' : '40%' }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="w-full rounded-t-full"
                        style={{
                            background: `linear-gradient(to top, ${reactor.color}, ${reactor.color}80)`,
                            boxShadow: isConverting ? `0 0 50px ${reactor.color}60` : 'none'
                        }}
                    />
                    <span className="material-symbols-outlined text-7xl text-orange-500 absolute top-1/2 -translate-y-1/2 font-black">
                        local_fire_department
                    </span>
                </div>
            </div>

            {/* Overlay de estado */}
            <div className="absolute top-8 right-8 flex flex-col items-end">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Estado Reactor</span>
                <span className={`text-sm font-black uppercase ${isConverting ? 'text-orange-500 animate-pulse' : 'text-primary'}`}>
                    {isConverting ? 'Ejecutando Reacción' : 'Listo para Ignición'}
                </span>
            </div>

            {/* Indicador de tecnología */}
            <div className="absolute bottom-8 left-8 right-8">
                <div className="text-center">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Tecnología Activa</p>
                    <p className="text-sm font-black text-white uppercase">{reactor.nombre}</p>
                    <div className="w-full bg-white/10 h-1 rounded-full mt-2">
                        <div
                            className="h-full rounded-full transition-all duration-1000"
                            style={{
                                width: `${reactor.ef * 100}%`,
                                backgroundColor: reactor.color
                            }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
