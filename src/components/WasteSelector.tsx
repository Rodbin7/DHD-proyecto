import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useSimulatorStore, BIOMASS_DATA } from '../store/useSimulatorStore';

// Mapear IDs a imágenes locales en public/
const LOCAL_IMAGES: Record<string, string> = {
    oficina: '/papel-oficina.jpg',
    carton: '/carton-corrugado.jpg',
    periodico: '/papel-periodico.avif',
    plastificado: '/papel-plastificado.jpg'
};

// Generar lista de materiales a nivel de módulo
const materials = Object.keys(BIOMASS_DATA).map(id => ({
    id,
    label: BIOMASS_DATA[id].nombre,
    img: LOCAL_IMAGES[id] || `https://picsum.photos/seed/${id}/400/400`
}));

export const WasteSelector = () => {
    const { handleAddMaterial, setIsDraggingOver } = useSimulatorStore();
    const [draggingId, setDraggingId] = useState<string | null>(null);
    const [droppingId, setDroppingId] = useState<string | null>(null);
    const siloRect = useRef<DOMRect | null>(null);

    const onDragStart = (id: string) => {
        document.body.style.overflow = 'hidden';
        const containers = document.querySelectorAll('#biomass-silo');
        let visibleContainer: Element | null = null;
        containers.forEach((c: Element) => {
            if ((c as HTMLElement).offsetParent !== null) visibleContainer = c;
        });
        if (visibleContainer) siloRect.current = visibleContainer.getBoundingClientRect();
        setDraggingId(id);
    };

    const onDrag = (_: unknown, info: { point: { x: number; y: number } }) => {
        if (!siloRect.current) return;
        const rect = siloRect.current;
        const { x, y } = info.point;
        const isOverNow = x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
        if (useSimulatorStore.getState().isDraggingOver !== isOverNow) {
            setIsDraggingOver(isOverNow);
        }
    };

    const onDragEnd = (id: string, info: { point: { x: number; y: number } }) => {
        setIsDraggingOver(false);
        if (siloRect.current) {
            const rect = siloRect.current;
            const { x, y } = info.point;
            if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) {
                setDroppingId(id);
                handleAddMaterial(id);
                setTimeout(() => {
                    setDroppingId(null);
                }, 300);
            }
        }
        siloRect.current = null;
        setDraggingId(null);
        document.body.style.overflow = '';
    };

    return (
        <div className="grid grid-cols-2 lg:grid-cols-2 gap-4 p-4 lg:p-8 relative">
            {materials.map((mat) => {
                const isDragging = draggingId === mat.id;
                const isDropping = droppingId === mat.id;

                return (
                    <div key={mat.id} className="relative aspect-square">
                        <div className="absolute inset-0 rounded-2xl lg:rounded-3xl overflow-hidden bg-slate-200 dark:bg-slate-900 border-2 border-slate-300/20 dark:border-white/5 opacity-50 shadow-inner">
                            <div 
                                className="absolute inset-0 bg-cover bg-center grayscale opacity-20"
                                style={{ backgroundImage: `url(${mat.img})` }}
                            ></div>
                        </div>

                        <motion.div
                            drag
                            dragSnapToOrigin={!isDropping}
                            dragMomentum={false}
                            onDragStart={() => onDragStart(mat.id)}
                            onDrag={onDrag}
                            onDragEnd={(_, info) => onDragEnd(mat.id, info)}
                            whileDrag={{ 
                                scale: 1.05, 
                                boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
                                zIndex: 100 
                            }}
                            animate={{ 
                                opacity: isDropping ? 0 : 1,
                                scale: isDropping ? 0.5 : 1,
                                filter: isDropping ? 'blur(10px)' : 'blur(0px)',
                                zIndex: isDragging ? 100 : 20
                            }}
                            className="touch-none absolute inset-0 rounded-2xl lg:rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing border-2 border-transparent bg-white dark:bg-slate-900 shadow-lg"
                        >
                            <div 
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out hover:scale-110"
                                style={{ backgroundImage: `url(${mat.img})` }}
                            ></div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none"></div>
                            <div className="absolute bottom-3 left-3 right-3 lg:bottom-4 lg:left-4 lg:right-4 flex justify-between items-end pointer-events-none">
                                <div className="flex flex-col">
                                    <span className="text-[9px] lg:text-[10px] font-black uppercase text-primary tracking-widest leading-none mb-1 drop-shadow-md">Recurso Bio</span>
                                    <span className="text-white font-black text-sm lg:text-lg tracking-tight leading-none uppercase drop-shadow-lg">{mat.label}</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Botón + solo en móvil */}
                        <button
                            onClick={() => handleAddMaterial(mat.id)}
                            className="lg:hidden absolute top-2 right-2 z-30 size-8 rounded-full bg-primary/80 hover:bg-primary text-slate-900 font-black text-lg flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95"
                            title="Añadir al silo"
                        >
                            +
                        </button>
                    </div>
                );
            })}
        </div>
    );
};
