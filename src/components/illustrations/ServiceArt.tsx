import type { ServiceIconKey } from "@/content/services";

/**
 * One full-colour drawing per service, built from the site palette plus a few warm and
 * green accents so the nine cards are easy to tell apart. Decorative only: the service
 * name next to each drawing carries the meaning.
 */

const ink = "#101C2C";
const blue = "#1769AA";
const sky = "#35A8E8";
const skyLight = "#A9D9F5";
const grey = "#DCE4EE";
const amber = "#F5A524";
const orange = "#E8742F";
const green = "#2FAE76";
const red = "#E5484D";

const line = {
  stroke: ink,
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** Soft tinted background that fills the whole picture. */
function Bg({ fill }: { fill: string }) {
  return <rect width="320" height="160" rx="10" fill={fill} />;
}

/** A wall-mounted split unit: white body, light-blue louvre, green power light. */
function WallUnit({ x = 60, y = 30, w = 200 }: { x?: number; y?: number; w?: number }) {
  return (
    <g {...line}>
      <rect x={x} y={y} width={w} height="44" rx="10" fill="#fff" />
      <rect x={x + 14} y={y + 28} width={w - 28} height="8" rx="4" fill={skyLight} />
      <circle cx={x + w - 20} cy={y + 13} r="3" fill={green} stroke="none" />
    </g>
  );
}

/** Three wavy cool-air streams under a unit. */
function Airflow({ x = 90, y = 82 }: { x?: number; y?: number }) {
  return (
    <g stroke={sky} strokeWidth="3" strokeLinecap="round" fill="none">
      <path d={`M${x} ${y}c0 18-12 24-16 38`} />
      <path d={`M${x + 50} ${y}c0 22-4 30-4 44`} />
      <path d={`M${x + 100} ${y}c0 18 10 24 14 38`} />
    </g>
  );
}

/** The outdoor unit with its fan. */
function Outdoor({ x, y }: { x: number; y: number }) {
  return (
    <g {...line}>
      <rect x={x} y={y} width="86" height="48" rx="6" fill={grey} />
      <circle cx={x + 28} cy={y + 24} r="16" fill="#fff" />
      <path
        d={`M${x + 28} ${y + 10}v28M${x + 14} ${y + 24}h28M${x + 18} ${y + 14}l20 20M${x + 38} ${y + 14}l-20 20`}
        stroke={blue}
        strokeWidth="1.5"
      />
      <circle cx={x + 28} cy={y + 24} r="3" fill={blue} stroke="none" />
      <path d={`M${x + 58} ${y + 12}h18M${x + 58} ${y + 22}h18M${x + 58} ${y + 32}h18`} />
    </g>
  );
}

const art: Record<ServiceIconKey, React.ReactNode> = {
  repair: (
    <>
      <Bg fill="#DDEEFA" />
      <path d="M0 148h320v12H0z" fill="#C5DDF0" />
      <WallUnit />
      <Airflow x={80} y={82} />
      <g transform="rotate(-40 240 118)" {...line}>
        <rect x="233" y="96" width="14" height="56" rx="7" fill={amber} />
        <path d="M226 100V78a4 4 0 0 1 4-4h4v14h12V74h4a4 4 0 0 1 4 4v22z" fill={amber} />
      </g>
      <g fill={orange}>
        <path d="M60 106l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" />
        <circle cx="274" cy="46" r="4" />
      </g>
    </>
  ),
  maintenance: (
    <>
      <Bg fill="#DDF3E8" />
      <path d="M0 148h320v12H0z" fill="#C3E6D4" />
      <g {...line}>
        <rect x="58" y="24" width="104" height="124" rx="8" fill="#fff" />
        <rect x="90" y="14" width="40" height="18" rx="5" fill={blue} />
      </g>
      <g stroke={green} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M74 58l8 8 14-16M74 90l8 8 14-16M74 122l8 8 14-16" />
      </g>
      <g stroke={skyLight} strokeWidth="5" strokeLinecap="round">
        <path d="M108 58h38M108 90h38M108 122h38" />
      </g>
      <g {...line}>
        <rect x="190" y="50" width="82" height="36" rx="9" fill="#fff" />
        <rect x="202" y="68" width="58" height="7" rx="3.5" fill={skyLight} />
      </g>
      <g stroke={sky} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M208 96c0 12-6 16-8 26M231 96c0 14-2 18-2 28M254 96c0 12 6 16 8 26" />
      </g>
    </>
  ),
  servicing: (
    <>
      <Bg fill="#E6F0FD" />
      <path d="M0 148h320v12H0z" fill="#CFE0F6" />
      <WallUnit x={70} y={40} w={180} />
      <Airflow x={90} y={92} />
      <g fill={amber}>
        <path d="M52 28l5 12 12 5-12 5-5 12-5-12-12-5 12-5z" />
        <path d="M272 22l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" />
        <path d="M286 104l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
      </g>
      <g fill="#fff" stroke={sky} strokeWidth="1.5">
        <circle cx="64" cy="108" r="7" />
        <circle cx="82" cy="126" r="4.5" />
        <circle cx="250" cy="126" r="6" />
      </g>
    </>
  ),
  installation: (
    <>
      <Bg fill="#FDEBD9" />
      <path d="M0 144h320v16H0z" fill="#F3CFA8" />
      <WallUnit x={40} y={26} w={150} />
      <g {...line}>
        <path d="M62 70v18M168 70v18" stroke={orange} strokeWidth="3" />
        <rect x="52" y="86" width="126" height="7" rx="3.5" fill={grey} />
        <path d="M190 48h30a12 12 0 0 1 12 12v50" stroke={blue} strokeWidth="3.5" fill="none" />
      </g>
      <Outdoor x={204} y={98} />
      <g fill={amber}>
        <circle cx="62" cy="70" r="4" />
        <circle cx="168" cy="70" r="4" />
      </g>
    </>
  ),
  gas: (
    <>
      <Bg fill="#DDEEFA" />
      <path d="M0 148h320v12H0z" fill="#C5DDF0" />
      <circle cx="112" cy="70" r="48" fill="#fff" stroke={ink} strokeWidth="1.75" />
      <g strokeWidth="9" fill="none" strokeLinecap="butt">
        <path d="M82 96a38 38 0 0 1-8-24" stroke={sky} />
        <path d="M76 58a38 38 0 0 1 24-22" stroke={green} />
        <path d="M108 32a38 38 0 0 1 20 4" stroke={amber} />
        <path d="M132 40a38 38 0 0 1 14 22" stroke={red} />
      </g>
      <g {...line}>
        <path d="M112 70l20-24" stroke={red} strokeWidth="3.5" />
        <circle cx="112" cy="70" r="5" fill={ink} />
        <rect x="102" y="118" width="20" height="12" rx="3" fill={amber} />
        <path d="M112 130c0 16 40 14 72 14" stroke={ink} strokeWidth="4" fill="none" />
        <rect x="190" y="52" width="54" height="96" rx="16" fill={blue} />
        <path d="M206 52v-12h22v12" fill={grey} />
        <rect x="190" y="82" width="54" height="22" fill="#fff" stroke="none" />
      </g>
      <g stroke={sky} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M262 72c10 0 16 8 26 8M262 100c10 0 16 8 26 8" />
      </g>
    </>
  ),
  duct: (
    <>
      <Bg fill="#E9EEF6" />
      <g {...line}>
        <rect x="16" y="26" width="288" height="26" rx="3" fill="#B9C9DC" />
        <path d="M44 26v26M96 26v26M148 26v26M200 26v26M252 26v26" strokeWidth="1.25" />
        <rect x="100" y="52" width="24" height="42" fill="#B9C9DC" />
        <rect x="236" y="52" width="24" height="42" fill="#B9C9DC" />
        <rect x="80" y="94" width="64" height="16" rx="3" fill="#fff" />
        <path d="M92 94v16M104 94v16M116 94v16M128 94v16" strokeWidth="1.25" />
        <rect x="216" y="94" width="64" height="16" rx="3" fill="#fff" />
        <path d="M228 94v16M240 94v16M252 94v16M264 94v16" strokeWidth="1.25" />
      </g>
      <g stroke={sky} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M92 122c0 12-6 16-8 26M112 122v26M132 122c0 12 6 16 8 26" />
        <path d="M228 122c0 12-6 16-8 26M248 122v26M268 122c0 12 6 16 8 26" />
      </g>
      <g fill={green}>
        <circle cx="40" cy="120" r="5" />
        <circle cx="54" cy="136" r="3.5" />
      </g>
    </>
  ),
  emergency: (
    <>
      <Bg fill="#FCE3E1" />
      <path d="M0 148h320v12H0z" fill="#F6C6C2" />
      <WallUnit x={40} y={50} w={160} />
      <g {...line}>
        <path d="M236 130v-30a24 24 0 0 1 48 0v30z" fill={red} />
        <rect x="226" y="130" width="68" height="14" rx="3" fill={grey} />
        <path d="M246 112v-12a14 14 0 0 1 8-12" stroke="#fff" strokeWidth="3" fill="none" />
      </g>
      <g stroke={amber} strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path d="M260 60v-14M224 72l-10-10M296 72l10-10M212 100h-14M308 100h14" />
      </g>
      <path
        d="M112 106l-16 26h14l-8 24 24-32h-14l8-18z"
        fill={amber}
        stroke={ink}
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </>
  ),
  coil: (
    <>
      <Bg fill="#DDEEFA" />
      <path d="M0 148h320v12H0z" fill="#C5DDF0" />
      <g {...line}>
        <rect x="64" y="34" width="150" height="100" rx="6" fill="#C9DDF0" />
        <path
          d="M80 34v100M96 34v100M112 34v100M128 34v100M144 34v100M160 34v100M176 34v100M192 34v100"
          stroke="#fff"
          strokeWidth="2.5"
        />
        <path
          d="M64 58h-10a8 8 0 0 0 0 16h10M64 90h-10a8 8 0 0 0 0 16h10"
          stroke={orange}
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M214 58h10a8 8 0 0 1 0 16h-10M214 90h10a8 8 0 0 1 0 16h-10"
          stroke={orange}
          strokeWidth="4"
          fill="none"
        />
      </g>
      <g stroke={sky} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M250 42l-20 14M254 64l-24 4M250 86l-20-8" />
      </g>
      <g fill={skyLight} stroke={sky} strokeWidth="1.5">
        <circle cx="262" cy="40" r="4" />
        <circle cx="268" cy="64" r="4" />
        <circle cx="262" cy="88" r="4" />
      </g>
      <g stroke={blue} strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M284 108v38M265 127h38M270 113l28 28M298 113l-28 28" />
      </g>
    </>
  ),
  thermostat: (
    <>
      <Bg fill="#DDF3EE" />
      <path d="M0 148h320v12H0z" fill="#BFE5DC" />
      <g {...line}>
        <rect x="88" y="22" width="104" height="104" rx="18" fill="#fff" />
        <circle cx="140" cy="74" r="34" fill="#EEF3F9" />
        <circle cx="140" cy="74" r="22" fill="#fff" />
        <path d="M140 74l12-14" stroke={red} strokeWidth="3.5" />
        <circle cx="140" cy="74" r="3.5" fill={ink} />
        <path d="M118 126v22M162 126v22" />
      </g>
      <g strokeWidth="6" fill="none" strokeLinecap="round">
        <path d="M116 56a28 28 0 0 1 24-16" stroke={sky} />
        <path d="M148 40a28 28 0 0 1 20 24" stroke={orange} />
      </g>
      <g {...line}>
        <rect x="224" y="30" width="24" height="80" rx="12" fill="#fff" />
        <circle cx="236" cy="118" r="15" fill="#fff" />
      </g>
      <path d="M236 52v66" stroke={red} strokeWidth="5" strokeLinecap="round" />
      <circle cx="236" cy="118" r="9" fill={red} />
      <g stroke={ink} strokeWidth="1.75" strokeLinecap="round">
        <path d="M260 44h10M260 62h10M260 80h10" />
      </g>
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
