import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSimulatorStore } from '../store/useSimulatorStore';

export const DangerBlob = () => {
    const errorCritico = useSimulatorStore(state => state.errorCritico);

    return (
        <AnimatePresence>
            {errorCritico && (
                <motion.div 
                    initial={{ scale: 0, rotate: -20 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute -top-10 -right-10 z-50 bg-red-600 text-white p-6 shadow-2xl"
                    style={{ 
                        borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                        width: '200px'
                    }}
                >
                    <div className="flex flex-col items-center text-center">
                        <span className="material-symbols-outlined text-4xl animate-bounce">warning</span>
                        <p className="text-[10px] font-black uppercase tracking-tighter mt-2">
                            {errorCritico}
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};