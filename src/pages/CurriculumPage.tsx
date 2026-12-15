import { links } from '../content'
import { useLang } from '../lang'
import { Icon } from '../components/Art'
import { Placeholder } from '../components/Placeholder'
import { Shell } from '../Shell'
import { block, head, plan, scale, schedule } from './curriculumText'

const num = (n: number, lang: string, pad = 1) => n.toLocaleString(lang === 'ar' ? 'ar-AE-u-nu-arab' : 'en', { minimumIntegerDigits: pad })

/** Curriculum: the four strands as rooms round a court, drawn as an architect's plan on one module grid. */
export function CurriculumPage() {
  return (
    <Shell>
      <Sheet />
    </Shell>
  )
}

function Sheet() {
  const { t } = useLang()
  return (
    <section className="cur" aria-labelledby="curriculum-title">
      <div className="wrap">
        <header className="cur-head">
          <p className="kicker">{t(head.sheet)}</p>
          <h1 id="curriculum-title">{t(head.title)}</h1>
          <p className="cur-lede">{t(head.lede)}</p>
        </header>
        <div className="cur-sheet">
          <figure className="cur-plan">
            <Plan />
            <figcaption>{t(plan.caption)}</figcaption>
          </figure>
          <div className="cur-side">
            <Schedule />
            <TitleBlock />
          </div>
        </div>
        <Scale />
      </div>
    </section>
  )
}

/*
 * The plan. Everything is measured in modules of M user units on an 18 by 18 grid,
 * inside one viewBox, so walls, doors, stars and circles meet exactly at any size.
 * The house is a pinwheel: one room is drawn once and turned through 90° three times
 * about the centre, which is itself a grid node. In Arabic the drawing is mirrored;
 * the words are placed separately so they never read backwards.
 */
const M = 40
const N = 18
const C = (N / 2) * M
const r3 = (n: number) => Math.round(n * 1000) / 1000

/** An eight-point star (two squares, one turned 45°) with its points on a circle of radius r. */
const star = (cx: number, cy: number, r: number) => {
  const h = r3(r / Math.SQRT2)
  return `M${cx - h} ${cy - h}h${2 * h}v${2 * h}h${-2 * h}z M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}z`
}

// Module grid, one line per module.
const gridPath = Array.from({ length: N + 1 }, (_, i) => `M${i * M} 0V${N * M}M0 ${i * M}H${N * M}`).join('')

// The court is modules 5 to 13. Its border is one module wide: a ring of 28 stars whose points
// touch at the middle of each cell edge, so each star meets its neighbours and the walls.
const ring: string[] = []
for (let i = 5; i < 13; i++) {
  for (let j = 5; j < 13; j++) {
    if (i === 5 || i === 12 || j === 5 || j === 12) ring.push(star(i * M + M / 2, j * M + M / 2, M / 2))
  }
}
const ringPath = ring.join('')

/*
 * One room, the top one: modules 1 to 13 across, 1 to 5 down. It draws its own court wall
 * (with a one-module doorway from 10 to 11), the partition on its far side, and the door leaf
 * with its swing, a quarter circle of one module about the hinge at (11, 5).
 */
const roomPath = `M${5 * M} ${5 * M}H${10 * M}M${11 * M} ${5 * M}H${13 * M}M${13 * M} ${M}V${5 * M}`
const doorPath = `M${11 * M} ${5 * M}V${4 * M}A${M} ${M} 0 0 0 ${10 * M} ${5 * M}`

/** Centre of each room in modules, in the order the rooms turn: top, right, bottom, left. */
const roomCentres: [number, number][] = [[7, 3], [15, 7], [11, 15], [3, 11]]

function Plan() {
  const { lang, t } = useLang()
  const rtl = lang === 'ar'
  const x = (modules: number) => (rtl ? N - modules : modules) * M
  return (
    <svg className="plan" viewBox={`0 0 ${N * M} ${N * M}`} role="img" aria-label={t(plan.label)}>
      <g transform={rtl ? `matrix(-1 0 0 1 ${N * M} 0)` : undefined}>
        <path className="plan-grid" d={gridPath} />
        <path className="plan-ring" d={ringPath} />
        {/* The court floor: a circle touching the star border, and one large star inside it. */}
        <rect className="plan-line" x={6 * M} y={6 * M} width={6 * M} height={6 * M} />
        <circle className="plan-line" cx={C} cy={C} r={3 * M} />
        <path className="plan-line" d={star(C, C, 3 * M)} />
        <circle className="plan-line" cx={C} cy={C} r={M / 2} />
        {/* Outer wall: two lines half a module apart. */}
        <rect className="plan-wall" x={M} y={M} width={16 * M} height={16 * M} />
        <rect className="plan-line" x={M / 2} y={M / 2} width={17 * M} height={17 * M} />
        {[0, 90, 180, 270].map((turn) => (
          <g key={turn} transform={turn ? `rotate(${turn} ${C} ${C})` : undefined}>
            <path className="plan-wall" d={roomPath} />
            <path className="plan-line" d={doorPath} />
          </g>
        ))}
      </g>
      <g aria-hidden="true">
        {plan.rooms.map((room, i) => {
          const [mx, my] = roomCentres[i]
          const upright = i % 2 === 1
          const words = upright ? t(room).split(' ') : [t(room)]
          const top = my * M - (upright ? 16 + words.length * 14 : 26)
          return (
            <g key={room.en} className="plan-room">
              <circle className="plan-tag" cx={x(mx)} cy={top} r={17} />
              <text className="plan-num" x={x(mx)} y={top}>{num(i + 1, lang, 2)}</text>
              <text className="plan-name" x={x(mx)} y={top + 46}>
                {words.map((word, w) => <tspan key={w} x={x(mx)} dy={w ? 26 : 0}>{word}</tspan>)}
              </text>
            </g>
          )
        })}
        <text className="plan-court-tag" x={C} y={C - 46}>{t(plan.courtTag)}</text>
        <text className="plan-court" x={C} y={C + 10}>{t(plan.court)}</text>
      </g>
    </svg>
  )
}

/** The schedule an architect prints beside a plan: what each numbered space is for. */
function Schedule() {
  const { lang, t } = useLang()
  return (
    <table className="cur-schedule">
      <caption className="kicker">{t(schedule.title)}</caption>
      <thead>
        <tr>
          <th scope="col">{t(schedule.number)}</th>
          <th scope="col">{t(schedule.space)}</th>
        </tr>
      </thead>
      <tbody>
        {plan.rooms.map((room, i) => (
          <tr key={room.en}>
            <td><span className="cur-no">{num(i + 1, lang, 2)}</span></td>
            <th scope="row">
              <span className="cur-kind">{t(schedule.room)}</span>
              {t(room)}
            </th>
          </tr>
        ))}
        <tr className="cur-court-row">
          <td><span className="cur-no court" aria-hidden="true" /></td>
          <th scope="row">
            <span className="cur-kind">{t(plan.courtTag)}</span>
            {t(plan.court)}
            <ul>
              {schedule.focuses.map((focus) => <li key={focus.en}>{t(focus)}</li>)}
            </ul>
          </th>
        </tr>
      </tbody>
    </table>
  )
}

function TitleBlock() {
  const { t } = useLang()
  return (
    <dl className="cur-block">
      <div className="cur-school"><dt className="visually-hidden">{t(block.drawing)}</dt><dd>{t(block.school)}</dd></div>
      <div><dt>{t(block.curriculum)}</dt><dd>{t(block.american)}</dd></div>
      <div><dt>{t(block.accredited)}</dt><dd>Cognia</dd></div>
      <div className="cur-span"><dt>{t(block.grades)}</dt><dd>{t(block.gradesValue)}</dd></div>
    </dl>
  )
}

/*
 * The row of arches under the plan: one pointed arch per year, KG1 to Grade 12.
 * Each arch is equilateral (two arcs whose radius is the span, centred on the opposite
 * springing point), and each starts where the last ends, so the piers are shared exactly.
 */
const BAYS = 14
const S = 40
const X0 = 20
const SPRING = 100
const APEX = r3(SPRING - (S * Math.sqrt(3)) / 2)
const BASE = 140

function Scale() {
  const { lang, t } = useLang()
  const rtl = lang === 'ar'
  const left = (bay: number) => X0 + (rtl ? BAYS - 1 - bay : bay) * S
  const mid = (from: number, to: number) => (left(from) + left(to)) / 2 + S / 2
  const width = BAYS * S + 2 * X0
  const arches = Array.from({ length: BAYS }, (_, i) => `M${X0 + i * S} ${SPRING}A${S} ${S} 0 0 1 ${X0 + i * S + S / 2} ${APEX}A${S} ${S} 0 0 1 ${X0 + (i + 1) * S} ${SPRING}`).join('')
  const piers = Array.from({ length: BAYS + 1 }, (_, i) => `M${X0 + i * S} ${SPRING}V${BASE}`).join('')
  const bracket = (from: number, to: number) => {
    const a = Math.min(left(from), left(to)) + 4
    const b = Math.max(left(from), left(to)) + S - 4
    return `M${a} 52V44H${b}V52`
  }
  return (
    <div className="cur-scale">
      <h2>{t(scale.title)}</h2>
      <p>{t(scale.lede)}</p>
      <ol className="visually-hidden">
        {Array.from({ length: BAYS }, (_, i) => (
          <li key={i}>{i < 2 ? `${t(scale.kgYear)}${num(i + 1, lang)}` : `${t(scale.grade)} ${num(i - 1, lang)}`}</li>
        ))}
      </ol>
      <svg className="scale" viewBox={`0 0 ${width} 184`} aria-hidden="true">
        <path className="scale-kg" d={Array.from({ length: 2 }, (_, i) => {
          const l = left(i)
          return `M${l} ${BASE}V${SPRING}A${S} ${S} 0 0 1 ${l + S / 2} ${APEX}A${S} ${S} 0 0 1 ${l + S} ${SPRING}V${BASE}z`
        }).join('')} />
        <path className="scale-line" d={arches + piers} />
        <path className="scale-wall" d={`M${X0} ${BASE}H${X0 + BAYS * S}`} />
        <path className="scale-line" d={`M${X0} ${BASE + 6}H${X0 + BAYS * S}`} />
        <path className="scale-line" d={bracket(0, 1) + bracket(2, 13)} />
        <text className="scale-group" x={mid(0, 1)} y={30}>{t(scale.kg)}</text>
        <text className="scale-group" x={mid(2, 13)} y={30}>{t(scale.grades)}</text>
        {Array.from({ length: BAYS }, (_, i) => (
          <text key={i} className={i < 2 ? 'scale-num kg' : 'scale-num'} x={left(i) + S / 2} y={172}>{num(i < 2 ? i + 1 : i - 1, lang)}</text>
        ))}
      </svg>
      <Placeholder className="on-dark small">
        <p>{t(scale.missing)}</p>
      </Placeholder>
      <a className="text-link" href={links.curriculum}>{t(scale.official)} <Icon name="external" /></a>
    </div>
  )
}
