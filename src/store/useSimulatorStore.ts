import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

// 1. Datos Maestros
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

export const REACTOR_DATA = {
    combustion: { nombre: 'Combustión Directa', ef: 0.80, co2Multiplier: 1.0, color: '#f97316' },
    gasificacion: { nombre: 'Gasificación Plasma', ef: 0.92, co2Multiplier: 0.4, color: '#0ea5e9' },
    pirolisis: { nombre: 'Pirólisis Rápida', ef: 0.75, co2Multiplier: 0.1, color: '#8b5cf6' }
};

interface SimulatorState {
    // CAPA 1
    inventario: Record<string, number>;
    masaTotal: number;
    mjBase: number;
    pureza: number;
    humedadBase: number;
    co2Evitado: number;
    tipoSeleccionado: string; // Material activo seleccionado

    // CAPA 2: PREPARACIÓN (Física unificada)
    granulometria: 'grande' | 'media' | 'fina';
    eficienciaTrituracion: number;
    temperaturaSecado: number;
    tiempoSecado: number;
    humedadFinal: number;
    mjPreparado: number;
    isDrying: boolean;

    // CAPA 3
    metodoConversion: 'combustion' | 'gasificacion' | 'pirolisis';
    eficienciaReactor: number;
    mjNetoFinal: number;
    mjTotal: number; // Alias para mjNetoFinal

    // UI
    errorCritico: string | null;
    isDraggingOver: boolean;
    equivalencias: { cafe: number; led: number; };
    configuracionFase2Completa: boolean;
    hasSelectedGranulometria: boolean;
    hasSelectedTemperatura: boolean;
    hasSelectedTiempo: boolean;
    mostrarReporteFase3: boolean;
    isConverting: boolean;
    conversionCompleta: boolean;

    // Acciones
    handleAddMaterial: (id: string) => void;
    removeMaterial: (id: string) => void;
    setGranulometria: (tipo: 'grande' | 'media' | 'fina') => void;
    setTemperatura: (temp: number) => void;
    setTiempo: (t: number) => void;
    setMetodoConversion: (metodo: 'combustion' | 'gasificacion' | 'pirolisis') => void;
    ejecutarSecado: () => void;
    setIsDraggingOver: (val: boolean) => void;
    setConfiguracionFase2Completa: (completa: boolean) => void;
    setMostrarReporte: (val: boolean) => void;
    setConverting: (val: boolean) => void;
    setConversionCompleta: (val: boolean) => void;
    reset: () => void;
}

// Lógica de Cálculo Centralizada
const calcularTodaLaCadena = (inv: any, efTrituracion: number, humFinal: number, metodo: 'combustion' | 'gasificacion' | 'pirolisis') => {
    let masaTotal = 0, mjBase = 0, co2Base = 0, purezaAcum = 0, humAcum = 0;

    Object.entries(inv).forEach(([key, cant]: [string, any]) => {
        const data = BIOMASS_DATA[key as keyof typeof BIOMASS_DATA];
        masaTotal += cant;
        mjBase += cant * data.pci_seco;
        co2Base += cant * data.co2Factor;
        purezaAcum += cant * data.pureza;
        humAcum += cant * data.humedad;
    });

    const hBase = masaTotal > 0 ? humAcum / masaTotal : 0;
    const reactor = REACTOR_DATA[metodo];

    const factorSecado = hBase > 0 ? (1 - (humFinal / 100)) / (1 - (hBase / 100)) : 1;
    const mjPreparado = mjBase * efTrituracion * factorSecado;

    const mjNetoFinal = mjPreparado * reactor.ef;
    const co2Evitado = co2Base * (2 - reactor.co2Multiplier);

    return {
        masaTotal: Number(masaTotal.toFixed(2)),
        mjBase: Number(mjBase.toFixed(2)),
        pureza: masaTotal > 0 ? Math.round(purezaAcum / masaTotal) : 0,
        humedadBase: Number(hBase.toFixed(1)),
        mjPreparado: Number(mjPreparado.toFixed(2)),
        mjNetoFinal: Number(mjNetoFinal.toFixed(2)),
        mjTotal: Number(mjNetoFinal.toFixed(2)), // Alias
        co2Evitado: Number(co2Evitado.toFixed(2)),
        equivalencias: {
            cafe: Math.floor(mjNetoFinal / 0.1),
            led: Math.floor(mjNetoFinal / 0.036)
        }
    };
};

const initialState: any = {
    inventario: { oficina: 0, carton: 0, periodico: 0, plastificado: 0 },
    masaTotal: 0,
    mjBase: 0,
    pureza: 0,
    humedadBase: 0,
    granulometria: 'grande',
    eficienciaTrituracion: 0.85,
    temperaturaSecado: 25,
    tiempoSecado: 15,
    humedadFinal: 10,
    mjPreparado: 0,
    metodoConversion: 'combustion',
    eficienciaReactor: 0.85,
    mjNetoFinal: 0,
    mjTotal: 0, // Alias
    isDrying: false,
    errorCritico: null,
    isDraggingOver: false,
    equivalencias: { cafe: 0, led: 0 },
    configuracionFase2Completa: false,
    hasSelectedGranulometria: false,
    hasSelectedTemperatura: false,
    hasSelectedTiempo: false,
    mostrarReporteFase3: false,
    isConverting: false,
    conversionCompleta: false,
    tipoSeleccionado: 'oficina', // Material activo
};

export const useSimulatorStore = create<SimulatorState>()(
    persist(
        (set, get) => ({
            ...initialState,

            handleAddMaterial: (id) => {
                const material = BIOMASS_DATA[id as keyof typeof BIOMASS_DATA];
                const nuevoInv = { ...get().inventario, [id]: get().inventario[id] + 2.5 };
                if (id === 'plastificado' && material.warning) set({ errorCritico: material.warning });
                set({
                    inventario: nuevoInv,
                    configuracionFase2Completa: false, // Resetear al añadir material
                    ...calcularTodaLaCadena(nuevoInv, get().eficienciaTrituracion, get().humedadFinal, get().metodoConversion)
                });
            },

            removeMaterial: (id) => {
                const nuevoInv = { ...get().inventario, [id]: Math.max(0, get().inventario[id] - 2.5) };
                const nuevoError = id === 'plastificado' && nuevoInv[id] === 0 ? null : get().errorCritico;
                set({
                    inventario: nuevoInv,
                    errorCritico: nuevoError,
                    configuracionFase2Completa: false, // Resetear al quitar material
                    ...calcularTodaLaCadena(nuevoInv, get().eficienciaTrituracion, get().humedadFinal, get().metodoConversion)
                });
            },

            setGranulometria: (tipo) => {
                const eficiencias = { grande: 0.85, media: 0.94, fina: 1.05 };
                const e = eficiencias[tipo];
                const { metodoConversion } = get();
                
                set({
                    granulometria: tipo,
                    tipoSeleccionado: tipo, // Guardar el tipo seleccionado
                    eficienciaTrituracion: e,
                    hasSelectedGranulometria: true,
                    configuracionFase2Completa: get().hasSelectedTemperatura && get().hasSelectedTiempo,
                    ...calcularTodaLaCadena(get().inventario, e, get().humedadFinal, metodoConversion)
                });
            },

            setMetodoConversion: (metodo) => {
                set({
                    metodoConversion: metodo,
                    ...calcularTodaLaCadena(get().inventario, get().eficienciaTrituracion, get().humedadFinal, metodo)
                });
            },

            setTemperatura: (temp) => {
                set({ temperaturaSecado: temp, hasSelectedTemperatura: true });
                get().ejecutarSecado();
            },

            setTiempo: (t) => {
                set({ tiempoSecado: t, hasSelectedTiempo: true });
                get().ejecutarSecado();
            },

            ejecutarSecado: () => {
                const { temperaturaSecado, tiempoSecado, humedadBase, eficienciaTrituracion, metodoConversion } = get();
                
                const factorCalor = (temperaturaSecado * tiempoSecado) / 3000;
                const nuevaHumedad = humedadBase * Math.exp(-factorCalor);
                
                const hFinal = humedadBase > 0 ? Math.max(2, nuevaHumedad) : 0;
                
                set({
                    humedadFinal: Number(hFinal.toFixed(1)),
                    isDrying: temperaturaSecado > 25,
                    configuracionFase2Completa: temperaturaSecado > 25 && eficienciaTrituracion >= 0.85,
                    ...calcularTodaLaCadena(get().inventario, eficienciaTrituracion, hFinal, metodoConversion)
                });
            },

            setIsDraggingOver: (val) => set({ isDraggingOver: val }),
            setConfiguracionFase2Completa: (completa) => set({ configuracionFase2Completa: completa }),
            setMostrarReporte: (val) => set({ mostrarReporteFase3: val }),
            setConverting: (val) => set({ isConverting: val }),
            setConversionCompleta: (val) => set({ conversionCompleta: val }),
            reset: () => set({
    ...initialState,
    pureza: 0, // Limpiar pureza también
    errorCritico: null,
    tipoSeleccionado: 'oficina', // Resetear tipo seleccionado
    hasSelectedGranulometria: false,
    hasSelectedTemperatura: false,
    hasSelectedTiempo: false,
}),
        }),
        {
            name: 'biocalculator-storage',
            storage: createJSONStorage(() => sessionStorage),
        }
    )
);