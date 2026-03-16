import React, { useState, useEffect } from 'react';
import { SolarInfographic, ElementData } from './components/SolarInfographic';
import { InfoPanel } from './components/InfoPanel';
import { motion } from 'motion/react';
import { Sun, Info } from 'lucide-react';

/**
 * Aplicación principal de Infografía del Ecosistema Solar
 * 
 * Infografía educativa e interactiva que muestra:
 * - Diagrama ilustrado del ecosistema solar de una clínica
 * - Flujos de energía animados desde el sol hasta las áreas de consumo
 * - Flujos de datos hacia el panel de monitoreo
 * - Tooltips educativos al hacer hover
 * - Panel lateral con información detallada al hacer clic
 * - Actualización automática de datos cada 3 segundos
 * - Estilo claro, vectorial y amigable
 */
export default function App() {
  // Estado para los datos del sistema
  const [solarData, setSolarData] = useState<ElementData[]>([
    {
      id: 'sun',
      name: 'Sol',
      type: 'solar',
      kwh: 0,
      status: 'active',
    },
    {
      id: 'panels',
      name: 'Paneles Solares',
      type: 'panel',
      kwh: 48.3,
      efficiency: 89,
      temperature: 42,
      status: 'active',
    },
    {
      id: 'inverter',
      name: 'Inversor',
      type: 'inverter',
      kwh: 45.8,
      efficiency: 95,
      status: 'active',
    },
    {
      id: 'urgencias',
      name: 'Urgencias',
      type: 'consumption',
      kwh: 18.2,
      loadType: 'critical',
      status: 'active',
    },
    {
      id: 'laboratorio',
      name: 'Laboratorio',
      type: 'consumption',
      kwh: 13.5,
      loadType: 'non-critical',
      status: 'active',
    },
    {
      id: 'administracion',
      name: 'Administración',
      type: 'consumption',
      kwh: 7.8,
      loadType: 'non-critical',
      status: 'active',
    },
    {
      id: 'consultorios',
      name: 'Consultorios',
      type: 'consumption',
      kwh: 16.3,
      loadType: 'non-critical',
      status: 'active',
    },
    {
      id: 'monitoring',
      name: 'Panel de Monitoreo',
      type: 'monitoring',
      kwh: 0.5,
      status: 'active',
    },
  ]);

  // Estado para el elemento seleccionado (panel lateral)
  const [selectedElement, setSelectedElement] = useState<ElementData | null>(null);

  // Estado para mostrar/ocultar información
  const [showInfo, setShowInfo] = useState(true);

  /**
   * Efecto para simular actualización de datos en tiempo real
   * Se ejecuta cada 3 segundos y actualiza los valores de forma realista
   */
  useEffect(() => {
    const interval = setInterval(() => {
      setSolarData(prevData => 
        prevData.map(element => {
          // Generar variación aleatoria según el tipo de elemento
          let variation = 0;
          
          switch (element.type) {
            case 'panel':
              // Los paneles varían según la radiación solar
              variation = (Math.random() - 0.5) * 4;
              break;
            case 'inverter':
              // El inversor sigue a los paneles con pequeña pérdida
              variation = (Math.random() - 0.5) * 3.5;
              break;
            case 'consumption':
              // Las áreas de consumo varían moderadamente
              variation = (Math.random() - 0.5) * 2.5;
              break;
            case 'monitoring':
              // El sistema de monitoreo consume poco
              variation = (Math.random() - 0.5) * 0.1;
              break;
            default:
              variation = 0;
          }

          const newKwh = Math.max(0.1, element.kwh + variation);
          
          // Actualizar eficiencia si existe
          let newEfficiency = element.efficiency;
          if (element.efficiency !== undefined) {
            const efficiencyChange = (Math.random() - 0.5) * 1.5;
            newEfficiency = Math.min(100, Math.max(75, element.efficiency + efficiencyChange));
          }

          // Actualizar temperatura si existe
          let newTemperature = element.temperature;
          if (element.temperature !== undefined) {
            const tempChange = (Math.random() - 0.5) * 2;
            newTemperature = Math.min(70, Math.max(25, element.temperature + tempChange));
          }

          // Determinar estado basado en eficiencia o temperatura
          let newStatus = element.status;
          if (element.efficiency !== undefined) {
            if (newEfficiency < 80) {
              newStatus = 'warning';
            } else {
              newStatus = 'active';
            }
          }

          return {
            ...element,
            kwh: parseFloat(newKwh.toFixed(1)),
            efficiency: newEfficiency !== undefined ? parseFloat(newEfficiency.toFixed(0)) : undefined,
            temperature: newTemperature !== undefined ? parseFloat(newTemperature.toFixed(1)) : undefined,
            status: newStatus,
          };
        })
      );

      // Actualizar elemento seleccionado si existe
      if (selectedElement) {
        setSolarData(currentData => {
          const updated = currentData.find(e => e.id === selectedElement.id);
          if (updated) {
            setSelectedElement(updated);
          }
          return currentData;
        });
      }
    }, 3000); // Actualizar cada 3 segundos

    return () => clearInterval(interval);
  }, [selectedElement]);

  // Handler para click en elementos del diagrama
  const handleElementClick = (element: ElementData) => {
    setSelectedElement(element);
  };

  // Handler para cerrar el panel de información
  const handleClosePanel = () => {
    setSelectedElement(null);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-sky-50 to-blue-100 overflow-hidden flex flex-col">
      {/* Header educativo */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: 'spring', damping: 20 }}
        className="bg-white border-b-4 border-blue-400 shadow-lg"
      >
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl shadow-md">
                <Sun className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Ecosistema Solar de la Clínica
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Infografía Interactiva Educativa - Sistema de Energía Renovable
                </p>
              </div>
            </div>

            {/* Controles */}
            <div className="flex items-center gap-3">
              {/* Indicador de actualización */}
              <motion.div
                className="flex items-center gap-2 px-4 py-2 bg-green-100 border-2 border-green-400 rounded-lg shadow-sm"
                animate={{
                  scale: [1, 1.02, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              >
                <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs font-semibold text-green-700">Datos en Vivo</span>
              </motion.div>

              {/* Botón de información */}
              <button
                onClick={() => setShowInfo(!showInfo)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all shadow-sm ${
                  showInfo
                    ? 'bg-blue-500 text-white'
                    : 'bg-white border-2 border-blue-400 text-blue-600 hover:bg-blue-50'
                }`}
              >
                <Info className="w-5 h-5" />
                <span className="text-sm font-semibold">Instrucciones</span>
              </button>

              {/* Estadística rápida */}
              <div className="hidden md:flex items-center gap-3 px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 border-2 border-amber-400 rounded-lg shadow-sm">
                <div className="text-2xl">⚡</div>
                <div>
                  <div className="text-xs text-amber-700 font-medium">Generación Actual</div>
                  <div className="text-base font-bold text-amber-800">
                    {solarData.find(e => e.id === 'panels')?.kwh.toFixed(1)} kWh
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Contenido principal - Infografía */}
      <div className="flex-1 relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full h-full"
        >
          <SolarInfographic
            solarData={solarData}
            onElementClick={handleElementClick}
          />
        </motion.div>

        {/* Panel lateral de información */}
        {selectedElement && (
          <InfoPanel
            element={selectedElement}
            onClose={handleClosePanel}
          />
        )}

        {/* Panel de instrucciones */}
        {showInfo && (
          <motion.div
            initial={{ opacity: 0, x: -300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -300 }}
            transition={{ type: 'spring', damping: 20 }}
            className="absolute left-4 top-4 bg-white border-2 border-blue-400 rounded-xl shadow-xl p-4 max-w-xs"
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold text-blue-700 flex items-center gap-2">
                <Info className="w-5 h-5" />
                Cómo Usar
              </h3>
              <button
                onClick={() => setShowInfo(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start gap-2">
                <span className="text-xl">👆</span>
                <p><strong>Hover:</strong> Pasa el cursor sobre cualquier elemento para ver información rápida</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-xl">👉</span>
                <p><strong>Click:</strong> Haz clic en un elemento para ver detalles completos</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-xl">🔄</span>
                <p><strong>Actualización:</strong> Los datos se actualizan automáticamente cada 3 segundos</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-xl">📊</span>
                <p><strong>Animaciones:</strong> Observa cómo fluye la energía desde el sol hasta las áreas de consumo</p>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Footer educativo */}
      <motion.footer
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, type: 'spring', damping: 20 }}
        className="bg-white border-t-4 border-green-400 px-6 py-3 shadow-lg"
      >
        <div className="flex items-center justify-center gap-8 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-medium">Energía limpia y renovable</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="font-medium">Cero emisiones de CO₂</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
            <span className="font-medium">Sistema sostenible</span>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="font-bold text-gray-700">⚡ Total Consumo:</span>
            <span className="font-bold text-green-600">
              {solarData
                .filter(e => e.type === 'consumption')
                .reduce((sum, e) => sum + e.kwh, 0)
                .toFixed(1)} kWh
            </span>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
