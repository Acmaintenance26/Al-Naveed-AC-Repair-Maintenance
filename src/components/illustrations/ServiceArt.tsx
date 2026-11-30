import type { ServiceIconKey } from "@/content/services";

/**
 * One line drawing per service, in the same style as the other scenes. Decorative only:
 * the service name next to each drawing carries the meaning.
 */

const ink = "#101C2C";
const sky = "#35A8E8";
const blue = "#1769AA";

/** A wall-mounted split unit with its louvre slot, centred on (cx, y). */
function WallUnit({ x = 60, y = 30, w = 200 }: { x?: number; y?: number; w?: number }) {
  return (
    <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x={x} y={y} width={w} height="44" rx="10" fill="#fff" />
      <path d={`M${x + 16} ${y + 32}h${w - 32}`} />
      <circle cx={x + w - 20} cy={y + 14} r="2.5" fill={ink} />
    </g>
  );
}

function Airflow({ x = 90, y = 82 }: { x?: number; y?: number }) {
  return (
    <g stroke={sky} strokeWidth="2" strokeLinecap="round" fill="none">
      <path d={`M${x} ${y}c0 18-12 24-16 38`} />
      <path d={`M${x + 50} ${y}c0 22-4 30-4 44`} />
      <path d={`M${x + 100} ${y}c0 18 10 24 14 38`} />
    </g>
  );
}

const art: Record<ServiceIconKey, React.ReactNode> = {
  repair: (
    <>
      <WallUnit />
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* spanner */}
        <g transform="rotate(-40 240 118)">
          <rect x="233" y="96" width="14" height="56" rx="7" fill="#fff" />
          <path d="M226 100V78a4 4 0 0 1 4-4h4v14h12V74h4a4 4 0 0 1 4 4v22z" fill="#fff" />
        </g>
      </g>
      <Airflow x={80} y={82} />
    </>
  ),
  maintenance: (
    <>
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <rect x="58" y="22" width="104" height="124" rx="8" fill="#fff" />
        <rect x="90" y="14" width="40" height="16" rx="5" fill="#fff" />
        <path d="M76 56l8 8 14-16M108 56h38" />
        <path d="M76 88l8 8 14-16M108 88h38" />
        <path d="M76 120l8 8 14-16M108 120h38" />
      </g>
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" fill="none">
        <rect x="190" y="52" width="82" height="34" rx="9" fill="#fff" />
        <path d="M202 76h58" />
      </g>
      <g stroke={sky} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M208 96c0 12-6 16-8 26M231 96c0 14-2 18-2 28M254 96c0 12 6 16 8 26" />
      </g>
    </>
  ),
  servicing: (
    <>
      <WallUnit x={70} y={38} w={180} />
      <Airflow x={90} y={90} />
      <g fill={sky}>
        <path d="M58 28l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" />
        <path d="M268 22l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
        <path d="M282 100l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" />
      </g>
    </>
  ),
  installation: (
    <>
      <WallUnit x={40} y={26} w={150} />
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* mounting bracket and pipe run */}
        <path d="M62 78v10M168 78v10M52 88h126" />
        <path d="M190 48h30a12 12 0 0 1 12 12v66" stroke={blue} strokeWidth="2.5" />
        {/* outdoor unit */}
        <rect x="204" y="100" width="86" height="46" rx="6" fill="#fff" />
        <circle cx="232" cy="123" r="14" />
        <path d="M232 109v28M218 123h28M222 113l20 20M242 113l-20 20" strokeWidth="1.25" />
        <path d="M268 112v22" />
        {/* floor */}
        <path d="M16 148h288" />
      </g>
    </>
  ),
  gas: (
    <>
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* gauge */}
        <circle cx="112" cy="70" r="46" fill="#fff" />
        <circle cx="112" cy="70" r="36" />
        <path d="M84 92a36 36 0 0 1-2-30M142 92a36 36 0 0 0 2-30" />
        <path d="M112 70l20-22" stroke={blue} strokeWidth="3" />
        <circle cx="112" cy="70" r="4" fill={ink} />
        <path d="M112 36v8M78 70h8M138 70h8" />
        <path d="M112 116v14" />
        {/* hose to cylinder */}
        <path d="M112 130c0 16 40 12 70 12" stroke={sky} strokeWidth="2.5" />
        <rect x="190" y="50" width="52" height="96" rx="16" fill="#fff" />
        <path d="M206 50v-10h20v10M190 78h52" />
        <path d="M216 142v-0" />
      </g>
      <g stroke={sky} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M262 70c10 0 16 8 26 8M262 98c10 0 16 8 26 8" />
      </g>
    </>
  ),
  duct: (
    <>
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* ceiling duct run */}
        <path d="M16 38h288" />
        <path d="M16 70h200M216 70v-32" />
        <path d="M40 38v32M92 38v32M144 38v32M196 38v32" />
        {/* branch drops to grilles */}
        <path d="M112 70v26M248 38v58" />
        <rect x="84" y="96" width="56" height="16" rx="3" fill="#fff" />
        <path d="M94 96v16M104 96v16M114 96v16M124 96v16" strokeWidth="1.25" />
        <rect x="220" y="96" width="56" height="16" rx="3" fill="#fff" />
        <path d="M230 96v16M240 96v16M250 96v16M260 96v16" strokeWidth="1.25" />
      </g>
      <g stroke={sky} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M94 124c0 12-6 16-8 24M112 124v24M130 124c0 12 6 16 8 24" />
        <path d="M230 124c0 12-6 16-8 24M248 124v24M266 124c0 12 6 16 8 24" />
      </g>
    </>
  ),
  emergency: (
    <>
      <WallUnit x={50} y={46} w={160} />
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* warning beacon */}
        <path d="M238 128v-30a22 22 0 0 1 44 0v30z" fill="#fff" />
        <path d="M228 128h64v12h-64z" fill="#fff" />
        <path d="M260 90v-6" />
      </g>
      <g stroke={sky} strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M260 56v-12M226 66l-8-8M294 66l8-8M216 92h-12M304 92h12" />
      </g>
      <g stroke={blue} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M118 100l-12 22h16l-10 22" />
      </g>
    </>
  ),
  coil: (
    <>
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* fin block */}
        <rect x="60" y="34" width="150" height="100" rx="6" fill="#fff" />
        <path
          d="M76 34v100M92 34v100M108 34v100M124 34v100M140 34v100M156 34v100M172 34v100M188 34v100"
          strokeWidth="1.25"
        />
        {/* tube bends */}
        <path
          d="M60 58h-10a8 8 0 0 0 0 16h10M60 90h-10a8 8 0 0 0 0 16h10"
          stroke={blue}
          strokeWidth="2.5"
        />
        <path
          d="M210 58h10a8 8 0 0 1 0 16h-10M210 90h10a8 8 0 0 1 0 16h-10"
          stroke={blue}
          strokeWidth="2.5"
        />
      </g>
      <g stroke={sky} strokeWidth="2" strokeLinecap="round" fill="none">
        {/* spray and snowflake */}
        <path d="M244 40l-20 16M248 62l-24 4M244 84l-20-8" />
        <path d="M278 100v36M260 118h36M265 105l26 26M291 105l-26 26" />
      </g>
    </>
  ),
  thermostat: (
    <>
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* wall and dial */}
        <path d="M16 148h288" />
        <rect x="90" y="22" width="100" height="100" rx="18" fill="#fff" />
        <circle cx="140" cy="72" r="32" />
        <circle cx="140" cy="72" r="20" />
        <path d="M140 72l12-12" stroke={blue} strokeWidth="3" />
        <path d="M120 128v20M160 128v20" />
        {/* thermometer */}
        <rect x="224" y="30" width="22" height="78" rx="11" fill="#fff" />
        <circle cx="235" cy="116" r="14" fill="#fff" />
        <path d="M235 50v56" stroke={blue} strokeWidth="3" />
        <path d="M256 44h10M256 62h10M256 80h10" />
      </g>
      <circle cx="235" cy="116" r="7" fill={sky} />
    </>
  ),
};

export function ServiceArt({ name, className = "" }: { name: ServiceIconKey; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 160"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
    >
      {art[name]}
    </svg>
  );
}
