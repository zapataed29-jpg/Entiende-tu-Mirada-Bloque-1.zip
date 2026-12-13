import { EyeCategoryKey } from '../../types';

export function AnalyzerStepSvg({ stepKey }: { stepKey: EyeCategoryKey }) {
  if (stepKey === 'forma') {
    return (
      <svg viewBox="0 0 360 200" className="w-full h-full" aria-hidden="true">
        <path
          d="M58 58 Q150 28 292 56"
          fill="none"
          className="stroke-outline"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.5"
        />
        <path
          d="M72 114 Q178 66 286 112 Q178 152 72 114 Z"
          className="fill-blanco stroke-ciruela-oscuro"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle
          cx="178"
          cy="112"
          r="24"
          className="fill-champagne stroke-ciruela-oscuro"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <circle cx="178" cy="112" r="10" className="fill-ciruela-oscuro" />
        <line
          x1="56"
          y1="113"
          x2="302"
          y2="113"
          className="stroke-outline"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.5"
        />
      </svg>
    );
  }

  if (stepKey === 'parpado') {
    return (
      <svg viewBox="0 0 360 200" className="w-full h-full" aria-hidden="true">
        <g transform="translate(10,20)">
          <text
            x="55"
            y="18"
            textAnchor="middle"
            className="fill-ciruela-oscuro font-mono"
            style={{ fontSize: '10px' }}
          >
            Pliegue visible
          </text>
          <path
            d="M12 68 Q55 40 98 68 Q55 88 12 68 Z"
            className="fill-blanco stroke-ciruela-oscuro"
            strokeWidth="2"
          />
          <path
            d="M16 50 Q55 28 94 50"
            fill="none"
            className="stroke-primary"
            strokeWidth="2"
          />
          <circle
            cx="55"
            cy="68"
            r="10"
            className="fill-champagne stroke-ciruela-oscuro"
            strokeWidth="1.2"
          />
        </g>
        <g transform="translate(125,20)">
          <text
            x="55"
            y="18"
            textAnchor="middle"
            className="fill-ciruela-oscuro font-mono"
            style={{ fontSize: '10px' }}
          >
            Encapotado
          </text>
          <path
            d="M12 68 Q55 44 98 68 Q55 88 12 68 Z"
            className="fill-blanco stroke-ciruela-oscuro"
            strokeWidth="2"
          />
          <path
            d="M12 46 Q55 58 98 56"
            fill="none"
            className="stroke-rosa-frambuesa"
            strokeWidth="2.5"
            strokeDasharray="4 3"
          />
          <circle
            cx="55"
            cy="68"
            r="10"
            className="fill-champagne stroke-ciruela-oscuro"
            strokeWidth="1.2"
          />
        </g>
        <g transform="translate(240,20)">
          <text
            x="55"
            y="18"
            textAnchor="middle"
            className="fill-ciruela-oscuro font-mono"
            style={{ fontSize: '10px' }}
          >
            Monólido
          </text>
          <path
            d="M12 68 Q55 44 98 68 Q55 88 12 68 Z"
            className="fill-blanco stroke-ciruela-oscuro"
            strokeWidth="2"
          />
          <path
            d="M22 40 Q55 34 88 40"
            fill="none"
            className="stroke-outline"
            strokeWidth="1.5"
            opacity="0.4"
          />
          <circle
            cx="55"
            cy="68"
            r="10"
            className="fill-champagne stroke-ciruela-oscuro"
            strokeWidth="1.2"
          />
        </g>
      </svg>
    );
  }

  if (stepKey === 'profundidad') {
    return (
      <svg viewBox="0 0 360 200" className="w-full h-full" aria-hidden="true">
        <g transform="translate(18,22)">
          <text
            x="72"
            y="16"
            textAnchor="middle"
            className="fill-ciruela-oscuro font-mono"
            style={{ fontSize: '10px' }}
          >
            Ojos profundos
          </text>
          <path
            d="M24 34 Q72 24 120 38"
            fill="none"
            className="stroke-ciruela-oscuro"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M30 60 Q72 48 114 60"
            fill="none"
            className="stroke-rosa-frambuesa"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          <path
            d="M28 84 Q72 64 116 84 Q72 104 28 84 Z"
            className="fill-blanco stroke-ciruela-oscuro"
            strokeWidth="2"
          />
          <circle
            cx="72"
            cy="84"
            r="12"
            className="fill-champagne stroke-ciruela-oscuro"
            strokeWidth="1.2"
            opacity="0.6"
          />
        </g>
        <line
          x1="180"
          y1="24"
          x2="180"
          y2="165"
          className="stroke-outline-variant"
          strokeWidth="1.5"
        />
        <g transform="translate(196,22)">
          <text
            x="72"
            y="16"
            textAnchor="middle"
            className="fill-ciruela-oscuro font-mono"
            style={{ fontSize: '10px' }}
          >
            Ojos prominentes
          </text>
          <path
            d="M24 38 Q72 28 120 40"
            fill="none"
            className="stroke-outline"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.6"
          />
          <path
            d="M26 84 Q72 52 118 84 Q72 114 26 84 Z"
            className="fill-blanco stroke-ciruela-oscuro"
            strokeWidth="2.5"
          />
          <circle
            cx="72"
            cy="84"
            r="17"
            className="fill-champagne stroke-ciruela-oscuro"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    );
  }

  if (stepKey === 'direccion') {
    return (
      <svg viewBox="0 0 360 200" className="w-full h-full" aria-hidden="true">
        <path
          d="M58 58 Q150 28 292 56"
          fill="none"
          className="stroke-outline"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.55"
        />
        <path
          d="M74 114 Q178 72 286 102 Q178 144 74 114 Z"
          className="fill-blanco stroke-ciruela-oscuro"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle
          cx="178"
          cy="110"
          r="22"
          className="fill-champagne stroke-ciruela-oscuro"
          strokeWidth="1.5"
          opacity="0.7"
        />
        <circle cx="178" cy="110" r="9" className="fill-ciruela-oscuro" />
        <line
          x1="56"
          y1="114"
          x2="304"
          y2="114"
          className="stroke-primary"
          strokeWidth="1.5"
          strokeDasharray="4 3"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 360 200" className="w-full h-full" aria-hidden="true">
      <path
        d="M38 106 Q86 76 134 106 Q86 132 38 106 Z"
        className="fill-blanco stroke-ciruela-oscuro"
        strokeWidth="2"
      />
      <circle
        cx="86"
        cy="106"
        r="14"
        className="fill-champagne stroke-ciruela-oscuro"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d="M226 106 Q274 76 322 106 Q274 132 226 106 Z"
        className="fill-blanco stroke-ciruela-oscuro"
        strokeWidth="2"
      />
      <circle
        cx="274"
        cy="106"
        r="14"
        className="fill-champagne stroke-ciruela-oscuro"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <line
        x1="136"
        y1="106"
        x2="224"
        y2="106"
        className="stroke-primary"
        strokeWidth="2"
        strokeDasharray="4 3"
      />
    </svg>
  );
}

export function LibraryAxisSvg({
  variant,
}: {
  variant: 'eje1' | 'eje3' | 'eje4' | 'eje5' | 'eje7';
}) {
  if (variant === 'eje1') {
    return (
      <svg viewBox="0 0 240 120" className="w-full h-full" aria-hidden="true">
        <path
          d="M36 66 Q120 26 204 66 Q120 98 36 66 Z"
          className="fill-blanco stroke-ciruela-oscuro"
          strokeWidth="2"
        />
        <path
          d="M48 44 Q120 20 192 44"
          fill="none"
          className="stroke-rosa-frambuesa"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <circle
          cx="120"
          cy="64"
          r="16"
          className="fill-champagne stroke-ciruela-oscuro"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <circle cx="52" cy="66" r="3" className="fill-primary" />
        <circle cx="120" cy="40" r="3" className="fill-primary" />
        <circle cx="188" cy="66" r="3" className="fill-primary" />
      </svg>
    );
  }

  if (variant === 'eje3') {
    return (
      <svg viewBox="0 0 240 120" className="w-full h-full" aria-hidden="true">
        <path
          d="M36 66 Q120 26 204 66 Q120 98 36 66 Z"
          className="fill-blanco stroke-ciruela-oscuro"
          strokeWidth="2"
        />
        <circle cx="54" cy="64" r="12" className="fill-champagne" opacity="0.85" />
        <path
          d="M148 46 Q186 52 200 66 Q172 78 148 74 Z"
          className="fill-ciruela-oscuro"
          opacity="0.25"
        />
      </svg>
    );
  }

  if (variant === 'eje4') {
    return (
      <svg viewBox="0 0 240 120" className="w-full h-full" aria-hidden="true">
        <path
          d="M26 30 Q72 20 112 32"
          fill="none"
          className="stroke-ciruela-oscuro"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M28 68 Q70 46 112 68 Q70 88 28 68 Z"
          className="fill-blanco stroke-ciruela-oscuro"
          strokeWidth="2"
        />
        <line
          x1="120"
          y1="20"
          x2="120"
          y2="100"
          className="stroke-outline-variant"
          strokeWidth="1.5"
        />
        <path
          d="M128 68 Q170 40 212 68 Q170 94 128 68 Z"
          className="fill-blanco stroke-ciruela-oscuro"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (variant === 'eje5') {
    return (
      <svg viewBox="0 0 240 120" className="w-full h-full" aria-hidden="true">
        <path
          d="M36 70 Q120 34 204 70 Q120 98 36 70 Z"
          className="fill-blanco stroke-ciruela-oscuro"
          strokeWidth="2"
        />
        <path
          d="M56 36 Q120 18 184 36"
          fill="none"
          className="stroke-primary"
          strokeWidth="6"
          strokeLinecap="round"
          opacity="0.35"
        />
        <path
          d="M68 46 Q120 30 172 46"
          fill="none"
          className="stroke-rosa-frambuesa"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 120" className="w-full h-full" aria-hidden="true">
      <path
        d="M36 66 Q120 26 204 66 Q120 98 36 66 Z"
        className="fill-blanco stroke-ciruela-oscuro"
        strokeWidth="2"
      />
      <path
        d="M150 56 Q178 46 198 40"
        fill="none"
        className="stroke-primary"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M192 38 L200 40 L196 47"
        fill="none"
        className="stroke-primary"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SchemaAnatomySvg() {
  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-auto"
      role="img"
      aria-label="Diagrama anatómico del ojo señalando párpado móvil, cuenca o pliegue natural, párpado fijo y arco superciliar, lagrimal y extremo exterior"
    >
      <path
        d="M56 62 Q165 24 304 60"
        fill="none"
        className="stroke-ciruela-oscuro"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.65"
      />
      <path
        d="M74 102 Q180 62 288 104"
        fill="none"
        className="stroke-rosa-frambuesa"
        strokeWidth="2.2"
        strokeDasharray="5 3"
      />
      <path
        d="M70 126 Q180 78 292 124 Q180 166 70 126 Z"
        className="fill-blanco stroke-ciruela-oscuro"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle
        cx="180"
        cy="124"
        r="24"
        className="fill-champagne stroke-ciruela-oscuro"
        strokeWidth="1.5"
        opacity="0.7"
      />
      <circle cx="180" cy="124" r="10" className="fill-ciruela-oscuro" />

      <line x1="180" y1="48" x2="180" y2="20" className="stroke-primary" strokeWidth="1.5" />
      <circle cx="180" cy="48" r="3.5" className="fill-primary" />
      <text
        x="180"
        y="14"
        textAnchor="middle"
        className="fill-on-surface font-mono"
        style={{ fontSize: '10px', fontWeight: 600 }}
      >
        Párpado fijo y arco superciliar
      </text>

      <line x1="118" y1="82" x2="72" y2="34" className="stroke-primary" strokeWidth="1.5" />
      <circle cx="118" cy="82" r="3.5" className="fill-primary" />
      <text
        x="10"
        y="30"
        className="fill-on-surface font-mono"
        style={{ fontSize: '10px', fontWeight: 600 }}
      >
        Cuenca o pliegue
      </text>

      <line x1="216" y1="98" x2="274" y2="38" className="stroke-primary" strokeWidth="1.5" />
      <circle cx="216" cy="98" r="3.5" className="fill-primary" />
      <text
        x="276"
        y="34"
        className="fill-on-surface font-mono"
        style={{ fontSize: '10px', fontWeight: 600 }}
      >
        Párpado móvil
      </text>

      <line x1="70" y1="126" x2="48" y2="178" className="stroke-primary" strokeWidth="1.5" />
      <circle cx="70" cy="126" r="3.5" className="fill-primary" />
      <text
        x="16"
        y="194"
        className="fill-on-surface font-mono"
        style={{ fontSize: '10px', fontWeight: 600 }}
      >
        Lagrimal
      </text>

      <line x1="292" y1="124" x2="306" y2="178" className="stroke-primary" strokeWidth="1.5" />
      <circle cx="292" cy="124" r="3.5" className="fill-primary" />
      <text
        x="252"
        y="194"
        className="fill-on-surface font-mono"
        style={{ fontSize: '10px', fontWeight: 600 }}
      >
        Extremo exterior
      </text>
    </svg>
  );
}
