import type { IconName } from '../content'

/** A gold rosette built from turned squares and petals, used in section corners. */
export function Rosette({ className = '' }: { className?: string }) {
  const turns = [0, 22.5, 45, 67.5]
  return (
    <svg className={`rosette ${className}`} viewBox="-100 -100 200 200" aria-hidden="true">
      {turns.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M-68-68H68V68H-68zM-38-38H38V38H-38z" />
          <path d="M0-96C18-70 18-52 0-38-18-52-18-70 0-96zM0 96C18 70 18 52 0 38-18 52-18 70 0 96zM-96 0C-70 18-52 18-38 0-52-18-70-18-96 0zM96 0C70 18 52 18 38 0 52-18 70-18 96 0z" />
        </g>
      ))}
      <circle r="97" />
      <circle r="20" />
    </svg>
  )
}

/** Flowing ribbons: the colours of the Union, or the blues of the logo. */
export function Ribbon() {
  return (
    <svg className="ribbon" viewBox="0 0 1440 180" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#fff" d="M0 84C280 176 560 148 840 88S1260 22 1440 40V181H0z" />
      <path fill="#c9a04a" d="M0 52C270 152 560 122 830 62S1250-6 1440 8V14C1250 0 1100 8 830 68S270 158 0 58z" />
      <path fill="var(--ribbon-1)" d="M0 58C270 158 560 128 830 68 950 41 1050 24 1150 18 1060 36 960 62 840 92 560 160 280 188 0 100z" />
      <path fill="var(--ribbon-2)" d="M985 38C1150 6 1300 2 1440 14V66C1290 34 1140 26 985 38z" />
      <path fill="var(--ribbon-3)" d="M790 142C1000 92 1230 70 1440 106V158C1240 112 1010 112 790 142z" />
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

const aboutIcons = {
  vision: (
    <>
      <path d="M2 24c7-9 14-13 22-13s15 4 22 13c-7 9-14 13-22 13S9 33 2 24z" />
      <circle cx="24" cy="24" r="8.500" />
      <circle cx="24" cy="24" r="3" />
    </>
  ),
  mission: (
    <>
      <path d="M33 10.500A18 18 0 1 0 39 18M28.500 17.500A10 10 0 1 0 32 23M22 27l17-17M39 10V3l-6 6v7h7l6-6z" />
      <circle cx="22" cy="27" r="2.500" />
    </>
  ),
}

export function LineIcon({ name }: { name: IconName | keyof typeof aboutIcons }) {
  return (
    <svg className="line-icon" viewBox="0 0 48 48" aria-hidden="true">
      {name in aboutIcons ? aboutIcons[name as keyof typeof aboutIcons] : icons[name as IconName]}
    </svg>
  )
}

const paths = {
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM17 6.800v.4',
  youtube: 'M5 5.500h14a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3zM10 9v6l5-3z',
  facebook: 'M14 21v-8h3l.500-3.500H14V7.500c0-1 .500-2 2-2h1.500V2.600C17 2.500 16 2.400 15 2.400c-2.700 0-4.500 1.600-4.500 4.600v2.500h-3V13h3v8z',
  arrow: 'M4 12h15M13 6l6 6-6 6',
  chevron: 'M9 4l8 8-8 8',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c6 5 6 13 0 18-6-5-6-13 0-18z',
  person: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-5 3.500-7 8-7s8 2 8 7',
  play: 'M8 5v14l11-7z',
  pause: 'M8 5v14M16 5v14',
  sound: 'M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.500 1.500 4.500 0 6M18.500 6.500c3 3 3 8 0 11',
  muted: 'M4 9v6h4l5 4V5L8 9zM16.500 9.500l5 5M21.500 9.500l-5 5',
  back: 'M4 5v5h5M4.500 10A8.500 8.500 0 1 1 4 14.500',
  forward: 'M20 5v5h-5M19.500 10A8.500 8.500 0 1 0 20 14.500',
  external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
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

/** Left of the admissions banner: a sandstone arcade in evening light. */
export function Arcade() {
  return (
    <svg className="banner-art arcade-art" viewBox="0 0 420 320" preserveAspectRatio="xMinYMax meet" aria-hidden="true">
      <path fill="#d8b67c" d="M0 60h250l70 46v194H0z" />
      <path fill="#e9cfa0" d="M0 60h250v240H0z" />
      <path fill="#c79f5f" d="M0 48h256v14H0zM0 88h250v5H0zM250 62l74 48v-9l-68-53zM0 292h330v10H0z" />
      {[14, 98, 182].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path fill="#c79f5f" d="M-5 292V170C-5 138 14 124 27 108 40 124 59 138 59 170v122z" />
          <path fill="var(--brand-mid)" d="M2 292V172C2 144 16 132 27 119 38 132 52 144 52 172v120z" />
          <path fill="#e0b558" opacity=".85" d="M20 200c0-8 3-11 7-16 4 5 7 8 7 16v18H20z" />
          <path stroke="#c79f5f" strokeWidth="2" d="M27 119v65M2 236h50" fill="none" />
        </g>
      ))}
      <path fill="var(--brand-mid)" d="M268 292V190c0-18 7-26 14-32 6 8 12 16 12 34v100zM302 292v-92c0-14 5-20 9-25 5 6 9 14 9 28v89z" />
      <g fill="var(--palm)"><Palm x={352} y={302} s={1.15} /><Palm x={392} y={302} s={0.75} /></g>
    </svg>
  )
}

/** Right of the admissions banner: a hazy Emirates skyline behind a Sharjah mosque. */
export function Skyline() {
  return (
    <svg className="banner-art skyline-art" viewBox="0 0 720 320" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
      <g fill="var(--haze)" opacity=".75">
        <path d="M40 302V214h26v-18h20v106zM96 302v-70h30v70zM134 302V184l16-14 16 14v118zM176 302v-92h24v92zM430 302V196h22v-20h16v126zM478 302v-84h30v84zM516 302V170l14-16 14 16v132zM556 302v-74h34v74zM600 302V202h24v-14h18v114zM650 302v-64h40v64z" />
      </g>
      <path fill="var(--haze-deep)" d="M300 302v-64h6v-44h6v-44h6v-42h5V60h3l3-52 3 52h3v48h5v42h6v44h6v44h6v64z" />
      <g fill="var(--mosque)">
        <path d="M420 302V150h-4v-6h4v-38h-3v-5h3c0-13 4-21 7-31 3 10 7 18 7 31h3v5h-3v38h4v6h-4v152zM602 302V150h-4v-6h4v-38h-3v-5h3c0-13 4-21 7-31 3 10 7 18 7 31h3v5h-3v38h4v6h-4v152z" />
        <path d="M444 302v-72h30c0-34 24-48 44-78 20 30 44 44 44 78h30v72z" />
        <path d="M516 152v-16h3v16z" />
        <path d="M448 232c0-15 10-19 16-31 7 12 16 16 16 31zM556 232c0-15 9-19 16-31 6 12 16 16 16 31z" />
        <Palm x={392} y={304} s={0.9} /><Palm x={650} y={304} s={1.2} /><Palm x={694} y={304} s={0.85} />
      </g>
      <path fill="var(--mosque)" d="M520 122a9 9 0 1 0 4 13 7.500 7.500 0 1 1-4-13z" />
      <path fill="#f5d48a" d="M508 302v-34c0-9 5-12 10-19 5 7 10 10 10 19v34zM466 302v-24c0-6 3-8 7-13 4 5 7 7 7 13v24zM556 302v-24c0-6 3-8 7-13 4 5 7 7 7 13v24z" />
      <path fill="#d8b67c" d="M0 320c150-24 420-32 720-20v20z" />
    </svg>
  )
}
