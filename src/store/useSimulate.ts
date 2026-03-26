import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// Datos de referencia para los cálculos
interface BiomassData {
    pci_seco: number;
    co2Factor: number;
    pureza: number;
    humedad: number;
    nombre: string;
    warning?: string;
}

export const BIOMASS_DATA: Record<string, BiomassData> = {
    oficina: { pci_seco: 18.5, co2Factor: 0.5, pureza: 98, humedad: 10, nombre: 'Papel de Oficina' },
    carton: { pci_seco: 17.2, co2Factor: 0.4, pureza: 92, humedad: 12, nombre: 'Cartón Corrugado' },
    periodico: { pci_seco: 16.8, co2Factor: 0.45, pureza: 85, humedad: 15, nombre: 'Periódico' },
    plastificado: { pci_seco: 22.0, co2Factor: -1.5, pureza: 30, humedad: 5, nombre: 'Papel Plastificado', warning: "¡TOXICIDAD CRÍTICA! Contiene polímeros clorados." }
};

const calcularResultados = (nuevoInventario: any) => {
    let masaTotal = 0;
    let mjTotal = 0;
    let co2Total = 0;
    let purezaAcumulada = 0;
    let humedadAcumulada = 0;

    Object.entries(nuevoInventario).forEach(([key, cantidad]: [string, any]) => {
        if (cantidad > 0) {
            const data = BIOMASS_DATA[key as keyof typeof BIOMASS_DATA];
            masaTotal += cantidad;
            mjTotal += cantidad * data.pci_seco;
            co2Total += cantidad * data.co2Factor;
            purezaAcumulada += cantidad * data.pureza;
            humedadAcumulada += cantidad * data.humedad;
        }
    });

    return {
        masaKg: Number(masaTotal.toFixed(2)),
        mjTotal: Number(mjTotal.toFixed(2)),
        co2Evitado: Number(co2Total.toFixed(2)),
        pureza: masaTotal > 0 ? Math.round(purezaAcumulada / masaTotal) : 0,
        humedadPromedio: masaTotal > 0 ? Number((humedadAcumulada / masaTotal).toFixed(1)) : 0,
        equivalencias: {
            cafe: Math.floor(mjTotal / 0.1), // Ajustar según tu métrica pedagógica
            led: Math.floor(mjTotal * 2.5)
        }
    };
};

interface Equivalencias {
    cafe: number;
    led: number;
}

interface SimulatorState {
    masaKg: number;
    pureza: number;
    humedadPromedio: number;
    inventario: {
        oficina: number;
        carton: number;
        periodico: number;
        plastificado: number;
    };
    mjTotal: number;
    mjTeoricoMax: number;
    co2Evitado: number;
    isDrying: boolean;
    errorCritico: string | null;
    isDraggingOver: boolean;
    equivalencias: Equivalencias;
    tipoSeleccionado: string;

    handleAddMaterial: (id: string) => void;
    removeMaterial: (id: string) => void;
    setIsDraggingOver: (val: boolean) => void;
    reset: () => void;
}

const initialState = {
    masaKg: 0,
    pureza: 0,
    humedadPromedio: 0,
    inventario: {
        oficina: 0,
        carton: 0,
        periodico: 0,
        plastificado: 0
    },
    mjTotal: 0,
    mjTeoricoMax: 0,
    co2Evitado: 0,
    isDraggingOver: false,
    isDrying: false,
    errorCritico: null,
    equivalencias: { cafe: 0, led: 0 },
    tipoSeleccionado: '',
};

export const useSimulatorStore = create<SimulatorState>()(
    persist(
        (set) => ({
            ...initialState,

            handleAddMaterial: (id) => set((state) => {
                if (!BIOMASS_DATA[id]) return state;

                const material = BIOMASS_DATA[id];
                const nuevoInventario = { 
                    ...state.inventario, 
                    [id]: (state.inventario[id] || 0) + 2.5 
                };

                if (id === 'plastificado') {
                    set({ errorCritico: material.warning });
                    setTimeout(() => set({ errorCritico: null }), 5000);
                }

                return {
                    ...state,
                    inventario: nuevoInventario,
                    tipoSeleccionado: id,
                    ...calcularResultados(nuevoInventario)
                };
            }),

            removeMaterial: (id) => set((state) => {
                if (!state.inventario[id] || state.inventario[id] <= 0) return state;

                const nuevoInventario = { 
                    ...state.inventario, 
                    [id]: Math.max(0, state.inventario[id] - 2.5) 
                };

                return {
                    ...state,
                    inventario: nuevoInventario,
                    ...calcularResultados(nuevoInventario)
                };
            }),

            setIsDrying: (isDrying) => set({ isDrying }),

            reset: () => set(initialState),

            setIsDraggingOver: (val) => set({ isDraggingOver: val })
        }),
        {
            name: 'biocalculator-storage',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);