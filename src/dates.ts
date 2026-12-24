import type { Role } from './data'

const parse = (ym: string) => {
  const [y, m] = ym.split('-').map(Number)
  return { y, m }
}

const label = (ym: string) => {
  const { y, m } = parse(ym)
  return new Date(y, m - 1).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
}

export const range = (r: Pick<Role, 'start' | 'end'>) =>
  `${label(r.start)} to ${r.end ? label(r.end) : 'present'}`

/** Length in months, used to size the timeline blocks. */
export const months = (r: Pick<Role, 'start' | 'end'>) => {
  const now = new Date()
  const a = parse(r.start)
  const b = r.end ? parse(r.end) : { y: now.getFullYear(), m: now.getMonth() + 1 }
  return Math.max(1, (b.y - a.y) * 12 + b.m - a.m)
}
