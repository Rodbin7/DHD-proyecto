import React from 'react';

interface StepperProps {
    currentStep: number;
}

export const Stepper = ({ currentStep }: StepperProps) => {
    const steps = [
        { id: 1, label: 'Recolección', icon: 'inventory' },
        { id: 2, label: 'Preparacion', icon: 'precision_manufacturing' },
        { id: 4, label: 'Conversión', icon: 'local_fire_department' },
        { id: 5, label: 'Impacto', icon: 'monitoring' },
    ];

    return (
        <div className="w-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50 px-2 lg:px-8 py-4 lg:py-7">
            <div className="max-w-4xl mx-auto flex justify-between items-center relative">
                {/* Línea de fondo */}
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 dark:bg-slate-800 -translate-y-1/2"></div>

                {/* Línea de progreso activa */}
                <div
                    className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 transition-all duration-500"
                    style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((step) => {
                    const isActive = step.id <= currentStep;
                    const isCurrent = step.id === currentStep;

                    return (
                        <div key={step.id} className="relative flex flex-col items-center">
                            <div
                                className={`size-8 lg:size-12 rounded-full border-2 flex items-center justify-center z-10 transition-all duration-300 ${
                                    isActive ? 'bg-primary border-primary shadow-lg shadow-primary/20' : 'bg-slate-800 border-slate-600'
                                } ${isCurrent ? 'scale-110' : ''}`}
                            >
                                <span className={`material-symbols-outlined text-sm lg:text-xl font-black ${
                                    isActive ? 'text-slate-900' : 'text-slate-500'
                                }`}>
                                    {step.icon}
                                </span>
                            </div>

                            <span className={`text-[8px] lg:text-[10px] font-black uppercase tracking-widest mt-2 transition-colors ${
                                isActive ? 'text-primary' : 'text-slate-500'
                            }`}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
