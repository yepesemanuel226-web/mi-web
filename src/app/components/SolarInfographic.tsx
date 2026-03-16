import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ElementTooltip } from './ElementTooltip';

/**
 * Tipo para los datos de cada elemento del sistema
 */
export interface ElementData {
  id: string;
  name: string;
  type: string;
  kwh: number;
  efficiency?: number;
  temperature?: number;
  status: 'active' | 'idle' | 'warning';
  loadType?: 'critical' | 'non-critical';
}

interface SolarInfographicProps {
  solarData: ElementData[];
  onElementClick: (element: ElementData) => void;
}

/**
 * Infografía educativa interactiva del ecosistema solar de una clínica
 * Estilo visual ilustrado y didáctico, con colores claros y amigables
 */
export function SolarInfographic({ solarData, onElementClick }: SolarInfographicProps) {
  const [hoveredElement, setHoveredElement] = useState<ElementData | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  // Encontrar datos de cada elemento
  const sun = solarData.find(e => e.id === 'sun')!;
  const panels = solarData.find(e => e.id === 'panels')!;
  const inverter = solarData.find(e => e.id === 'inverter')!;
  const urgencias = solarData.find(e => e.id === 'urgencias')!;
  const laboratorio = solarData.find(e => e.id === 'laboratorio')!;
  const administracion = solarData.find(e => e.id === 'administracion')!;
  const consultorios = solarData.find(e => e.id === 'consultorios')!;
  const monitoring = solarData.find(e => e.id === 'monitoring')!;

  return (
    <div className="relative w-full h-full" onMouseMove={handleMouseMove}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1400 900"
        className="bg-gradient-to-b from-sky-100 via-blue-50 to-green-50"
      >
        {/* Definiciones para gradientes y patrones */}
        <defs>
          {/* Gradiente del sol */}
          <radialGradient id="sunGradient">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>

          {/* Patrón para paneles solares */}
          <pattern id="solarPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#1e40af" opacity="0.1" />
            <rect x="1" y="1" width="18" height="18" fill="#2563eb" opacity="0.8" />
          </pattern>

          {/* Filtro de sombra suave */}
          <filter id="softShadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="2" dy="2" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.3" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Marcador de flecha para flujos */}
          <marker id="arrowEnergy" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#f59e0b" />
          </marker>

          <marker id="arrowData" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <polygon points="0 0, 10 3, 0 6" fill="#3b82f6" />
          </marker>
        </defs>

        {/* ============ SOL ILUSTRADO ============ */}
        <motion.g
          onMouseEnter={() => setHoveredElement(sun)}
          onMouseLeave={() => setHoveredElement(null)}
          onClick={() => onElementClick(sun)}
          style={{ cursor: 'pointer' }}
        >
          {/* Círculo principal del sol */}
          <motion.circle
            cx={200}
            cy={120}
            r={50}
            fill="url(#sunGradient)"
            filter="url(#softShadow)"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Rayos del sol */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <motion.line
              key={i}
              x1={200 + Math.cos((angle * Math.PI) / 180) * 60}
              y1={120 + Math.sin((angle * Math.PI) / 180) * 60}
              x2={200 + Math.cos((angle * Math.PI) / 180) * 80}
              y2={120 + Math.sin((angle * Math.PI) / 180) * 80}
              stroke="#fbbf24"
              strokeWidth="4"
              strokeLinecap="round"
              animate={{
                opacity: [0.5, 1, 0.5],
                x2: 200 + Math.cos((angle * Math.PI) / 180) * (i % 2 === 0 ? 85 : 80),
                y2: 120 + Math.sin((angle * Math.PI) / 180) * (i % 2 === 0 ? 85 : 80),
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
              }}
            />
          ))}
          
          {/* Cara sonriente del sol */}
          <circle cx={190} cy={115} r={5} fill="#d97706" />
          <circle cx={210} cy={115} r={5} fill="#d97706" />
          <path
            d="M 190 130 Q 200 140 210 130"
            stroke="#d97706"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          <text x={200} y={200} textAnchor="middle" fill="#d97706" fontSize="16" fontWeight="bold">
            RADIACIÓN SOLAR
          </text>
        </motion.g>

        {/* ============ RAYOS DE ENERGÍA HACIA PANELES ============ */}
        <EnergyRay x1={250} y1={140} x2={550} y2={280} delay={0} />
        <EnergyRay x1={230} y1={160} x2={600} y2={290} delay={0.3} />
        <EnergyRay x1={270} y1={150} x2={650} y2={285} delay={0.6} />

        {/* ============ EDIFICIO DE LA CLÍNICA ============ */}
        <g filter="url(#softShadow)">
          {/* Base del edificio */}
          <rect x={500} y={350} width={350} height={400} fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          
          {/* Líneas de pisos */}
          <line x1={500} y1={450} x2={850} y2={450} stroke="#e2e8f0" strokeWidth="2" />
          <line x1={500} y1={550} x2={850} y2={550} stroke="#e2e8f0" strokeWidth="2" />
          <line x1={500} y1={650} x2={850} y2={650} stroke="#e2e8f0" strokeWidth="2" />

          {/* Ventanas del edificio */}
          {[0, 1, 2, 3].map(row => (
            <g key={`row-${row}`}>
              {[0, 1, 2, 3, 4].map(col => (
                <rect
                  key={`window-${row}-${col}`}
                  x={520 + col * 60}
                  y={370 + row * 90}
                  width={40}
                  height={50}
                  fill="#dbeafe"
                  stroke="#3b82f6"
                  strokeWidth="2"
                  rx="3"
                />
              ))}
            </g>
          ))}

          {/* Puerta de entrada */}
          <rect x={650} y={690} width={50} height={60} fill="#1e40af" rx="5" />
          <circle cx={690} cy={720} r={3} fill="#fbbf24" />

          {/* Señalización de clínica */}
          <rect x={600} y={320} width={150} height={25} fill="#ef4444" rx="3" />
          <text x={675} y={337} textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">
            CLÍNICA
          </text>
        </g>

        {/* ============ PANELES SOLARES EN EL TECHO ============ */}
        <motion.g
          onMouseEnter={() => setHoveredElement(panels)}
          onMouseLeave={() => setHoveredElement(null)}
          onClick={() => onElementClick(panels)}
          style={{ cursor: 'pointer' }}
        >
          {/* Estructura de soporte */}
          <rect x={520} y={285} width={300} height={10} fill="#64748b" />
          
          {/* Paneles individuales */}
          {[0, 1, 2].map(i => (
            <g key={`panel-${i}`}>
              <rect
                x={530 + i * 95}
                y={260}
                width={85}
                height={40}
                fill="url(#solarPattern)"
                stroke="#1e40af"
                strokeWidth="2"
                rx="3"
                filter="url(#softShadow)"
              />
              {/* Celdas del panel */}
              {[0, 1, 2].map(cell => (
                <rect
                  key={`cell-${i}-${cell}`}
                  x={535 + i * 95 + cell * 25}
                  y={265}
                  width={20}
                  height={30}
                  fill="none"
                  stroke="#60a5fa"
                  strokeWidth="1"
                />
              ))}
              {/* Reflejo de luz */}
              <motion.rect
                x={530 + i * 95}
                y={260}
                width={20}
                height={40}
                fill="white"
                opacity={0.3}
                animate={{
                  x: [530 + i * 95, 595 + i * 95],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.5,
                  ease: "linear",
                }}
              />
            </g>
          ))}

          {/* Etiqueta */}
          <rect x={600} y={230} width={140} height={25} fill="white" stroke="#2563eb" strokeWidth="2" rx="5" />
          <text x={670} y={247} textAnchor="middle" fill="#2563eb" fontSize="13" fontWeight="bold">
            PANELES SOLARES
          </text>
        </motion.g>

        {/* ============ FLUJO DE ENERGÍA: PANELES → INVERSOR ============ */}
        <EnergyFlow
          path="M 675 300 L 675 350"
          delay={1}
          color="#f59e0b"
          marker="arrowEnergy"
        />

        {/* ============ INVERSOR ============ */}
        <motion.g
          onMouseEnter={() => setHoveredElement(inverter)}
          onMouseLeave={() => setHoveredElement(null)}
          onClick={() => onElementClick(inverter)}
          style={{ cursor: 'pointer' }}
        >
          <rect
            x={620}
            y={355}
            width={110}
            height={80}
            fill="#1e293b"
            stroke="#0ea5e9"
            strokeWidth="3"
            rx="8"
            filter="url(#softShadow)"
          />
          
          {/* Display del inversor */}
          <rect x={635} y={370} width={80} height={25} fill="#0c4a6e" rx="3" />
          <text x={675} y={387} textAnchor="middle" fill="#22d3ee" fontSize="11" fontWeight="bold">
            {inverter.kwh.toFixed(1)} kWh
          </text>

          {/* LED indicador */}
          <motion.circle
            cx={710}
            cy={375}
            r={5}
            fill="#10b981"
            animate={{
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
            }}
          />

          {/* Símbolo de conversión */}
          <text x={675} y={420} textAnchor="middle" fill="white" fontSize="12" fontWeight="bold">
            INVERSOR
          </text>
          <text x={675} y={432} textAnchor="middle" fill="#0ea5e9" fontSize="9">
            DC → AC
          </text>
        </motion.g>

        {/* ============ FLUJOS DE ENERGÍA A ÁREAS DEL HOSPITAL ============ */}
        
        {/* A Urgencias */}
        <EnergyFlow
          path="M 620 395 Q 500 395 400 480"
          delay={1.5}
          color="#ef4444"
          marker="arrowEnergy"
        />

        {/* A Laboratorio */}
        <EnergyFlow
          path="M 675 435 L 675 480"
          delay={1.7}
          color="#3b82f6"
          marker="arrowEnergy"
        />

        {/* A Administración */}
        <EnergyFlow
          path="M 730 395 Q 850 395 950 580"
          delay={1.9}
          color="#8b5cf6"
          marker="arrowEnergy"
        />

        {/* A Consultorios */}
        <EnergyFlow
          path="M 675 435 L 675 580"
          delay={2.1}
          color="#10b981"
          marker="arrowEnergy"
        />

        {/* ============ ÁREAS DEL HOSPITAL (ILUSTRADAS) ============ */}

        {/* Urgencias */}
        <HospitalArea
          x={300}
          y={480}
          data={urgencias}
          color="#ef4444"
          icon="🚑"
          onHover={setHoveredElement}
          onClick={onElementClick}
          critical
        />

        {/* Laboratorio */}
        <HospitalArea
          x={600}
          y={480}
          data={laboratorio}
          color="#3b82f6"
          icon="🔬"
          onHover={setHoveredElement}
          onClick={onElementClick}
        />

        {/* Consultorios */}
        <HospitalArea
          x={600}
          y={580}
          data={consultorios}
          color="#10b981"
          icon="👨‍⚕️"
          onHover={setHoveredElement}
          onClick={onElementClick}
        />

        {/* Administración */}
        <HospitalArea
          x={900}
          y={580}
          data={administracion}
          color="#8b5cf6"
          icon="📋"
          onHover={setHoveredElement}
          onClick={onElementClick}
        />

        {/* ============ FLUJOS DE DATOS AL PANEL DE MONITOREO ============ */}
        
        <DataFlow path="M 400 520 Q 500 700 900 750" delay={0} />
        <DataFlow path="M 650 520 Q 700 650 900 750" delay={0.3} />
        <DataFlow path="M 650 620 Q 750 680 900 750" delay={0.6} />
        <DataFlow path="M 950 620 Q 920 680 900 750" delay={0.9} />

        {/* ============ PANEL DE MONITOREO ============ */}
        <motion.g
          onMouseEnter={() => setHoveredElement(monitoring)}
          onMouseLeave={() => setHoveredElement(null)}
          onClick={() => onElementClick(monitoring)}
          style={{ cursor: 'pointer' }}
        >
          {/* Monitor de computadora */}
          <rect
            x={880}
            y={730}
            width={140}
            height={100}
            fill="#1e293b"
            stroke="#3b82f6"
            strokeWidth="3"
            rx="8"
            filter="url(#softShadow)"
          />
          
          {/* Pantalla */}
          <rect x={890} y={745} width={120} height={70} fill="#0c4a6e" rx="3" />
          
          {/* Gráficos en la pantalla */}
          <motion.path
            d="M 900 785 L 910 775 L 920 780 L 930 770 L 940 775 L 950 765 L 960 770 L 970 760 L 980 765 L 990 755 L 1000 760"
            stroke="#10b981"
            strokeWidth="2"
            fill="none"
            animate={{
              strokeDashoffset: [0, -20],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
            strokeDasharray="5,5"
          />

          {/* Indicadores */}
          <circle cx={905} cy={800} r={3} fill="#10b981" />
          <circle cx={920} cy={800} r={3} fill="#fbbf24" />
          <circle cx={935} cy={800} r={3} fill="#ef4444" />

          {/* Base del monitor */}
          <rect x={935} y={830} width={30} height={15} fill="#64748b" rx="3" />
          <rect x={920} y={845} width={60} height={5} fill="#94a3b8" rx="2" />

          {/* Etiqueta */}
          <text x={950} y={870} textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="bold">
            MONITOREO
          </text>

          {/* Persona operando */}
          <circle cx={1100} cy={780} r={20} fill="#fbbf24" />
          <path d="M 1100 800 L 1100 840" stroke="#1e293b" strokeWidth="4" />
          <path d="M 1100 815 L 1080 825" stroke="#1e293b" strokeWidth="4" />
          <path d="M 1100 815 L 1060 810" stroke="#1e293b" strokeWidth="4" />
          <path d="M 1100 840 L 1085 870" stroke="#1e293b" strokeWidth="4" />
          <path d="M 1100 840 L 1115 870" stroke="#1e293b" strokeWidth="4" />
        </motion.g>

        {/* ============ LEYENDA EDUCATIVA ============ */}
        <g>
          <text x={70} y={700} fill="#1e293b" fontSize="16" fontWeight="bold">
            LEYENDA:
          </text>
          
          <line x1={70} y1={720} x2={100} y2={720} stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrowEnergy)" />
          <text x={110} y={725} fill="#64748b" fontSize="13">
            Flujo de energía
          </text>

          <line x1={70} y1={745} x2={100} y2={745} stroke="#3b82f6" strokeWidth="2" strokeDasharray="5,5" markerEnd="url(#arrowData)" />
          <text x={110} y={750} fill="#64748b" fontSize="13">
            Flujo de datos
          </text>

          <circle cx={80} cy={768} r={6} fill="#10b981" />
          <text x={95} y={773} fill="#64748b" fontSize="13">
            Sistema activo
          </text>
        </g>

        {/* ============ TÍTULO INFORMATIVO ============ */}
        <text x={700} y={50} textAnchor="middle" fill="#1e40af" fontSize="28" fontWeight="bold">
          Ecosistema Solar de la Clínica
        </text>
        <text x={700} y={75} textAnchor="middle" fill="#64748b" fontSize="14">
          Sistema de generación y distribución de energía renovable
        </text>
      </svg>

      {/* Tooltip */}
      {hoveredElement && (
        <ElementTooltip element={hoveredElement} x={mousePos.x} y={mousePos.y} />
      )}
    </div>
  );
}

/**
 * Componente para rayos de energía del sol
 */
interface EnergyRayProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: number;
}

function EnergyRay({ x1, y1, x2, y2, delay }: EnergyRayProps) {
  return (
    <g>
      <motion.line
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        stroke="#fbbf24"
        strokeWidth="3"
        strokeLinecap="round"
        opacity={0.6}
        animate={{
          opacity: [0.3, 0.7, 0.3],
          strokeWidth: [2, 4, 2],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay,
        }}
      />
      
      {/* Partículas de energía */}
      {[0, 1].map(i => (
        <motion.circle
          key={i}
          r="4"
          fill="#fbbf24"
          animate={{
            cx: [x1, x2],
            cy: [y1, y2],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: delay + i * 0.75,
            ease: "linear",
          }}
        />
      ))}
    </g>
  );
}

/**
 * Componente para flujo de energía animado
 */
interface EnergyFlowProps {
  path: string;
  delay: number;
  color: string;
  marker: string;
}

function EnergyFlow({ path, delay, color, marker }: EnergyFlowProps) {
  return (
    <g>
      <motion.path
        d={path}
        stroke={color}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
        markerEnd={`url(#${marker})`}
        opacity={0.6}
        animate={{
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay,
        }}
      />
    </g>
  );
}

/**
 * Componente para flujo de datos animado
 */
interface DataFlowProps {
  path: string;
  delay: number;
}

function DataFlow({ path, delay }: DataFlowProps) {
  return (
    <g>
      <motion.path
        d={path}
        stroke="#3b82f6"
        strokeWidth="2"
        fill="none"
        strokeDasharray="8,4"
        markerEnd="url(#arrowData)"
        opacity={0.5}
        animate={{
          strokeDashoffset: [0, -12],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          delay,
          ease: "linear",
        }}
      />
    </g>
  );
}

/**
 * Componente para áreas del hospital ilustradas
 */
interface HospitalAreaProps {
  x: number;
  y: number;
  data: ElementData;
  color: string;
  icon: string;
  onHover: (element: ElementData | null) => void;
  onClick: (element: ElementData) => void;
  critical?: boolean;
}

function HospitalArea({ x, y, data, color, icon, onHover, onClick, critical }: HospitalAreaProps) {
  return (
    <motion.g
      onMouseEnter={() => onHover(data)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(data)}
      style={{ cursor: 'pointer' }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      {/* Fondo del área */}
      <rect
        x={x}
        y={y}
        width={130}
        height={90}
        fill="white"
        stroke={color}
        strokeWidth="3"
        rx="8"
        filter="url(#softShadow)"
      />

      {/* Badge de tipo de carga */}
      {critical && (
        <rect x={x + 5} y={y + 5} width={50} height={18} fill="#ef4444" rx="4" />
      )}
      {critical && (
        <text x={x + 30} y={y + 17} textAnchor="middle" fill="white" fontSize="9" fontWeight="bold">
          CRÍTICA
        </text>
      )}

      {/* Ícono del área */}
      <text x={x + 65} y={y + 40} textAnchor="middle" fontSize="30">
        {icon}
      </text>

      {/* Nombre del área */}
      <text x={x + 65} y={y + 60} textAnchor="middle" fill="#1e293b" fontSize="12" fontWeight="bold">
        {data.name.toUpperCase()}
      </text>

      {/* Consumo */}
      <rect x={x + 10} y={y + 65} width={110} height={18} fill={`${color}15`} rx="4" />
      <text x={x + 65} y={y + 78} textAnchor="middle" fill={color} fontSize="11" fontWeight="bold">
        ⚡ {data.kwh.toFixed(1)} kWh
      </text>
    </motion.g>
  );
}
