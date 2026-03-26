import React from 'react';
import { useSimulatorStore, REACTOR_DATA } from '../store/useSimulatorStore';

export const ConversionControl = () => {
    const { metodoConversion, setMetodoConversion, mjNetoFinal, equivalencias } = useSimulatorStore();

    return (
        <div className="space-y-6 w-full">
            <div className="bg-slate-900 border-2 border-white/5 p-8 rounded-3xl shadow-2xl">
                <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6">Tecnología de Conversión</h4>
                <div className="space-y-4">
                    {Object.entries(REACTOR_DATA).map(([key, data]) => (
                        <button
                            key={key}
                            onClick={() => setMetodoConversion(key as any)}
                            className={`w-full p-4 rounded-2xl border-2 transition-all text-left flex justify-between items-center ${
                                metodoConversion === key
                                ? 'border-primary bg-primary/10'
                                : 'border-white/5 bg-white/5 hover:border-white/20'
                            }`}
                        >
                            <div>
                                <p className="text-white font-black text-xs uppercase italic">{data.nombre}</p>
                                <p className="text-[10px] text-slate-500 font-bold">Eficiencia Térmica: {data.ef * 100}%</p>
                            </div>
                            <div
                                className="size-4 rounded-full"
                                style={{ backgroundColor: data.color, boxShadow: `0 0 10px ${data.color}` }}
                            />
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 border border-primary/20 shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">Energía Acumulada</p>
                    <h3 className="text-4xl font-black text-white tracking-tighter mb-4">
                        {mjNetoFinal} <span className="text-xl text-slate-400 font-bold">MJ</span>
                    </h3>

                    <div className="space-y-3 border-t border-white/5 pt-4">
                        <div className="flex items-center gap-3 text-slate-400">
                            <span className="material-symbols-outlined text-primary">coffee</span>
                            <span className="text-xs font-medium">Potencial: {equivalencias.cafe} de café</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-400">
                            <span className="material-symbols-outlined text-primary">lightbulb</span>
                            <span className="text-xs font-medium">Autonomía: {equivalencias.led} de luz LED</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
