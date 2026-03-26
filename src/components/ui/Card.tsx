import React from 'react';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
}

export const Card = ({ children, className = '', onClick }: CardProps) => {
    const baseClasses = 'rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md p-6 transition-all';
    const clickableClasses = onClick ? 'cursor-pointer hover:border-primary/30 hover:bg-slate-900/80' : '';
    
    return (
        <div 
            className={`${baseClasses} ${clickableClasses} ${className}`}
            onClick={onClick}
        >
            {children}
        </div>
    );
};

// Componente KPI para métricas
interface KpiCardProps {
    label: string;
    value: string | number;
    unit?: string;
    variant?: 'primary' | 'warning' | 'danger';
}

export const KpiCard = ({ label, value, unit, variant = 'primary' }: KpiCardProps) => {
    const colorClasses = {
        primary: 'text-primary',
        warning: 'text-orange-500',
        danger: 'text-red-500'
    };
    
    return (
        <div className="bg-white/5 border border-white/10 p-4 rounded-2xl">
            <p className="text-[8px] font-black uppercase text-slate-400">{label}</p>
            <p className={`text-xl font-black text-white font-mono`}>
                {value} {unit && <span className="text-[10px] text-slate-400">{unit}</span>}
            </p>
        </div>
    );
};