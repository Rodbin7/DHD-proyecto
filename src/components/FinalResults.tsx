import React from 'react';
import { motion } from 'framer-motion';
import { useSimulatorStore, REACTOR_DATA } from '../store/useSimulatorStore';

export const FinalResults = () => {
    const { 
        mjBase, 
        mjNetoFinal, 
        co2Evitado, 
        equivalencias, 
        pureza, 
        masaTotal,
        metodoConversion,
        humedadBase,
        humedadFinal
    } = useSimulatorStore();

    const reactor = REACTOR_DATA[metodoConversion];
    const incremento = (((mjNetoFinal / mjBase) - 1) * 100).toFixed(1);
    const esPositivo = mjNetoFinal > mjBase;

    return (
        <div className="space-y-10">
            {/* 1. TARJETAS DE INDICADORES CLAVE (KPIs) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Energía Final Generada */}
                <div className="bg-slate-900 border-2 border-primary/20 p-6 rounded-[2rem] relative overflow-hidden group">
                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-2">Energía Neta Lograda</p>
                    <h3 className="text-5xl font-black text-white italic">{mjNetoFinal.toFixed(0)} <span className="text-xl not-italic text-slate-500">MJ</span></h3>
                    <div className={`mt-4 text-[10px] font-bold ${esPositivo ? 'text-green-400' : 'text-red-400'}`}>
                        {esPositivo ? '▲' : '▼'} {incremento}% vs. Potencial Bruto
                    </div>
                </div>

                {/* Impacto de Carbono */}
                <div className="bg-slate-900 border-2 border-sky-500/20 p-6 rounded-[2rem] relative overflow-hidden">
                    <p className="text-[10px] font-black text-sky-400 uppercase tracking-[0.2em] mb-2">Huella de Carbono Evitada</p>
                    <h3 className="text-5xl font-black text-white italic">{co2Evitado} <span className="text-xl not-italic text-slate-500">kg/CO2</span></h3>
                    <p className="text-[9px] text-slate-500 mt-4 uppercase font-bold text-sky-400/60">Tecnología: {reactor.nombre}</p>
                </div>

                {/* Pureza del Proceso */}
                <div className="bg-slate-900 border-2 border-purple-500/20 p-6 rounded-[2rem] relative overflow-hidden">
                    <p className="text-[10px] font-black text-purple-400 uppercase tracking-[0.2em] mb-2">Índice de Sostenibilidad</p>
                    <h3 className="text-5xl font-black text-white italic">{pureza}<span className="text-xl not-italic text-slate-500">%</span></h3>
                    <div className="w-full bg-white/5 h-1.5 rounded-full mt-4">
                        <div className="bg-purple-500 h-full rounded-full" style={{ width: `${pureza}%` }}></div>
                    </div>
                </div>
            </div>

            {/* 2. EL "VIAJE" DE LA BIOMASA (Comparativa Técnica) */}
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
                <h4 className="text-center text-[11px] font-black uppercase tracking-[0.4em] text-slate-500 mb-8">Auditoría del Proceso de Conversión</h4>
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    <div className="text-center">
                        <p className="text-[9px] font-bold text-slate-500 uppercase">Masa Procesada</p>
                        <p className="text-xl font-black text-white">{masaTotal} kg</p>
                    </div>
                    <div className="text-center">
                        <p className="text-[9px] font-bold text-slate-500 uppercase">Humedad Eliminada</p>
                        <p className="text-xl font-black text-primary">-{ (humedadBase - humedadFinal).toFixed(1) }%</p>
                    </div>
                    <div className="text-center">
                        <p className="text-[9px] font-bold text-slate-500 uppercase">Eficiencia Reactor</p>
                        <p className="text-xl font-black text-white">{reactor.ef * 100}%</p>
                    </div>
                    <div className="text-center">
                        <p className="text-[9px] font-bold text-slate-500 uppercase">Potencial Teórico</p>
                        <p className="text-xl font-black text-slate-400">{mjBase.toFixed(0)} MJ</p>
                    </div>
                </div>
            </div>

            {/* 3. EQUIVALENCIAS HUMANIZADAS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-orange-500/10 to-transparent p-6 rounded-3xl border border-orange-500/10 flex items-center gap-6">
                    <span className="material-symbols-outlined text-5xl text-orange-500">coffee</span>
                    <div>
                        <p className="text-3xl font-black text-white">{equivalencias.cafe.toLocaleString()}</p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tazas de café calentadas</p>
                    </div>
                </div>
                <div className="bg-gradient-to-br from-yellow-500/10 to-transparent p-6 rounded-3xl border border-yellow-500/10 flex items-center gap-6">
                    <span className="material-symbols-outlined text-5xl text-yellow-500">wb_incandescent</span>
                    <div>
                        <p className="text-3xl font-black text-white">{equivalencias.led.toLocaleString()}h</p>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Horas de iluminación LED (10W)</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
