import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Zap, TrendingUp, Activity, Clock, AlertCircle, CheckCircle } from 'lucide-react';
import { ElementData } from './SolarInfographic';

interface InfoPanelProps {
  element: ElementData | null;
  onClose: () => void;
}

/**
 * Panel lateral educativo con información detallada del elemento seleccionado
 * Estilo claro y amigable para infografía educativa
 */
export function InfoPanel({ element, onClose }: InfoPanelProps) {
  if (!element) return null;

  // Generar datos históricos simulados
  const generateHistoricalData = () => {
    return Array.from({ length: 12 }, (_, i) => ({
      hour: `${i + 8}:00`,
      value: element.kwh * (0.7 + Math.random() * 0.6),
    }));
  };

  const historicalData = generateHistoricalData();

  // Colores según tipo
  const getThemeColor = () => {
    switch (element.type) {
      case 'solar':
        return { primary: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-400', accent: 'bg-amber-500' };
      case 'panel':
        return { primary: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-400', accent: 'bg-blue-500' };
      case 'inverter':
        return { primary: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-400', accent: 'bg-cyan-500' };
      case 'consumption':
        return { primary: 'text-green-600', bg: 'bg-green-50', border: 'border-green-400', accent: 'bg-green-500' };
      case 'monitoring':
        return { primary: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-400', accent: 'bg-purple-500' };
      default:
        return { primary: 'text-gray-600', bg: 'bg-gray-50', border: 'border-gray-400', accent: 'bg-gray-500' };
    }
  };

  const theme = getThemeColor();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: 400, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 400, opacity: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 h-full w-[400px] bg-white border-l-4 border-gray-300 shadow-2xl z-50 overflow-y-auto"
      >
        {/* Encabezado */}
        <div className={`p-6 border-b-2 ${theme.border} ${theme.bg}`}>
          <div className="flex items-start justify-between">
            <div>
              <h2 className={`text-2xl font-bold ${theme.primary} mb-1`}>
                {element.name}
              </h2>
              <p className="text-sm text-gray-600 capitalize font-medium">{element.type}</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-800 transition-colors p-2 hover:bg-gray-200 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Estado */}
          <div className="mt-4 flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                element.status === 'active'
                  ? 'bg-green-500'
                  : element.status === 'warning'
                  ? 'bg-yellow-500'
                  : 'bg-gray-400'
              } animate-pulse`}
            ></div>
            <span className="text-sm text-gray-700 font-medium">
              {element.status === 'active'
                ? 'Sistema Operativo'
                : element.status === 'warning'
                ? 'Advertencia'
                : 'En Espera'}
            </span>
            {element.status === 'active' && <CheckCircle className="w-4 h-4 text-green-500" />}
            {element.status === 'warning' && <AlertCircle className="w-4 h-4 text-yellow-500" />}
          </div>
        </div>

        {/* Métricas principales */}
        <div className="p-6 space-y-4">
          {/* Energía actual */}
          {element.type !== 'solar' && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className={`p-4 rounded-xl ${theme.bg} border-2 ${theme.border} shadow-sm`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Zap className={`w-5 h-5 ${theme.primary}`} />
                <span className="text-sm text-gray-600 font-medium">
                  {element.type === 'panel' || element.type === 'inverter' ? 'Energía Generada' : 'Consumo Energético'}
                </span>
              </div>
              <div className={`text-4xl font-bold ${theme.primary}`}>
                {element.kwh.toFixed(2)} kWh
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span>+{(Math.random() * 5 + 2).toFixed(1)}% vs hora anterior</span>
              </div>
            </motion.div>
          )}

          {/* Eficiencia (si existe) */}
          {element.efficiency !== undefined && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={`p-4 rounded-xl ${theme.bg} border-2 ${theme.border} shadow-sm`}
            >
              <div className="flex items-center gap-3 mb-2">
                <Activity className={`w-5 h-5 ${theme.primary}`} />
                <span className="text-sm text-gray-600 font-medium">Eficiencia del Sistema</span>
              </div>
              <div className={`text-4xl font-bold ${theme.primary}`}>
                {element.efficiency}%
              </div>
              {/* Barra de progreso */}
              <div className="mt-3 h-3 bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${element.efficiency}%` }}
                  transition={{ duration: 1, delay: 0.3 }}
                  className={`h-full ${theme.accent}`}
                ></motion.div>
              </div>
              <div className="mt-2 text-xs text-gray-600">
                {element.efficiency > 90 ? '✅ Excelente rendimiento' : 
                 element.efficiency > 75 ? '👍 Buen rendimiento' : 
                 '⚠️ Revisar sistema'}
              </div>
            </motion.div>
          )}

          {/* Temperatura (si existe) */}
          {element.temperature !== undefined && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.25 }}
              className={`p-4 rounded-xl bg-orange-50 border-2 border-orange-400 shadow-sm`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xl">🌡️</span>
                <span className="text-sm text-gray-600 font-medium">Temperatura del Panel</span>
              </div>
              <div className={`text-4xl font-bold text-orange-600`}>
                {element.temperature}°C
              </div>
              <div className="mt-2 text-xs text-gray-600">
                {element.temperature < 45 ? '✅ Temperatura óptima' : 
                 element.temperature < 65 ? '⚠️ Temperatura elevada' : 
                 '🔥 Temperatura crítica'}
              </div>
            </motion.div>
          )}

          {/* Tipo de carga (si existe) */}
          {element.loadType && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.27 }}
              className={`p-4 rounded-xl ${
                element.loadType === 'critical' 
                  ? 'bg-red-50 border-red-400' 
                  : 'bg-blue-50 border-blue-400'
              } border-2 shadow-sm`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-xl">⚠️</span>
                  <span className="text-sm text-gray-600 font-medium">Tipo de Carga</span>
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  element.loadType === 'critical' 
                    ? 'bg-red-200 text-red-800' 
                    : 'bg-blue-200 text-blue-800'
                }`}>
                  {element.loadType === 'critical' ? 'CRÍTICA' : 'NO CRÍTICA'}
                </span>
              </div>
              <p className="mt-2 text-xs text-gray-600">
                {element.loadType === 'critical' 
                  ? 'Esta área requiere suministro eléctrico continuo e ininterrumpido para operaciones esenciales.'
                  : 'Esta área puede tolerar breves interrupciones sin afectar operaciones críticas.'}
              </p>
            </motion.div>
          )}

          {/* Estadísticas adicionales */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-2 gap-3"
          >
            <div className="p-3 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
              <div className="text-xs text-gray-500 mb-1">📈 Pico Hoy</div>
              <div className="text-lg font-bold text-gray-800">
                {(element.kwh * 1.3).toFixed(1)} kWh
              </div>
            </div>
            <div className="p-3 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
              <div className="text-xs text-gray-500 mb-1">📊 Promedio</div>
              <div className="text-lg font-bold text-gray-800">
                {(element.kwh * 0.85).toFixed(1)} kWh
              </div>
            </div>
            <div className="p-3 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
              <div className="text-xs text-gray-500 mb-1">📉 Mínimo</div>
              <div className="text-lg font-bold text-gray-800">
                {(element.kwh * 0.4).toFixed(1)} kWh
              </div>
            </div>
            <div className="p-3 bg-white border-2 border-gray-200 rounded-xl shadow-sm">
              <div className="text-xs text-gray-500 mb-1">🔋 Total Día</div>
              <div className="text-lg font-bold text-gray-800">
                {(element.kwh * 12).toFixed(0)} kWh
              </div>
            </div>
          </motion.div>

          {/* Gráfico de tendencia simple */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="p-4 bg-white border-2 border-gray-200 rounded-xl shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-gray-600" />
              <span className="text-sm text-gray-600 font-medium">Tendencia del Día</span>
            </div>
            <div className="flex items-end justify-between h-32 gap-1">
              {historicalData.map((data, index) => {
                const maxValue = Math.max(...historicalData.map(d => d.value));
                const height = (data.value / maxValue) * 100;
                return (
                  <motion.div
                    key={index}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 0.5, delay: 0.5 + index * 0.05 }}
                    className={`flex-1 rounded-t relative group ${
                      index === historicalData.length - 1
                        ? theme.accent
                        : 'bg-gray-300'
                    }`}
                  >
                    {/* Tooltip en hover */}
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-xs p-2 rounded whitespace-nowrap pointer-events-none z-10">
                      {data.hour}
                      <br />
                      {data.value.toFixed(1)} kWh
                    </div>
                  </motion.div>
                );
              })}
            </div>
            <div className="flex justify-between mt-2 text-xs text-gray-500">
              <span>8:00</span>
              <span>14:00</span>
              <span>20:00</span>
            </div>
          </motion.div>

          {/* Información educativa adicional */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="p-4 bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-200 rounded-xl shadow-sm"
          >
            <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span>💡</span> Información Educativa
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              {element.type === 'solar' && (
                <>
                  <p>• La radiación solar promedio es de 1000 W/m²</p>
                  <p>• El sol es una fuente de energía inagotable</p>
                  <p>• No genera emisiones contaminantes</p>
                </>
              )}
              {element.type === 'panel' && (
                <>
                  <p>• Módulos fotovoltaicos de silicio cristalino</p>
                  <p>• Vida útil aproximada: 25-30 años</p>
                  <p>• Eficiencia típica: 15-22%</p>
                  <p>• Genera corriente continua (DC)</p>
                </>
              )}
              {element.type === 'inverter' && (
                <>
                  <p>• Convierte DC en AC a 220V/60Hz</p>
                  <p>• Eficiencia de conversión: 92-98%</p>
                  <p>• Protección contra sobretensión</p>
                  <p>• Sincronización con la red</p>
                </>
              )}
              {element.type === 'consumption' && (
                <>
                  <p>• Equipos médicos: {Math.floor(5 + Math.random() * 15)} activos</p>
                  <p>• Iluminación LED de bajo consumo</p>
                  <p>• Sistemas HVAC eficientes</p>
                  <p>• Monitoreo continuo de consumo</p>
                </>
              )}
              {element.type === 'monitoring' && (
                <>
                  <p>• Actualización de datos en tiempo real</p>
                  <p>• Alertas automáticas de anomalías</p>
                  <p>• Historial de rendimiento</p>
                  <p>• Reportes de eficiencia</p>
                </>
              )}
            </div>
          </motion.div>

          {/* Alertas (si hay) */}
          {element.status === 'warning' && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="p-4 bg-yellow-50 border-2 border-yellow-400 rounded-xl shadow-sm"
            >
              <h3 className="text-sm font-semibold text-yellow-800 mb-2 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                Advertencias
              </h3>
              <ul className="space-y-1 text-xs text-yellow-700">
                <li>• Eficiencia por debajo del promedio esperado</li>
                <li>• Se recomienda revisión de conexiones</li>
                <li>• Verificar limpieza de paneles</li>
              </ul>
            </motion.div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}