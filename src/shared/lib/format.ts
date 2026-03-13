import type { ColType } from '@/entities/wagon/model/types'

export function fmtDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date
  if (isNaN(d.getTime())) return ''
  return d.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' })
}

export function fmtNumber(val: number): string {
  return new Intl.NumberFormat('ru-RU').format(val)
}

export function fmtCell(val: unknown, type: ColType): string {
  if (val == null || val === '') return '—'
  if (type === 'date') return fmtDate(val as string)
  if (type === 'num') return fmtNumber(val as number)
  if (type === 'bool') return val ? 'Да' : 'Нет'
  return String(val)
}

export function pluralize(n: number, one: string, few: string, many: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m100 >= 11 && m100 <= 19) return many
  if (m10 === 1) return one
  if (m10 >= 2 && m10 <= 4) return few
  return many
}
