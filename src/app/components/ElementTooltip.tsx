import React from 'react';
import { motion } from 'motion/react';
import { ElementData } from './SolarInfographic';

interface ElementTooltipProps {
  element: ElementData;
  x: number;
  y: number;
}

/**
 * Componente Tooltip educativo que muestra información detallada
 * al pasar el cursor sobre elementos del diagrama
 * Estilo claro y amigable para infografía educativa
 */
export function ElementTooltip({ element, x, y }: ElementTooltipProps) {
  // Obtener color según el tipo de elemento
  const getColor = () => {
    switch (element.type) {
      case 'solar':
        return 'border-amber-400 bg-amber-50';
      case 'panel':
        return 'border-blue-500 bg-blue-50';
      case 'inverter':
        return 'border-cyan-500 bg-cyan-50';
      case 'consumption':
        return 'border-green-500 bg-green-50';
      case 'monitoring':
        return 'border-purple-500 bg-purple-50';
      default:
        return 'border-gray-400 bg-gray-50';
    }
  };

  // Obtener color del texto
  const getTextColor = () => {
    switch (element.type) {
      case 'solar':
        return 'text-amber-700';
      case 'panel':
        return 'text-blue-700';
      case 'inverter':
        return 'text-cyan-700';
      case 'consumption':
        return 'text-green-700';
      case 'monitoring':
        return 'text-purple-700';
      default:
        return 'text-gray-700';
    }
  };

  // Obtener estado visual
  const getStatusColor = () => {
    switch (element.status) {
      case 'active':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'idle':
        return 'bg-gray-400';
      default:
        return 'bg-gray-400';
    }
  };

  const getStatusText = () => {
    switch (element.status) {
      case 'active':
        return 'Operativo';
      case 'warning':
        return 'Advertencia';
      case 'idle':
        return 'En espera';
      default:
        return 'Desconocido';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2 }}
      className={`fixed z-50 pointer-events-none ${getColor()} border-2 rounded-xl shadow-xl p-4 min-w-[260px]`}
      style={{
        left: `${x + 20}px`,
        top: `${y + 20}px`,
      }}
    >
      {/* Encabezado */}
      <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-300">
        <h3 className={`${getTextColor()} font-bold text-base`}>{element.name}</h3>
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${getStatusColor()} animate-pulse`}></div>
          <span className="text-xs text-gray-600">{getStatusText()}</span>
        </div>
      </div>

      {/* Información principal */}
      <div className="space-y-2">
        {/* Energía generada/consumida */}
        {element.type !== 'solar' && (
          <div className="flex justify-between items-center bg-white/70 p-2 rounded-lg">
            <span className="text-sm text-gray-600 font-medium">
              {element.type === 'panel' || element.type === 'inverter' ? '⚡ Generada:' : '🔌 Consumo:'}
            </span>
            <span className={`text-sm font-bold ${getTextColor()}`}>
              {element.kwh.toFixed(2)} kWh
            </span>
          </div>
        )}

        {/* Eficiencia (paneles e inversores) */}
        {element.efficiency !== undefined && (
          <div className="flex justify-between items-center bg-white/70 p-2 rounded-lg">
            <span className="text-sm text-gray-600 font-medium">📊 Eficiencia:</span>
            <span className={`text-sm font-bold ${getTextColor()}`}>
              {element.efficiency}%
            </span>
          </div>
        )}

        {/* Temperatura (paneles) */}
        {element.temperature !== undefined && (
          <div className="flex justify-between items-center bg-white/70 p-2 rounded-lg">
            <span className="text-sm text-gray-600 font-medium">🌡️ Temperatura:</span>
            <span className={`text-sm font-bold ${getTextColor()}`}>
              {element.temperature}°C
            </span>
          </div>
        )}

        {/* Tipo de carga (áreas de consumo) */}
        {element.loadType && (
          <div className="flex justify-between items-center bg-white/70 p-2 rounded-lg">
            <span className="text-sm text-gray-600 font-medium">⚠️ Tipo de carga:</span>
            <span className={`text-xs font-bold px-2 py-1 rounded ${
              element.loadType === 'critical' 
                ? 'bg-red-100 text-red-700' 
                : 'bg-blue-100 text-blue-700'
            }`}>
              {element.loadType === 'critical' ? 'CRÍTICA' : 'NO CRÍTICA'}
            </span>
          </div>
        )}
      </div>

      {/* Separador */}
      <div className="border-t border-gray-300 my-3"></div>

      {/* Información educativa según tipo */}
      <div className="text-xs text-gray-600 bg-white/50 p-2 rounded-lg">
        {element.type === 'solar' && (
          <p>☀️ El sol proporciona energía limpia y renovable a través de radiación solar</p>
        )}
        {element.type === 'panel' && (
          <p>🔆 Los paneles fotovoltaicos convierten la luz solar en electricidad de corriente continua (DC)</p>
        )}
        {element.type === 'inverter' && (
          <p>🔄 El inversor transforma la corriente continua (DC) en corriente alterna (AC) para uso en la clínica</p>
        )}
        {element.type === 'consumption' && (
          <p>🏥 Área operativa de la clínica que consume energía para sus actividades</p>
        )}
        {element.type === 'monitoring' && (
          <p>📊 Sistema de monitoreo que supervisa en tiempo real el funcionamiento del ecosistema solar</p>
        )}
      </div>

      {/* Indicador de clic */}
      <div className="mt-3 pt-2 border-t border-gray-300">
        <p className="text-xs text-gray-500 text-center font-medium">
          💡 Haz clic para ver información detallada
        </p>
      </div>
    </motion.div>
  );
}