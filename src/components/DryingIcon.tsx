import { memo, motion } from 'framer-motion';
import { useSimulatorStore } from '../store/useSimulatorStore';

export const DryingIcon = memo(() => {
  const isDrying = useSimulatorStore((state) => state.isDrying);
  
  return (
    <motion.div 
      animate={isDrying ? { scale: [1, 1.05, 1] } : undefined}
      transition={isDrying ? { repeat: Infinity, duration: 4 } : {}}
      className="bg-orange-500/10 backdrop-blur-xl border border-orange-500/30 p-8 rounded-[2rem] inline-block mb-6 shadow-2xl"
    >
      <span className="material-symbols-outlined text-6xl text-orange-500 font-black">
        thermostat
      </span>
    </motion.div>
  );
});