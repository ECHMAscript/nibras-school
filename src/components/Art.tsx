import type { IconName } from '../content'

// The keel arch traced from the school logo, in a 0 to 1 box.
const ARCH =
  'M.5 0C.36 .1 0 .22 0 .395C0 .44 .03 .475 .065 .475L.12 .475C.075 .54 .075 .615 .13 .68L.02 .68L.02 1L.98 1L.98 .68L.87 .68C.925 .615 .925 .54 .88 .475L.935 .475C.97 .475 1 .44 1 .395C1 .22 .64 .1 .5 0Z'
// The leading edge of the same arch, with the photo running off the far side.
const HALF =
  'M.46 0C.33 .12 0 .25 0 .44C0 .49 .02 .525 .05 .525L.1 .525C.065 .585 .065 .66 .11 .72L.02 .72L.02 1L1 1L1 0Z'
const HALF_EDGE =
  'M.46 0C.33 .12 0 .25 0 .44C0 .49 .02 .525 .05 .525L.1 .525C.065 .585 .065 .66 .11 .72L.02 .72L.02 1'

/** Shared clip shapes, referenced from CSS by id. */
export function ArchDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <clipPath id="arch" clipPathUnits="objectBoundingBox">
          <path d={ARCH} />
        </clipPath>
        <clipPath id="half" clipPathUnits="objectBoundingBox">
          <path d={HALF} />
        </clipPath>
        <clipPath id="half-rtl" clipPathUnits="objectBoundingBox">
          <path d={HALF} transform="translate(1 0) scale(-1 1)" />
        </clipPath>
      </defs>
    </svg>
  )
}

export function ArchLine({ half = false }: { half?: boolean }) {
  return (
    <svg className="arch-line" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
      <path d={half ? HALF_EDGE : ARCH} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** A fanous, the hanging lamp in the logo. */
export function Lantern({ className = '' }: { className?: string }) {
  return (
    <svg className={`lantern ${className}`} viewBox="0 0 40 72" aria-hidden="true">
      <path className="lantern-glass" d="M10 27h20l4 14-7 17H13L6 41z" />
      <g className="lantern-frame">
        <circle cx="20" cy="5" r="3.5" />
        <path d="M20 8.500v3M20 11.500c-2 5-10 6-11 13h22c-1-7-9-8-11-13zM7 24.500h26v3H7zM10 27.500 6 41l7 17M30 27.500 34 41l-7 17M6 41h28M20 27.500v30M12 58h16v3H12zM15 61l5 8 5-8" />
        <path d="m20 34 5 7-5 8-5-8z" />
      </g>
    </svg>
  )
}

const icons: Record<IconName, React.ReactNode> = {
  citizenship: (
    <>
      <circle cx="24" cy="14" r="6" />
      <circle cx="9.500" cy="19" r="4.500" />
      <circle cx="38.500" cy="19" r="4.500" />
      <path d="M13 40v-7c0-6 4.500-10 11-10s11 4 11 10v7zM13 29c-6-2-10 1-10 6v5h6M35 29c6-2 10 1 10 6v5h-6" />
    </>
  ),
  islam: (
    <>
      <path d="M10 42V29h28v13M8 42h32M12 29c0-7 7-9 12-15 5 6 12 8 12 15M24 14v-3M26.500 4a4 4 0 1 0 1 6 3.200 3.200 0 1 1-1-6zM20 42v-5c0-2.500 2-4 4-5 2 1 4 2.500 4 5v5M4 42V20l2-3 2 3v22M40 42V20l2-3 2 3v22" />
    </>
  ),
  commitment: <path d="M24 4c5 4 11 5 16 5v13c0 11-7 18-16 22C15 40 8 33 8 22V9c5 0 11-1 16-5zM16 24l6 6 11-12" />,
  contribution: (
    <>
      <path d="M3 14l8-4 9 4 5-2 12 1 8 4M3 31l5 1 11 9c2 1.500 4 1 5-.5 2 1.500 4.500.500 5-1.500 2 .500 4-1 4-3 2 0 4-2 3-4l-12-11" />
      <path d="m20 14-6 7c1 3 5 4 8 1l3-2M36 32l9-2" />
    </>
  ),
  education: <path d="M24 12c-5-4-12-5-20-4v28c8-1 15 0 20 4 5-4 12-5 20-4V8c-8-1-15 0-20 4zm0 0v28M10 16c3 0 6 .500 8 1.500M10 23c3 0 6 .500 8 1.500M38 16c-3 0-6 .500-8 1.500M38 23c-3 0-6 .500-8 1.500" />,
  innovation: <path d="M18 35c0-5-7-8-7-17a13 13 0 0 1 26 0c0 9-7 12-7 17zM18 39h12M20 43h8M24 35V24l-4-4M24 24l4-4M3 18h3M42 18h3M8 5l2 2M40 5l-2 2" />,
}

export function ValueIcon({ name }: { name: IconName }) {
  return (
    <svg className="value-icon" viewBox="0 0 48 48" aria-hidden="true">
      {icons[name]}
    </svg>
  )
}

const paths = {
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 6.800v.4',
  youtube: 'M5 5.500h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3zM10 9v6l5-3z',
  facebook: 'M14 21v-8h3l.500-3.500H14V7.500c0-1 .500-2 2-2h1.500V2.600C17 2.500 16 2.400 15 2.400c-2.700 0-4.500 1.600-4.500 4.600v2.500h-3V13h3v8z',
  arrow: 'M4 12h15M13 6l6 6-6 6',
  play: 'M8 5v14l11-7z',
  pause: 'M8 5v14M16 5v14',
  sound: 'M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11',
  muted: 'M4 9v6h4l5 4V5L8 9zM16.500 9.500l5 5M21.500 9.500l-5 5',
  expand: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  shrink: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',
  close: 'M5 5l14 14M19 5L5 19',
  menu: 'M3 7h18M3 12h18M3 17h18',
}

export function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg className={`icon icon-${name}`} viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

function Palm({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-3 0C-1-30-4-60 1-92h5C3-60 5-30 5 0z" />
      {[-165, -140, -112, -68, -40, -15, 8, 172].map((a) => (
        <path key={a} d="M0-3C18-15 40-12 54 4 38-2 18 0 0 4z" transform={`translate(3 -92) rotate(${a})${Math.abs(a) > 90 ? ' scale(1 -1)' : ''}`} />
      ))}
    </g>
  )
}

function Minaret({ x }: { x: number }) {
  return (
    <path
      transform={`translate(${x} 0)`}
      d="M-9 250V120h-4v-7h4V74h-3v-6h3c0-14 5-24 9-36 4 12 9 22 9 36h3v6h-3v39h4v7h-4v130z"
    />
  )
}

/** Sharjah at dusk: mosque, wind towers, palms, a dhow, and the flag in its true 2:1 shape. */
export function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className="sky-far" d="M0 232c150-50 310-20 470-38s280-60 450-30 330 20 520-10v146H0z" />
      <g className="sky-main">
        <Minaret x={590} />
        <Minaret x={850} />
        <path d="M620 250v-72h40c0-34 34-48 60-84 26 36 60 50 60 84h40v72z" />
        <path d="M718 96V74h4v22z" />
        <path d="M724 56a11 11 0 1 0 4 16 9 9 0 1 1-4-16z" />
        <path d="M624 180c0-16 12-20 20-34 8 14 20 18 20 34zM776 180c0-16 12-20 20-34 8 14 20 18 20 34z" />
        <path d="M250 260V128h-5v-8h66v8h-5v46h70v86zM960 260v-76h84v-42h-5v-7h56v7h-5v118z" />
        <path d="M0 252c120-26 230-14 340-8s240 6 380 0 260-14 400-6 220 10 320-4v66H0z" />
        <Palm x={170} y={250} s={1.05} />
        <Palm x={212} y={252} s={0.75} />
        <Palm x={440} y={250} s={0.9} />
        <Palm x={1150} y={248} s={0.8} />
        <Palm x={1330} y={246} s={1.1} />
        <Palm x={1385} y={246} s={0.8} />
      </g>
      <g className="sky-light">
        <path d="M706 250v-36c0-10 8-14 14-22 6 8 14 12 14 22v36zM646 250v-26c0-7 5-9 9-14 4 5 9 7 9 14v26zM776 250v-26c0-7 5-9 9-14 4 5 9 7 9 14v26z" />
        <path d="M257 136h8v26h-8zM271 136h8v26h-8zM285 136h8v26h-8zM1052 150h7v22h-7zM1066 150h7v22h-7zM1080 150h7v22h-7z" />
      </g>
      <g transform="translate(880 0)">
        <path className="sky-main" d="M0 250V30h5v220z" />
        <circle className="sky-light" cx="2.5" cy="27" r="4" />
        <path fill="#fff" d="M5 36h112v56H5z" />
        <path fill="#00843d" d="M5 36h112v18.67H5z" />
        <path fill="#111" d="M5 73.33h112V92H5z" />
        <path fill="#c8102e" d="M5 36h28v56H5z" />
      </g>
    </svg>
  )
}
