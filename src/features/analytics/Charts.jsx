import { formatCents } from '../../lib/money'
import { percent } from './analytics'

const color = (row) => (row.slot >= 0 && row.slot < 8 ? `var(--chart-${row.slot + 1})` : 'var(--color-muted)')

// One measure, so one color. Every bar is labeled with its name and value.
export function Bars({ rows }) {
  return (
    <ul className="space-y-3">
      {rows.map((row) => (
        <li key={row.id} title={`${row.name}: ${row.count} loan(s)`}>
          <div className="flex justify-between gap-3 text-sm">
            <span className="truncate">{row.name}</span>
            <span>{formatCents(row.cents)}</span>
          </div>
          <div className="h-3 rounded-r bg-primary transition-[width] duration-500 starting:w-0!"
            style={{ width: `${Math.max((row.cents / rows[0].cents) * 100, 1)}%` }} />
        </li>
      ))}
    </ul>
  )
}

// Each slice is a thick circle outline showing only its share of the way round.
export function Pie({ rows }) {
  let start = 0
  const slices = rows.map((row) => {
    const slice = { ...row, start, length: row.share * 100 }
    start += slice.length
    return slice
  })
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <svg viewBox="0 0 64 64" className="w-52 -rotate-90 transition duration-500 starting:scale-90 starting:opacity-0"
        role="img" aria-label="Pie chart; values are listed in the legend">
        {slices.map((s) => (
          <circle key={s.id} cx="32" cy="32" r="16" fill="none" strokeWidth="32" pathLength="100"
            stroke={color(s)} strokeDasharray={`${s.length} ${100 - s.length}`} strokeDashoffset={-s.start}>
            <title>{`${s.name}: ${formatCents(s.cents)} (${percent(s.share)})`}</title>
          </circle>
        ))}
        {slices.length > 1 && slices.map((s) => (
          <line key={s.id} x1="32" y1="32" x2="64" y2="32" stroke="var(--color-surface)" strokeWidth="0.7"
            transform={`rotate(${s.start * 3.6} 32 32)`} />
        ))}
      </svg>
      <ul className="min-w-56 flex-1 space-y-2 text-sm">
        {slices.map((s) => (
          <li key={s.id} className="flex items-center gap-2">
            <span className="size-3 shrink-0 rounded-sm" style={{ background: color(s) }} />
            <span className="min-w-0 flex-1 truncate">{s.name}</span>
            <span>{formatCents(s.cents)} · {percent(s.share)}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
